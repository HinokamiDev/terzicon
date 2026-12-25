// Runs inside the page that is measured. It must not use anything from outside the function.
//
// Counts what is visible near the top of the page: typefaces, colors, corners of buttons and images,
// large colored areas, and which image is most likely the logo. It marks that image with data-logo.
export function probePage() {
  const HEADER = 170; // pixels from the top
  const count = (counts, key, n = 1) => (counts[key] = (counts[key] || 0) + n);

  // Any CSS color, from oklch() to a variable, painted on a pixel and read back. Transparent → null.
  const pixel = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const knownColors = {};
  const toRgb = (color) => {
    if (color in knownColors) return knownColors[color];
    pixel.clearRect(0, 0, 1, 1);
    pixel.fillStyle = '#000';
    pixel.fillStyle = color;
    pixel.fillRect(0, 0, 1, 1);
    const [r, g, b, alpha] = pixel.getImageData(0, 0, 1, 1).data;
    return (knownColors[color] = alpha < 250 ? null : `rgb(${r}, ${g}, ${b})`);
  };

  // Cookie, consent and chat windows carry the colors of their maker, not of the brand. A window on
  // top of the page hides what the brand looks like every day.
  const FOREIGN =
    /cookie|consent|onetrust|efilli|cookiebot|\bcmp|kvkk|cerez|gdpr|didomi|usercentrics|chat|intercom|zendesk|whatsapp/i;
  const foreign = new WeakMap();
  const isForeign = (element) => {
    if (!element || element === document.body || element === document.documentElement) return false;
    if (foreign.has(element)) return foreign.get(element);
    const names = `${element.id || ''} ${element.getAttribute?.('class') || ''}`;
    const isWindow = element.matches?.('dialog,[role=dialog],[role=alertdialog],[aria-modal=true]');
    const result = isWindow || FOREIGN.test(names) || isForeign(element.parentElement);
    foreign.set(element, result);
    return result;
  };
  const isVisible = (element) =>
    !isForeign(element) &&
    element.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true });
  const backgroundOf = (element) => {
    for (let node = element; node; node = node.parentElement) {
      const color = toRgb(getComputedStyle(node).backgroundColor);
      if (color) return color;
    }
    return 'rgb(255, 255, 255)';
  };

  // The first name in font-family is often missing on this computer, or draws a single sign such as a
  // currency symbol. The typeface that counts is the first one that changes the width of real words.
  const GENERIC =
    /^(serif|sans-serif|monospace|system-ui|ui-[a-z-]+|-apple-system|blinkmacsystemfont)$/i;
  const WORDS = 'Handgloves mailbox 0123';
  const ruler = document.createElement('canvas').getContext('2d');
  const widthIn = (font) => {
    ruler.font = `400 100px ${font}`;
    return ruler.measureText(WORDS).width;
  };
  const draws = (name) =>
    ['monospace', 'serif'].some((other) => widthIn(`"${name}", ${other}`) !== widthIn(other));
  const typefaces = {};
  const typefaceOf = (stack) => {
    if (typefaces[stack]) return typefaces[stack];
    const names = stack.split(',').map((name) => name.replace(/["']/g, '').trim());
    const found = names.find((name) => GENERIC.test(name) || draws(name));
    return (typefaces[stack] = found || 'sans-serif');
  };
  const stacks = {};

  // Text: which typeface and weight the menu uses, and which colors the header has.
  const menuFonts = {};
  const allFonts = {};
  const textColors = {};
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const text = texts.currentNode.data.trim();
    const element = texts.currentNode.parentElement;
    if (text.length < 2 || !element || /SCRIPT|STYLE|NOSCRIPT/.test(element.tagName)) continue;
    const box = element.getBoundingClientRect();
    if (box.width < 8 || !isVisible(element)) continue;
    const style = getComputedStyle(element);
    const family = typefaceOf(style.fontFamily);
    stacks[family] ??= style.fontFamily;
    const font = `${family}|${style.fontWeight}`;
    count(allFonts, font, Math.min(text.length, 60));
    const inHeader =
      text.length <= 32 &&
      box.top >= 0 &&
      box.top <= HEADER &&
      box.left >= 0 &&
      box.left <= innerWidth;
    if (!inHeader) continue;
    const isMenu = !!element.closest('a,button,[role=button],[role=menuitem],nav');
    if (isMenu) count(menuFonts, font);
    const color = toRgb(style.color);
    if (color) count(textColors, color, isMenu ? 2 : 1);
  }

  const iconColors = {};
  for (const svg of document.querySelectorAll('svg')) {
    const box = svg.getBoundingClientRect();
    if (!isVisible(svg) || box.top > HEADER || box.top < 0 || box.width < 12 || box.width > 44) {
      continue;
    }
    const style = getComputedStyle(svg.querySelector('path,circle,rect,line,polyline') || svg);
    const paint = style.stroke !== 'none' ? style.stroke : style.fill;
    const color = /^(none|url)/.test(paint) ? null : toRgb(paint);
    if (color) count(iconColors, color);
  }

  // Buttons: corner radius as a share of their height, and their fill color.
  const buttonCorners = {};
  const buttonColors = {};
  const cornersOf = (style, box) =>
    [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius,
    ].map((radius) => {
      const pixels = /%/.test(radius) ? box.height / 2 : parseFloat(radius) || 0;
      return +(Math.min(pixels, box.height / 2) / box.height).toFixed(3);
    });
  for (const button of document.querySelectorAll('button,a,input[type=submit],[role=button]')) {
    const box = button.getBoundingClientRect();
    if (!isVisible(button) || box.width < 44 || box.height < 24 || box.height > 80) continue;
    if (box.width > 520) continue;
    const style = getComputedStyle(button);
    const color = toRgb(style.backgroundColor);
    const filled = color && color !== backgroundOf(button.parentElement);
    const outlined = parseFloat(style.borderTopWidth) > 0 && parseFloat(style.borderLeftWidth) > 0;
    if (!filled && !outlined) continue;
    if (!(button.innerText || button.value || '').trim()) continue;
    count(buttonCorners, cornersOf(style, box).join(','));
    if (filled) count(buttonColors, color);
  }

  // Search boxes and other fields, for pages without a single ordinary button.
  const fieldCorners = {};
  const FIELDS =
    'input:not([type=checkbox],[type=radio],[type=hidden]),[role=search],[role=search] *,form,form > div';
  for (const field of document.querySelectorAll(FIELDS)) {
    const box = field.getBoundingClientRect();
    if (!isVisible(field) || box.width < 160 || box.height < 30 || box.height > 90) continue;
    const style = getComputedStyle(field);
    const color = toRgb(style.backgroundColor);
    const drawn =
      parseFloat(style.borderTopWidth) > 0 ||
      style.boxShadow !== 'none' ||
      (color && color !== backgroundOf(field.parentElement));
    if (drawn) count(fieldCorners, cornersOf(style, box).join(','));
  }

  // Cards and panels: boxes with a color, a border or a shadow of their own.
  const cardCorners = {};
  for (const card of document.querySelectorAll('div,section,article,li,a,figure,aside')) {
    const box = card.getBoundingClientRect();
    if (box.width < 120 || box.width > innerWidth * 0.8 || box.height < 96 || box.height > 1000) {
      continue;
    }
    if (!isVisible(card)) continue;
    const style = getComputedStyle(card);
    const color = toRgb(style.backgroundColor);
    const bordered = parseFloat(style.borderTopWidth) > 0 && parseFloat(style.borderLeftWidth) > 0;
    const filled = color && color !== backgroundOf(card.parentElement);
    const crops = style.overflow !== 'visible' && parseFloat(style.borderTopLeftRadius) > 0;
    if (!filled && !bordered && style.boxShadow === 'none' && !crops) continue;
    const radius = /%/.test(style.borderTopLeftRadius) ? 0 : parseFloat(style.borderTopLeftRadius);
    count(cardCorners, Math.round(Math.min(radius || 0, box.height / 2)));
  }

  // Large images: their own radius, or that of the box that crops them.
  const imageCorners = {};
  for (const image of document.querySelectorAll('img')) {
    if (image.getBoundingClientRect().width < 160 || !isVisible(image)) continue;
    let radius = 0;
    for (let node = image, i = 0; node && i < 4 && !radius; node = node.parentElement, i++) {
      radius = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;
    }
    count(imageCorners, Math.round(radius));
  }

  const areaColors = {};
  const COLOR = /(?:rgba?|oklch|oklab|color|hsl)\([^)]+\)|#[0-9a-f]{3,8}/gi;
  for (const element of document.querySelectorAll('body *')) {
    const box = element.getBoundingClientRect();
    const area = box.width * box.height;
    if (area < 900 || !isVisible(element)) continue;
    const { backgroundColor, backgroundImage } = getComputedStyle(element);
    const inGradient = /gradient/.test(backgroundImage) ? backgroundImage.match(COLOR) || [] : [];
    const colors = new Set([backgroundColor, ...inGradient].map(toRgb));
    for (const color of colors) {
      if (color && color !== 'rgb(255, 255, 255)') {
        count(areaColors, color, Math.round(Math.min(area, 6e5)));
      }
    }
  }
  const largestAreas = Object.entries(areaColors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 14);

  // The logo: something near the top that is called a logo or links to the home page.
  const HOME = /^(\/|https?:\/\/[^/]+\/?|\/[a-z-]{2,5}\/?)$/;
  document.querySelectorAll('[data-logo]').forEach((e) => e.removeAttribute('data-logo'));
  const logos = [];
  const LOGO_PLACES =
    'header svg,header img,nav img,nav svg,a[href="/"] svg,a[href="/"] img,[class*=logo i] img,[class*=logo i] svg,img[class*=logo i],img[alt*=logo i],img[src*=logo i]';
  for (const element of document.querySelectorAll(LOGO_PLACES)) {
    const box = element.getBoundingClientRect();
    const fits =
      box.width >= 20 &&
      box.width <= 420 &&
      box.height >= 12 &&
      box.height <= 170 &&
      box.top <= 230;
    if (!isVisible(element) || !fits || box.top < -5) continue;
    if (logos.some((logo) => logo.element === element)) continue;
    const names =
      [element, element.parentElement, element.parentElement?.parentElement]
        .map((node) => {
          const className = node?.className?.baseVal ?? node?.className ?? '';
          const attribute = (key) => node?.getAttribute?.(key) || '';
          return `${className} ${node?.id || ''} ${attribute('href')} ${attribute('alt')}`;
        })
        .join(' ') + (element.src || '');
    const link = element.closest('a')?.getAttribute('href') || '';
    const score =
      (/logo|brand/i.test(names) ? 4 : 0) +
      (HOME.test(link) ? 4 : 0) +
      (box.width > 60 ? 1 : 0) -
      (/app|store|play|flag|bayrak/i.test(names) ? 5 : 0);
    logos.push({ element, score, box });
  }
  logos.sort((a, b) => b.score - a.score || a.box.top - b.box.top);
  const logo = logos[0]?.score >= 3 ? logos[0] : null;
  logo?.element.setAttribute('data-logo', '1');

  /** Address of the site's own icon, the largest one it names. */
  function findIcon() {
    const links = [...document.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon]')];
    const sizeOf = ({ rel, sizes, type, href }) => {
      if (/svg/.test(type) || /\.svg(\?|$)/.test(href)) return 1000;
      return parseInt(sizes?.value, 10) || (rel === 'apple-touch-icon' ? 180 : 16);
    };
    links.sort((a, b) => sizeOf(b) - sizeOf(a));
    return links[0]?.href || new URL('/favicon.ico', location.href).href;
  }

  return {
    title: document.title.slice(0, 80),
    menuFonts,
    allFonts,
    textColors,
    iconColors,
    buttonCorners,
    buttonColors,
    imageCorners,
    fieldCorners,
    cardCorners,
    stacks,
    iconUrl: findIcon(),
    areaColors: Object.fromEntries(largestAreas),
    headerBackground: backgroundOf(document.querySelector('header,nav') || document.body),
    hasLogo: !!logo,
  };
}

/** Lifts the logo onto a plain gray screen, as large as it fits, so that its outline can be read. */
export function showLogo() {
  const logo = document.querySelector('[data-logo]');
  const box = logo.getBoundingClientRect();
  const style = getComputedStyle(logo);
  const scale = Math.min(1100 / box.width, 560 / box.height);
  const screen = document.createElement('div');
  screen.id = 'terzicon-logo';
  screen.style.cssText =
    'position:fixed;inset:0;z-index:2147483647;background:#9a9a9a;display:flex;align-items:center;justify-content:center';
  const copy = logo.cloneNode(true);
  copy.removeAttribute('width');
  copy.removeAttribute('height');
  copy.style.cssText = `width:${box.width * scale}px;height:${box.height * scale}px;max-width:none;max-height:none;display:block;opacity:1;visibility:visible;position:static;margin:0;transform:none;color:${style.color};fill:${style.fill};filter:${style.filter};object-fit:contain`;
  if (copy.tagName === 'IMG') {
    copy.src = logo.currentSrc || logo.src;
    copy.removeAttribute('srcset');
    copy.removeAttribute('loading');
  } else if (copy.tagName === 'svg' && !copy.getAttribute('viewBox')) {
    copy.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  }
  screen.append(copy);
  document.documentElement.append(screen);
}

/** Puts the site's own icon on the same gray screen. Returns whether it loaded. */
export async function showIcon(address) {
  const screen = document.createElement('div');
  screen.id = 'terzicon-icon';
  screen.style.cssText =
    'position:fixed;inset:0;z-index:2147483647;background:#9a9a9a;display:block;margin:0';
  const image = new Image();
  image.style.cssText =
    'position:absolute;left:0;top:0;width:256px;height:256px;object-fit:contain;max-width:none;opacity:1;visibility:visible';
  image.src = address;
  screen.append(image);
  document.documentElement.append(screen);
  await Promise.race([
    image.decode().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 4000)),
  ]);
  return image.naturalWidth > 1;
}

/** Scrolls to the bottom and back, so that images that load late are there for the second look. */
export async function scrollThrough() {
  for (let y = 0; y < Math.min(document.body.scrollHeight, 9000); y += 900) {
    window.scrollTo(0, y);
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
  window.scrollTo(0, 0);
}

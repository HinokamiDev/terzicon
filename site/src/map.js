// Moves the point on the map of brands: on its own at first, then with the mouse or a finger. A click
// keeps the point, so that the set does not change on the way to the buttons.
import { PICTURES, brandAt, lookOf, placeOf, settingsAt, start } from './brand-map.js';

const FOLLOW = 9; // how fast the point catches up, per second
const PICTURE_TIME = 2.4; // seconds that one large icon stays during the tour

/**
 * @param {object} options
 * @param {string} options.language
 * @param {object} options.text
 * @param {(settings: object, paper: string) => void} options.onKeep  the person has chosen a point
 */
export function createMap({ language, text, onKeep }) {
  const map = document.querySelector('#map');
  const $ = (selector) => map.querySelector(selector);
  const bar = document.querySelector('.top');
  const ring = $('.map-ring');
  const label = $('.map-readout');
  const picture = $('.map-picture');
  const rowIcons = [...map.querySelectorAll('.map-row i')];
  const names = [...map.querySelectorAll('.map-corner')];
  const free = $('#map-free');
  const [sliderX, sliderY] = [$('#map-x'), $('#map-y')];
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  /** On a phone the map is the space around the icon, elsewhere the whole screen. */
  const small = matchMedia('(max-width: 760px)');
  const field = () => {
    const outer = map.getBoundingClientRect();
    const { left, top, width, height } = (small.matches ? picture : map).getBoundingClientRect();
    const [edgeX, edgeY] = small.matches ? [16, 16] : [width * 0.06, height * 0.1];
    return {
      left: left - outer.left + edgeX,
      top: top - outer.top + edgeY,
      width: width - 2 * edgeX,
      height: height - 2 * edgeY,
    };
  };

  let [x, y] = [start.x, start.y];
  let [goalX, goalY] = [x, y];
  let mode = 'tour'; // then "follow", then "kept"
  let shown = 0;
  let clock = 0;
  /** A brand that was chosen: the map shows exactly this one, not the nearest point. */
  let own = null;
  let drawn = '';
  let visible = true;
  let frame = 0;
  let last = 0;

  const number = (value) => value.toLocaleString(language, { maximumFractionDigits: 2 });

  function draw() {
    const { theme } = document.documentElement.dataset;
    const place = own ? JSON.stringify(own) : `${x.toFixed(3)} ${y.toFixed(3)}`;
    const key = `${place} ${shown} ${theme}`;
    if (key !== drawn) {
      drawn = key;
      const look = lookOf(own || brandAt(x, y), PICTURES[shown], theme);
      for (const [name, value] of Object.entries(look.style)) {
        map.style.setProperty(name, value);
        bar.style.setProperty(name, value);
      }
      // The bars of a phone browser take the color behind the page.
      document.documentElement.style.background = look.style['--paper'];
      picture.firstElementChild.innerHTML = look.picture;
      rowIcons.forEach((icon, i) => (icon.innerHTML = look.row[i]));
      const { corner, weight } = look.settings;
      label.textContent = `${text.corner} ${number(corner)}, ${text.weight.toLowerCase()} ${number(weight)}`;
      for (const name of names) {
        const [toX, toY] = name.dataset.at.split(' ').map(Number);
        name.style.opacity = 0.75 + 0.25 * Math.max(0, 1 - Math.hypot(x - toX, y - toY));
      }
    }
    const { left, top, width, height } = field();
    picture.firstElementChild.style.transform = `translate(${(x - 0.5) * 34}px, ${(y - 0.5) * 26}px)`;
    // Among the words the pointer shows the place well enough, until something is chosen.
    ring.hidden = !small.matches && x < 0.45 && mode !== 'kept';
    ring.style.transform = `translate(${left + width * x}px, ${top + height * y}px)`;
  }

  function step(now) {
    frame = 0;
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (mode === 'tour') {
      clock += seconds;
      goalX = 0.52 + 0.46 * Math.sin(clock * 0.62 - 0.5);
      goalY = 0.5 + 0.46 * Math.sin(clock * 0.43 - 0.35);
      shown = Math.floor(clock / PICTURE_TIME) % PICTURES.length;
    }
    const share = calm.matches ? 1 : Math.min(1, seconds * FOLLOW);
    x += (goalX - x) * share;
    y += (goalY - y) * share;
    if (Math.abs(goalX - x) + Math.abs(goalY - y) < 0.0008) [x, y] = [goalX, goalY];
    draw();
    wake();
  }
  /** Runs only while something moves and can be seen. */
  function wake() {
    const moves = mode === 'tour' || x !== goalX || y !== goalY;
    if (frame || !visible || !moves) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  function change(next) {
    mode = next;
    map.dataset.mode = mode;
    free.hidden = mode !== 'kept';
    // On the way to this button the pointer crosses other looks, so it promises one only after a click.
    $('.map-go').textContent =
      mode === 'kept' || small.matches ? text.seeThemLikeThis : text.seeThemAll;
  }
  function aim([toX, toY], brand = null) {
    own = brand;
    [goalX, goalY] = [toX, toY];
    wake();
  }
  function keep() {
    change('kept');
    const { paper, ...settings } = settingsAt(goalX, goalY);
    [sliderX.value, sliderY.value] = [settings.corner, settings.weight];
    onKeep(settings, paper);
  }

  const inside = (value) => Math.min(1, Math.max(0, value));
  const placeAt = ({ clientX, clientY }) => {
    const outer = map.getBoundingClientRect();
    const { left, top, width, height } = field();
    return [
      inside((clientX - outer.left - left) / width),
      inside((clientY - outer.top - top) / height),
    ];
  };
  const isControl = ({ target }) =>
    target.closest('a, button, input, .map-take') ||
    (small.matches && !target.closest('.map-picture'));

  /** What to go back to when a finger that seemed to drag only scrolled the page. */
  let before = null;
  map.addEventListener('pointermove', (event) => {
    if (!before && (isControl(event) || mode === 'kept' || event.pointerType !== 'mouse')) return;
    if (mode === 'tour') change('follow');
    aim(placeAt(event));
  });
  map.addEventListener('pointerdown', (event) => {
    if (event.button || isControl(event)) return;
    before = { mode, own, place: [x, y] };
    // It may end anywhere, also over the words or the buttons.
    map.setPointerCapture(event.pointerId);
    change('follow');
    aim(placeAt(event));
  });
  map.addEventListener('pointerup', (event) => {
    if (!before) return;
    before = null;
    aim(placeAt(event));
    keep();
  });
  map.addEventListener('pointercancel', () => {
    if (!before) return;
    change(before.mode === 'kept' ? 'kept' : 'follow');
    aim(before.place, before.own);
    before = null;
  });

  for (const slider of [sliderX, sliderY]) {
    slider.addEventListener('input', () => {
      aim(placeOf({ radius: +sliderX.value, weight: +sliderY.value }));
      keep();
    });
  }
  free.addEventListener('click', () => {
    change('follow');
    $('.map-go').focus({ preventScroll: true });
  });
  // What the visitor takes is what they see, also when they never clicked on the map.
  for (const control of map.querySelectorAll('.map-row a, .map-go')) {
    control.addEventListener('click', () => {
      // With a mouse the button promises a look only after a click on the map.
      const isPlain = control.matches('.map-go') && !small.matches;
      if (mode === 'kept' || isPlain) return;
      [goalX, goalY] = [x, y];
      keep();
    });
    control.addEventListener('focus', () => mode === 'tour' && change('follow'));
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(map);

  addEventListener('resize', draw);
  addEventListener('dressed', draw);
  change(calm.matches ? 'follow' : 'tour');
  draw();
  wake();

  return {
    get isUsed() {
      return mode === 'kept';
    },
    /** Nothing is chosen any more: the next move counts again. */
    release() {
      own = null;
      change('follow');
      draw();
    },
    /** Shows the brand of the page, wherever it was chosen. */
    showBrand(brand) {
      change('kept');
      const { background, ...plain } = brand;
      own = { ...plain, ...(background ? { background } : {}) };
      [x, y] = placeOf(brand);
      [goalX, goalY] = [x, y];
      [sliderX.value, sliderY.value] = [brand.radius, brand.weight];
      draw();
    },
  };
}

/** Runs in the page. Words need 4.5:1, borders of fields and the focus ring 3:1 (WCAG 2.2 AA). */
export function findLowContrast() {
  const problems = [];
  const context = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  const read = (color) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    return [...context.getImageData(0, 0, 1, 1).data];
  };
  const luminance = (color) => {
    const [r, g, b] = color.map((value) => {
      const v = value / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  };
  const backgroundOf = (element) => {
    for (let node = element; node; node = node.parentElement) {
      const color = read(getComputedStyle(node).backgroundColor);
      if (color[3] > 250) return color;
    }
    return [255, 255, 255];
  };

  for (const element of document.querySelectorAll('body *')) {
    // #shop is a picture of a page in the exact colors of a brand, hidden from screen readers.
    if (
      !element.checkVisibility() ||
      element.closest('svg,script,.sr-only,.visually-hidden,#shop')
    ) {
      continue;
    }
    const style = getComputedStyle(element);
    if (+style.opacity === 0 || style.visibility === 'hidden') continue;
    const text = element.textContent.trim().slice(0, 30);
    const hasText = [...element.childNodes].some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );
    if (hasText) {
      const ratio = contrast(read(style.color), backgroundOf(element));
      if (ratio < 4.5) problems.push(`contrast ${ratio.toFixed(2)}: ${text}`);
      if (parseFloat(style.fontSize) < 13) problems.push(`small text ${style.fontSize}: ${text}`);
    }
    const isField = element.matches('input:not([type=radio],[type=range],[type=color])');
    if (isField && parseFloat(style.borderTopWidth)) {
      const ratio = contrast(read(style.borderTopColor), backgroundOf(element.parentElement));
      if (ratio < 3) problems.push(`field border ${ratio.toFixed(2)}: ${element.id}`);
    }
  }
  const link = [...document.querySelectorAll('main a')].find((element) =>
    element.checkVisibility(),
  );
  if (link) {
    link.focus({ focusVisible: true });
    const { outlineColor, outlineStyle } = getComputedStyle(link);
    const ratio = contrast(read(outlineColor), backgroundOf(link.parentElement));
    if (outlineStyle === 'none' || ratio < 3) problems.push(`focus ring ${ratio.toFixed(2)}`);
    link.blur();
  }
  return problems;
}

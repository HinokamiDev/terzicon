// The brand of the visitor stays in this browser and dresses every page:
// { site, example, sector, base, overrides, brand, reasons, styles, isDark, hasPaper }
//   site      address of a measured site       example    key of a made-up brand, or the own look
//   base      the measured or prepared look    overrides  what the person changed on it
//   styles    CSS variables for both views; BrandStyle.astro reads them before anything is painted
const KEY = 'terzicon';

export function readBrand() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved?.brand?.ink && saved.styles ? saved : null;
  } catch {
    return null;
  }
}

export function saveBrand(saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // Private windows may refuse. The page still works, the brand is just not remembered.
  }
}

// Icons that the server put into a page, drawn again with the shapes of a brand.
import { drawOnPage } from './look.js';

export function drawPlacedIcons(brand) {
  for (const place of document.querySelectorAll('[data-icon]')) {
    if (place.closest('.bench')) continue; // icon-page.js draws those
    const { icon, state, size, textWeight, width } = place.dataset;
    place.innerHTML = drawOnPage(brand, icon, {
      state,
      size: +size,
      textWeight: +textWeight || undefined,
      width: +width,
    });
  }
}

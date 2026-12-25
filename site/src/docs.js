// Documentation and icon pages. When the visitor has a brand, icons are drawn again with its shapes,
// and copy buttons give what is on the screen.
import { onCopy } from './clipboard.js';
import { commandParts, texts } from './i18n.js';
import { FIRST_SECTOR } from './look.js';
import { drawPlacedIcons } from './page-icons.js';
import { commandSettings, currentBrand } from './share.js';

const language = document.documentElement.lang;
const text = texts[language] || texts.en;
let saved = currentBrand();

if (saved) drawPlacedIcons(saved.brand);

/** The page of an icon can change the whole set. */
addEventListener('set-changed', ({ detail }) => {
  saved = detail;
  drawPlacedIcons(saved.brand);
});
const commandNow = () =>
  commandParts(
    saved?.site || text.exampleSite,
    saved?.sector || FIRST_SECTOR,
    saved ? commandSettings(saved) : {},
    language,
  ).join(' ');

for (const button of document.querySelectorAll('[data-copy]')) {
  onCopy(button, () => button.dataset.copy.replaceAll('{command}', commandNow()), text);
}

// Copy buttons.

/** Text, or a promise of text. Safari only allows a copy that starts right at the click. */
export async function copyText(text) {
  try {
    if (typeof text === 'string') return await navigator.clipboard.writeText(text);
    const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
    return await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
  } catch {
    return copyTheOldWay(await text);
  }
}

/** For browsers and frames that keep the clipboard to themselves. */
function copyTheOldWay(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  const { activeElement } = document;
  document.body.append(field);
  field.select();
  const isCopied = document.execCommand('copy');
  field.remove();
  activeElement?.focus({ preventScroll: true });
  if (!isCopied) throw new Error('The browser does not allow a copy');
}

/** The words of a button. Its icon stays when they change. */
export const labelOf = (button) => button.querySelector('[data-label]') || button;

/** Copies on click and says so on the button for a moment. Without a text nothing happens. */
export function onCopy(button, getText, { copied, notCopied, announce }) {
  const place = labelOf(button);
  const label = place.textContent;
  // Room for the longest of its words, so that nothing around the button moves.
  const words = [label, button.dataset.copied || copied, notCopied];
  if (place !== button) place.dataset.widest = words.sort((a, b) => b.length - a.length)[0];
  button.addEventListener('click', async () => {
    const text = getText();
    if (!text) return;
    try {
      await copyText(text);
      place.textContent = button.dataset.copied || copied;
    } catch {
      place.textContent = notCopied;
    }
    announce?.(place.textContent);
    setTimeout(() => (place.textContent = label), 2400);
  });
}

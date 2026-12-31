// In a file of its own, because the website needs it in the browser.
/** "add-to-cart" → "AddToCart". A name cannot start with a digit: "3d-view" → "View3d". */
export function componentName(name) {
  const parts = name.split('-');
  if (/^\d/.test(parts[0])) parts.push(parts.shift());
  return parts.map((part) => part[0].toUpperCase() + part.slice(1)).join('');
}

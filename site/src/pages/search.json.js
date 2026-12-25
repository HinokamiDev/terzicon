import { catalog } from '../data/icons.js';

// Everyday phrases and concepts that are not drawn yet. Loads only when someone searches.
export const GET = () => {
  const phrases = Object.fromEntries(
    catalog.icons.filter((icon) => !icon.variantOf).map((icon) => [icon.name, icon.phrases]),
  );
  return new Response(
    JSON.stringify({ phrases, notDrawn: catalog.notDrawn, aliases: catalog.aliases }),
  );
};

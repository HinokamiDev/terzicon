import { catalog } from '../data/icons.js';

// For the search on this site and for AI tools: names, titles, meanings and states.
export const GET = () => {
  const icons = catalog.icons.map(({ phrases: _phrases, ...icon }) => icon);
  return new Response(JSON.stringify({ icons }));
};

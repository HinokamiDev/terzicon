// The same drawing as in the tab of the first page, as a file: search engines take only a file.
import { FIRST_SECTOR, presetBrand, tabIcon } from '../look.js';

export const GET = () =>
  new Response(tabIcon(presetBrand(FIRST_SECTOR)), {
    headers: { 'content-type': 'image/svg+xml' },
  });

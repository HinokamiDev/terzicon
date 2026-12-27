import { FIRST_SECTOR, WHITE, presetBrand } from '../look.js';
import { project } from '../project.js';

export const GET = () =>
  new Response(
    JSON.stringify({
      name: project.name,
      short_name: project.name,
      start_url: '/',
      display: 'browser',
      background_color: WHITE,
      theme_color: presetBrand(FIRST_SECTOR).accent,
      icons: ['192', '512'].map((size) => ({
        src: `/icon-${size}.png`,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose: 'any maskable',
      })),
    }),
    { headers: { 'content-type': 'application/manifest+json' } },
  );

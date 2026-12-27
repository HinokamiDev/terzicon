// The drawing of the tab for the home screen of a phone: white on the color of the first page. The
// phone cuts the corners itself.
import sharp from 'sharp';
import { FIRST_SECTOR, WHITE, presetBrand, tabIcon } from '../look.js';

const SHARE = 0.6;

export const getStaticPaths = () => ['180', '192', '512'].map((size) => ({ params: { size } }));

export async function GET({ params }) {
  const size = Number(params.size);
  const brand = presetBrand(FIRST_SECTOR);
  const drawing = tabIcon(brand).replaceAll(brand.accent, WHITE);
  const inside = Math.round(size * SHARE);
  const icon = await sharp(Buffer.from(drawing), { density: 72 * (inside / 32) })
    .resize(inside, inside)
    .png()
    .toBuffer();
  const picture = await sharp({
    create: { width: size, height: size, channels: 3, background: brand.accent },
  })
    .composite([{ input: icon }])
    .png({ palette: true })
    .toBuffer();
  return new Response(picture, { headers: { 'content-type': 'image/png' } });
}

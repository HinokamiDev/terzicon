// Made-up brands that a visitor can try without measuring anything. Each one has what measuring a
// real site gives: a look, the reason for every setting and the header it was read from.
import { completeBrand } from '../../packages/draw/brand.js';
import { brands } from '../../tools/brands.js';

const round =
  "ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', Archivo, system-ui, sans-serif";
const plain = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const serif = "Didot, 'Bodoni 72', 'Playfair Display', Georgia, serif";
const wide = 'Archivo, system-ui, sans-serif';

const nimbus = completeBrand({
  ink: '#1B1830',
  accent: '#5A3FD6',
  radius: 1.2,
  awning: 'flat',
  typeface: {
    family: 'Nimbus Text',
    capHeight: 0.7,
    menuWeight: 500,
    stems: { 400: 0.082, 500: 0.1, 600: 0.125, 700: 0.15 },
  },
});

const fennel = completeBrand({
  ink: '#1D3B2A',
  accent: '#B8481A',
  radius: 3.2,
  roundCaps: true,
  roundDots: true,
  awning: 'scalloped',
  typeface: {
    family: 'Fennel Round',
    capHeight: 0.7,
    menuWeight: 700,
    stems: { 400: 0.08, 600: 0.118, 700: 0.138, 800: 0.165 },
  },
});

/** `corner` says what the corners were read from; `css` dresses the header of the made-up site. */
const sites = {
  harbor: {
    name: 'Harbor',
    sector: 'fashion',
    look: { ...brands.harbor, variants: undefined }, // at this size its handbag looks like a padlock
    corner: { from: 'square', sharpLogo: true },
    css: {
      name: `300 1.25em ${plain};letter-spacing:.22em;text-transform:uppercase`,
      menu: `300 1em ${plain}`,
      corner: '0',
    },
  },
  quill: {
    name: 'Quill',
    sector: 'cosmetics',
    look: brands.quill,
    corner: { from: 'pill' },
    css: { name: `400 1.75em ${serif}`, menu: `400 1.1em ${serif}`, corner: '99px' },
  },
  volta: {
    name: 'Volta',
    sector: 'automotive',
    look: brands.volta,
    corner: { from: 'button', percent: 12 },
    css: {
      name: `800 1.35em ${wide};font-stretch:125%;text-transform:uppercase`,
      menu: `500 1em ${wide}`,
      corner: '0 10px 10px 0',
    },
  },
  fennel: {
    name: 'Fennel',
    sector: 'food',
    look: fennel,
    corner: { from: 'pill' },
    css: { name: `800 1.5em ${round}`, menu: `700 1em ${round}`, corner: '99px' },
  },
  nimbus: {
    name: 'Nimbus',
    sector: 'software',
    look: nimbus,
    corner: { from: 'button', percent: 15 },
    css: {
      name: `600 1.35em ${plain};letter-spacing:-.02em`,
      menu: `500 1em ${plain}`,
      corner: '6px',
    },
  },
};

const reasonsFor = ({ look, corner }) => ({
  ink: { id: 'ink', color: look.ink, dark: !!look.background },
  ...(look.accent ? { accent: { id: 'accent', color: look.accent, from: 'button' } } : {}),
  corner: { id: 'corner', radius: look.radius, ...corner },
  weight: { id: 'weight', family: look.typeface.family, weight: look.typeface.menuWeight },
});

export const exampleBrands = Object.fromEntries(
  Object.entries(sites).map(([key, site]) => [key, { ...site, reasons: reasonsFor(site) }]),
);

// Made-up brands that together use every setting of a profile. Tests and checks draw with them.
import { completeBrand } from '../packages/draw/brand.js';

const typeface = (family, capHeight, menuWeight, stems) => ({
  family,
  capHeight,
  menuWeight,
  stems,
});

export const brands = Object.fromEntries(
  Object.entries({
    // A quiet fashion house: thin and sharp
    harbor: {
      ink: '#1D1D1B',
      radius: 0,
      awning: 'flat',
      squareHub: true,
      variants: { cart: 'handbag', 'add-to-cart': 'handbag' },
      typeface: typeface('Harbor Sans', 0.66, 300, {
        300: 0.05,
        400: 0.08,
        500: 0.107,
        600: 0.137,
      }),
    },
    // A toy store: heavy, round, two colors and a tint
    pebble: {
      ink: '#1E3554',
      accent: '#D2502B',
      secondary: '#2F9E6E',
      tint: '#E3EAF2',
      radius: 3.6,
      roundCaps: true,
      awning: 'scalloped',
      typeface: typeface('Pebble', 0.69, 600, { 400: 0.077, 600: 0.111, 700: 0.138, 800: 0.17 }),
    },
    // A beauty brand whose logo has thick and thin strokes
    quill: {
      ink: '#2E1522',
      accent: '#A8195A',
      radius: 2.9,
      contrast: 0.57,
      roundDots: true,
      awning: 'scalloped',
      typeface: typeface('Quill', 0.7, 400, { 400: 0.077, 500: 0.119, 700: 0.156 }),
    },
    // A car maker on a dark site: only two corners are round
    volta: {
      ink: '#FFFFFF',
      background: '#16191D',
      radius: 1,
      corners: [0, 4, 4, 0],
      roundDots: true,
      awning: 'flat',
      variants: { cart: 'wheels', 'add-to-cart': 'wheels' },
      typeface: typeface('Volta', 0.7, 500, { 400: 0.071, 500: 0.096, 600: 0.125, 700: 0.156 }),
    },
  }).map(([name, brand]) => [name, completeBrand(brand)]),
);

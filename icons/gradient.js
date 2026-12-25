import { path, rect, round } from '#draw';

export const about = {
  name: { en: 'Gradient', tr: 'Renk geçişi' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['color gradient', 'color blend', 'linear gradient', 'fade'],
    tr: ['gradyan', 'degrade', 'renk degradesi', 'ton geçişi'],
  },
};

// Squares of a dither pattern, centered on x, y.
const squares = (size, x, rows) =>
  rows.map((y) => `M${round(x - size / 2)} ${round(y - size / 2)}h${size}v${size}h${-size}z`);

const ODD = [5.2, 10.6, 16];
const EVEN = [8, 13.4, 18.8];

export function draw(p) {
  return {
    body: [path(rect(2, 2, 20, 20), p)],
    // Full on the left, then a pattern that thins out, the way a screen mixes two colors.
    dots: [
      path(
        [
          [2.4, 2.4],
          [7.4, 2.4, 0],
          [7.4, 21.6, 0],
          [2.4, 21.6],
        ],
        p,
      ),
      'M7 3H10.1V6.6H7zM13.5 3H15.5V6.2H13.5zM10 17.4H12.8V21H10z',
      ...squares(2.8, 8.7, ODD),
      ...squares(2.8, 11.4, EVEN),
      ...squares(2, 14.5, ODD),
      ...(p.simple ? [] : squares(1.3, 17.3, EVEN)),
    ],
    // When filled, the light side is what gets cut out.
    selected: {
      dots: [
        ...squares(1.6, 7.2, ODD),
        ...squares(2.2, 10.2, EVEN),
        ...squares(2.8, 13.4, ODD),
        ...squares(2.8, 16.2, EVEN),
        ...squares(2.8, 18.8, ODD),
      ],
    },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'gradient fill', 'gradient background', 'gradient tool', 'dark to light',
    'from one color to another', 'color transition', 'smooth color change', 'two color background',
    'gradient map', 'dither', 'dithered square', 'pixels fading out', 'css gradient',
    'shade from left to right', 'add a gradient', 'radial gradient', 'colors melting together',
    'slowly gets lighter', 'sunset like background', 'not a flat color', 'fade to transparent',
    'graduated color', 'color ramp', 'mesh gradient', 'blend two colors', 'background fades',
  ],
  tr: [
    'gradyan dolgu', 'degrade arka plan', 'geçişli renk', 'koyudan açığa', 'bir renkten diğerine',
    'iki renkli geçiş', 'geçişli arka plan', 'yumuşak renk geçişi', 'soldan sağa açılan renk',
    'renk tonlaması', 'dolgu geçişi', 'noktalı renk geçişi', 'piksel piksel açılan kare',
    'gradyan aracı', 'kademeli renk', 'ombre', 'renk soluyor', 'renk yavaş yavaş açılıyor',
    'gün batımı gibi renkler', 'ombre saç', 'koyudan açığa boya', 'tonlar arası yumuşak geçiş',
    'düz renk olmasın', 'arka planı degradeli yap', 'zemin rengi kayarak değişsin',
    'renkleri birbirine karıştır', 'akan renk', 'lineer geçiş', 'radyal degrade',
  ],
};

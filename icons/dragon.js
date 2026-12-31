import { circle } from '#draw';

export const about = {
  name: { en: 'Dragon', tr: 'Ejderha' },
  topic: 'Weather and nature',
  sectors: ['books', 'baby'],
  words: {
    en: ['wyvern', 'mythical beast', 'fantasy'],
    tr: ['ejder', 'efsane yaratık', 'fantastik'],
  },
};

/** Scalloped wing, open jaws, a horn and an arrow at the end of the tail. */
export function draw(p) {
  const jaws = p.simple ? 'L3 11L2 9.8' : 'L3 12L2.4 10.6L6 9.6L2.2 9.8';
  return {
    body: [
      'M10.6 14C10.2 8.8 12.4 4.6 17 2C20.6 4.4 22.4 7.8 22.6 12.2C21 10.8 19.4 11.2 18.6 13C17.2 11.8 15.2 12.2 14.4 14.4z',
    ],
    solid: [
      `M1.8 8.4C1.8 7 2.8 6.4 4.4 6.2L5.8 4.8L10.4 1.8C9.6 3.6 9.2 5 9.5 6.4C10 8.2 9.8 9.8 9.4 11.2C9 12.6 9.4 13.4 10.6 13.6C13 14 14.4 15.2 15 17C15.4 18 16.6 18.2 18.2 18L17.8 16L22.6 18.8L18.6 22L18.4 20.4C16.6 20.8 15 20.4 14 19.6V22H11L10.4 19H8.6V22H5.4C5.4 20.6 5.8 19.8 6.4 19.2C5.2 17.6 5 15.4 5.8 13.6C6.2 12.8 6.4 12.2 6.4 11.6${jaws}C1.9 9.4 1.8 8.8 1.8 8.4z` +
        (p.simple ? '' : circle(6.8, 7, 0.8)),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dragon', 'fire breathing dragon', 'mythical beast', 'breathes fire', 'winged beast', 'wyvern',
    'fairy tale monster', 'year of the dragon', 'dragon slayer', 'knight and dragon',
    'fantasy creature', 'dungeon boss', 'guards the treasure', 'fantasy novel', 'flying lizard',
    'medieval legend', 'dragon egg', 'role playing game', 'spits flames', 'game of thrones',
    'chinese new year', 'scaly with wings', 'castle attacker', 'toothless', 'mythology',
    'fire monster', 'smaug', 'fantasy boss fight',
  ],
  tr: [
    'ejderha', 'ejder', 'ateş püsküren canavar', 'kanatlı canavar', 'masal canavarı',
    'ejderha yılı', 'efsanevi yaratık', 'fantastik kurgu', 'ağzından ateş çıkan',
    'hazineyi bekleyen', 'şövalye ve ejderha', 'ejderha yumurtası', 'uçan kertenkele',
    'kanatlı sürüngen', 'fantastik roman', 'rol yapma oyunu', 'oyun canavarı', 'ejderha avcısı',
    'alev püskürten yaratık', 'game of thrones', 'çin yeni yılı hayvanı', 'kanatlı dev sürüngen',
    'kaleyi yakan canavar', 'prensesi kaçıran', 'dövme motifi canavar', 'ejderhalar',
    'pullu kanatlı', 'zindan canavarı', 'hobbit filmi', 'ateş saçan', 'efsanelerdeki yılan',
    'çin mitolojisi',
  ],
};

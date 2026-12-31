import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Abacus', tr: 'Abaküs' },
  topic: 'School and science',
  sectors: ['education', 'baby'],
  words: {
    en: ['counting frame', 'counting beads', 'bead frame', 'soroban'],
    tr: ['sayı boncuğu', 'boncuklu hesap aleti', 'sayma boncuğu', 'çörkü'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const inset = capInset(p);
  const rows = [
    [5.6, [5.6, 9.8]],
    [12, [5.6, 15.6]],
    [18.4, [11.4, 15.6]],
  ];
  return {
    // Two posts and no frame around them, so that the beads get the room.
    lines: [`M${2 + half} ${2 + inset}V${22 - inset}M${22 - half} ${2 + inset}V${22 - inset}`],
    fineLines: rows.map(([y]) => `M3 ${y}H21`),
    solid: rows.flatMap(([y, beads]) =>
      beads.map((x) => path(rect(x, round(y - 2.3), 2.8, 4.6), evenRadius(p, 1.4))),
    ),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'learn to count', 'beads on rods', 'beads on a wire', 'old calculator', 'counting toy',
    'primary school maths', 'math for kids', 'mental arithmetic', 'count with beads',
    'wooden counting toy', 'preschool math', 'counting tool', 'first numbers', 'sliding beads',
    'ancient calculator', 'teach numbers', 'frame with colorful beads', 'slide beads to add',
    'chinese calculator', 'japanese counting tool', 'adding and subtracting toy',
    'before calculators existed', 'kindergarten counting', 'beads you push sideways',
    'arithmetic practice', 'math tutoring',
  ],
  tr: [
    'saymayı öğren', 'telde boncuklar', 'dizili boncuklar', 'eski hesap makinesi',
    'ilkokul matematik', 'birinci sınıf matematik', 'mental aritmetik', 'boncukla sayma',
    'çocuklar için matematik', 'okul öncesi sayılar', 'tahta sayı oyuncağı', 'onluk birlik',
    'sayı sayma oyuncağı', 'hesap tahtası', 'abaküs kursu', 'zihinden hesap',
    'renkli boncuklu çerçeve', 'boncuk kaydırarak toplama', 'tellere geçirilmiş boncuklar',
    'toplama çıkarma öğreten', 'hesap makinesinden önce kullanılan', 'anaokulu sayı köşesi',
    'bakkalın eski hesap aleti', 'boncukları sağa sola itmek', 'çarpım tablosu çalışması',
    'abaküsle hesap yapmak', 'çocuğa saymayı öğretmek', 'çubuklara dizili toplar',
    'hızlı hesap kursu', 'çin hesap aleti',
  ],
};

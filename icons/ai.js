import { path, round } from '#draw';

export const about = {
  name: { en: 'AI', tr: 'Yapay zekâ' },
  label: { en: 'AI assistant', tr: 'Yapay zekâ asistanı' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: [
      'ai sparkle',
      'artificial intelligence',
      'sparkle',
      'sparkles',
      'assistant',
      'magic',
      'smart',
      'ai assistant',
    ],
    tr: ['akıllı öneri', 'asistan', 'parıltı', 'yıldız'],
  },
  aliases: { sfSymbols: ['sparkles', 'sparkle'] },
};

// Rounded brands get a sparkle built from corners, sharp ones a sparkle with curved sides.
function roundedSparkle(p, x, y, size) {
  const inner = size * 0.3;
  const points = [
    [0, -size, 0.35],
    [inner, -inner, 0],
    [size, 0, 0.35],
    [inner, inner, 0],
    [0, size, 0.35],
    [-inner, inner, 0],
    [-size, 0, 0.35],
    [-inner, -inner, 0],
  ];
  return path(
    points.map(([dx, dy, corner]) => [round(x + dx), round(y + dy), corner]),
    { ...p, radius: size * 0.2 },
  );
}

function pointedSparkle(x, y, size) {
  const near = size * 0.085;
  const far = size * 0.36;
  return (
    `M${x} ${round(y - size)}C${round(x + near)} ${round(y - far)} ${round(x + far)} ${round(y - near)} ${round(x + size)} ${y}` +
    `C${round(x + far)} ${round(y + near)} ${round(x + near)} ${round(y + far)} ${x} ${round(y + size)}` +
    `C${round(x - near)} ${round(y + far)} ${round(x - far)} ${round(y + near)} ${round(x - size)} ${y}` +
    `C${round(x - far)} ${round(y - near)} ${round(x - near)} ${round(y - far)} ${x} ${round(y - size)}z`
  );
}

export function draw(p) {
  if (p.radius > 1.5) {
    return { body: [roundedSparkle(p, 10.9, 13, 8.9)], solid: [roundedSparkle(p, 18.7, 5.4, 3.3)] };
  }
  return { body: [pointedSparkle(10.9, 13.1, 8.9)], solid: [pointedSparkle(18.8, 5.2, 3.2)] };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ai', 'artificial intelligence', 'sparkle', 'sparkles', 'magic', 'ai assistant',
    'smart suggestions', 'generate with ai', 'shine', 'glitter', 'auto generate', 'twinkle',
    'do it for me', 'write it for me', 'help me decide', 'robot helper', 'ask the bot',
    'machine learning', 'shiny stars', 'like a wizard', 'picked for you', 'automatic summary',
    'smart helper', 'let the computer think', 'brain circuit', 'neural network', 'deep learning',
    'smart system', 'digital brain', 'model training', 'cognitive', 'intelligent',
    'automation brain',
  ],
  tr: [
    'yapay zeka', 'yapay zekâ', 'parıltı', 'parıldayan yıldızlar', 'akıllı öneri', 'asistan',
    'sihir', 'sihirli', 'akıllı arama', 'otomatik oluştur', 'bana öner', 'dört köşeli yıldız',
    'ışıltı', 'yapay zekayla yap', 'akıllı yardımcı', 'ne alacağımı bilmiyorum sen söyle',
    'benim yerime yaz', 'robot yardımcı', 'bana göre seç', 'kendi kendine yapsın',
    'akıllı asistana sor', 'pırıltı', 'yıldız tozu', 'parlayan yıldızcıklar', 'metni yazdır ona',
    'yeni özellik parlıyor', 'bilgisayar düşünsün', 'büyü', 'sihirli değnek gibi',
    'sizin için hazırladık', 'otomatik özet', 'devreli beyin', 'makine öğrenmesi', 'akıllı sistem',
    'yapay sinir ağı', 'dijital beyin', 'derin öğrenme', 'zeki asistan', 'otomatik düşünen',
    'model eğitimi', 'nöral ağ', 'beyin ve çip', 'algoritma', 'bilişsel teknoloji',
  ],
};

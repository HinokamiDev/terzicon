import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Fireworks', tr: 'Havai fişek' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['new year', 'celebration', 'light show', 'burst'],
    tr: ['yılbaşı', 'kutlama gecesi', 'ışık gösterisi', 'patlama'],
  },
  aliases: { sfSymbols: ['fireworks'] },
};

export function draw(p) {
  return {
    lines: [
      ...[0, 60, 120, 180, 240, 300].map((a) => {
        const t = ((a + 30) * Math.PI) / 180;
        const c = Math.cos(t);
        const q = Math.sin(t);
        return a === 60
          ? `M12 13V${round(22 - capInset(p))}`
          : `M${round(12 + 3.4 * c)} ${round(10 + 3.4 * q)}L${round(12 + 7 * c)} ${round(10 + 7 * q)}`;
      }),
    ],
    solid: [0, 60, 120, 180, 240, 300].map((a) => {
      const t = (a * Math.PI) / 180;
      return circle(round(12 + 8.5 * Math.cos(t)), round(10 + 7.6 * Math.sin(t)), 1.4);
    }),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sparkler', 'fireworks', 'sparks', 'celebration', 'party', 'new year eve', 'cake sparkler',
    'festive', 'glitter', 'boom', 'wedding sparklers', 'firecracker', 'firework', 'pyrotechnics',
    'light show', 'grand opening', 'independence day', 'night show',
  ],
  tr: [
    'maytap', 'çubuk fişek', 'kıvılcım', 'havai fişek', 'yılbaşı kutlaması', 'parti', 'yanan çubuk',
    'ışıltı', 'kutlama', 'doğum günü maytabı', 'pasta fişeği', 'kıvılcım saçan', 'düğün maytabı',
    'coşku', 'bayram akşamı', 'gökyüzünde patlayan ışık', 'yılbaşı gecesi', 'bayram', 'festival',
    'ışık gösterisi', 'açılış töreni', 'şenlik', 'yeni yıl', 'zafer kutlaması', 'gece gösterisi',
    'patlama ışıkları', 'düğün gösterisi',
  ],
};

import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Chip', tr: 'Çip' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'automotive'],
  words: {
    en: ['processor', 'cpu', 'semiconductor'],
    tr: ['işlemci', 'yonga', 'yarı iletken', 'elektronik', 'teknoloji', 'technology'],
  },
  aliases: { sfSymbols: ['cpu', 'memorychip'] },
};

export function draw(p) {
  const a = p.roundCaps ? 2 + p.weight / 2 : 2;
  const b = 24 - a;
  return {
    body: [path(rect(5, 5, 14, 14), p)],
    dots: [path(rect(9.4, 9.4, 5.2, 5.2), evenRadius(p, 0.8))],
    lines: [
      (p.simple ? [12] : [9, 15])
        .map((k) => `M${k} ${a}V5.4M${k} 18.6V${b}M${a} ${k}H5.4M18.6 ${k}H${b}`)
        .join(''),
    ],
  };
}

export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chip', 'processor', 'microchip', 'semiconductor', 'integrated circuit', 'circuit',
    'electronics', 'hardware', 'computer chip', 'silicon', 'microprocessor', 'chipset',
    'brain of the computer', 'how fast is it', 'how many cores', 'square with legs', 'motherboard',
    'embedded', 'gpu', 'tech specs', 'electronic brain', 'system on chip', 'computing power',
    'board component',
  ],
  tr: [
    'çip', 'işlemci', 'yonga', 'cpu', 'yarı iletken', 'elektronik', 'mikroçip', 'entegre devre',
    'bilgisayar beyni', 'devre', 'donanım', 'bacaklı kare', 'teknoloji', 'akıllı kontrol ünitesi',
    'mikroişlemci', 'bilgisayarım yavaş', 'telefonun beyni', 'içinde ne işlemci var',
    'kaç çekirdek', 'silikon parça', 'kenarında ayakları olan kare', 'elektronik kart', 'anakart',
    'gömülü sistem', 'hızlı işlemci', 'teknik donanım', 'akıllı araç bilgisayarı',
    'elektronik beyin', 'yongaseti', 'ram ve işlemci', 'böcek gibi bacaklı parça',
  ],
};

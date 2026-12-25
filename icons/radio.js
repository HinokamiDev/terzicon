import { capInset, circle, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Radio', tr: 'Radyo' },
  topic: 'Sound and video',
  sectors: ['electronics'],
  words: {
    en: ['transistor radio', 'fm', 'broadcast'],
    tr: ['radyo alıcısı', 'fm', 'radyo yayını'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 8, 20, 14), p)],
    details: p.simple ? ['M14.6 15H18'] : [circle(8.6, 15, 2.9), 'M14.8 12.8H18.4'],
    dots: [p.simple ? circle(8.8, 15, 2.5) : circle(16.6, 17, 1.4)],
    lines: [`M6 9L${round(18 - capInset(p))} ${round(2.6 + capInset(p) * 0.5)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'radio', 'fm', 'am', 'radio station', 'tuner', 'broadcast', 'listen live', 'wireless set',
    'transistor radio', 'portable radio', 'radio channel', 'radio with antenna',
    'turn on the radio', 'frequency', 'radio show', 'morning show', 'old radio',
    'news on the radio', 'radio receiver', 'no signal just static', 'boombox', 'ham radio',
    'internet radio', 'tune in', 'local station', 'am fm receiver', 'dial with frequencies',
    'kitchen radio', 'radio advertising', 'dj on air', 'long wave',
  ],
  tr: [
    'radyo', 'fm radyo', 'radyo dinle', 'radyo yayını', 'radyo istasyonu', 'frekans',
    'antenli kutu', 'eski radyo', 'transistörlü radyo', 'el radyosu', 'pilli radyo', 'radyo kanalı',
    'radyo programı', 'haber dinlemek', 'radyoyu aç', 'istasyon ara', 'nostaljik radyo',
    'radyo alıcısı', 'maçı radyodan dinle', 'türkü dinlediğimiz kutu', 'ajans dinlemek',
    'lambalı radyo', 'arkası yarın', 'cızırtılı frekans', 'radyo cızırtısı', 'radyo reklamı',
    'canlı radyo', 'internet radyosu', 'yerel radyo', 'polis radyosu', 'mutfakta çalan radyo',
    'dalga ayar düğmesi', 'uzun dalga', 'amatör telsiz', 'tranzistör',
  ],
};

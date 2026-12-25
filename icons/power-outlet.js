import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Power outlet', tr: 'Priz' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['power socket', 'outlet', 'wall socket', 'plug socket'],
    tr: ['elektrik prizi', 'duvar prizi', 'akım'],
  },
  aliases: { sfSymbols: ['poweroutlet.type.f'] },
};

export function draw(p) {
  return {
    body: [path(rect(2.4, 2.4, 19.2, 19.2), evenRadius(p, 3))],
    details: [circle(12, 12, 5.4)],
    dots: [circle(9.8, 12, 1.1), circle(14.2, 12, 1.1)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'socket', 'electrical outlet', 'power point', 'wall plug', 'where to plug in',
    'charge my phone here', 'two holes in wall', 'electricity available', 'mains', 'plug in device',
    'power at the seat', 'laptop charging spot', 'socket fitting', 'electrician', 'grounded outlet',
    'power supply', 'outlets per room', 'ac power', 'face with two holes', 'charging point',
  ],
  tr: [
    'elektrik yuvası', 'fişi takacak yer', 'iki delikli', 'şarj takacak yer',
    'telefonu nereye takarım', 'elektrik var mı', 'topraklı priz', 'üçlü priz', 'çoklu priz yuvası',
    'duvardaki delikler', 'şarj noktası masada', 'elektrik tesisatı', 'cihaz fişe tak',
    'enerji alma', 'priz sayısı', 'priz montajı', 'elektrikçi', 'masada priz',
    'laptop şarj edecek yer', 'yuvarlak iki delik', 'uzatma yuvası', 'güç kaynağı',
    'şebeke elektriği', 'priz arızası', 'elektrik soketi', 'çalışma alanında priz',
  ],
};

import { evenRadius, ground, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Screen size', tr: 'Ekran boyutu' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['inch', 'diagonal', 'display size', 'tv size'],
    tr: ['inç', 'ekran köşegeni', 'kaç ekran', 'televizyon boyutu'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2.6, 20, 15.4), evenRadius(p, 2.4))],
    lines: ['M12 18V21', ground(p, 7, 17)],
    details: [
      'M8 13.4L16 7.2',
      line(
        [
          [12.6, 7],
          [16.2, 7],
          [16.2, 10.4],
        ],
        noRadius(p),
      ),
      line(
        [
          [7.8, 10.2],
          [7.8, 13.6],
          [11.4, 13.6],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'how many inches', 'screen inches', 'diagonal measurement', 'monitor size',
    'laptop screen size', 'how big is the screen', 'corner to corner', 'display diagonal',
    'panel size', 'choose size in inches', 'filter by screen size', '55 inch', 'viewable area',
    'television inches', 'screen dimensions', 'display dimensions', 'big screen or small',
    'arrow across the screen', 'screen specs', 'will the tv fit', 'screen length',
  ],
  tr: [
    'ekran ölçüsü', 'ekran kaç inç', 'kaç inçlik', 'ekranı ne kadar büyük', 'ekran büyüklüğü',
    'köşeden köşeye ölçü', 'çapraz ok olan ekran', 'ekran ebadı', 'televizyon kaç ekran',
    'monitör boyutu', 'laptop ekran ölçüsü', 'telefon ekran boyutu', 'büyük ekran mı',
    'küçük ekran mı', 'boyuta göre filtrele', 'inç seçin', 'ekran seçenekleri', '55 inç',
    '82 ekran', 'ekran teknik özellikleri', 'salonuma sığar mı televizyon', 'ekranın çaprazı',
    'görüntü alanı', 'panel boyutu', 'santim olarak ekran', 'ekran genişliği',
  ],
};

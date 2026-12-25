import { circle, ground } from '#draw';

export const about = {
  name: { en: 'Desk globe', tr: 'Yerküre' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['earth', 'geography', 'planet', 'school globe'],
    tr: ['dünya', 'coğrafya', 'masa küresi', 'ülkeler'],
  },
};

export function draw(p) {
  return {
    body: [circle(11, 9.4, 6.6)],
    details: [
      'M4.4 9.4H17.6',
      p.simple ? '' : 'M11 2.8C8 6.4 8 12.4 11 16M11 2.8C14 6.4 14 12.4 11 16',
    ].filter(Boolean),
    lines: ['M17.2 2.6A9.2 9.2 0 0 1 5.4 16.8', 'M13 18.4V21', ground(p, 7.4, 18.6)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'planet', 'planet earth', 'globe on a stand', 'spinning globe', 'continents', 'countries',
    'world map', 'geography class', 'global', 'international', 'worldwide', 'around the world',
    'see the world', 'choose country', 'travel abroad', 'ship worldwide', 'study abroad',
    'overseas', 'model of the earth', 'school globe',
  ],
  tr: [
    'ayaklı küre', 'dönen küre', 'masadaki dünya modeli', 'yer yuvarlağı', 'yeryüzü', 'gezegenimiz',
    'kıta', 'kıtalar', 'coğrafya dersi', 'sosyal bilgiler', 'okuldaki dünya maketi', 'ülke seç',
    'hangi ülke nerede', 'dünya haritası', 'dünyayı gezmek istiyorum', 'dünya turu', 'yurt dışı',
    'yurt dışına gönderim', 'uluslararası', 'küresel', 'evrensel', 'gezip görmek',
    'yurt dışı eğitim', 'dünyanın her yerine', 'tüm dünyada varız', 'ülkeleri öğreniyorum',
  ],
};

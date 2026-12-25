import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Signal', tr: 'Sinyal' },
  topic: 'Status and actions',
  sectors: ['electronics', 'software'],
  words: {
    en: ['reception', 'network bars', 'coverage'],
    tr: ['çekim gücü', 'şebeke', 'kapsama alanı', 'çubuklar'],
  },
  aliases: { sfSymbols: ['cellularbars'] },
};

export function draw(p) {
  return {
    solid: [
      [2, 16],
      [7.4, 11.6],
      [12.8, 7.2],
      [18.2, 2.8],
    ].map(([x, y]) => path(rect(x, y, 3.8, 21.2 - y), evenRadius(p, 1))),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'signal strength', 'cell signal', 'bars on phone', 'rising bars', 'staircase bars',
    'mobile data', 'cellular', 'reception bars', 'connection strength', 'weak signal',
    'strong signal', 'coverage map', 'network quality', 'do i have service', 'five g', 'four g',
    'phone signal', 'antenna bars', 'connectivity level',
  ],
  tr: [
    'sinyal gücü', 'çekim', 'çekim çubukları', 'telefon çekiyor mu', 'şebeke çubukları',
    'kademeli çubuklar', 'küçükten büyüğe çizgiler', 'merdiven gibi çubuklar', 'sinyal seviyesi',
    'hat çekiyor', 'bağlantı gücü', 'mobil veri', 'hücresel ağ', 'dört g', 'beş g',
    'buradan çekiyor mu', 'operatör çekimi', 'kapsama haritası', 'çekim kalitesi',
    'bağlantı kalitesi', 'güçlü bağlantı', 'zayıf sinyal', 'telefon çubuğu', 'ağ kalitesi',
    'sinyal durumu', 'şebeke var mı',
  ],
};

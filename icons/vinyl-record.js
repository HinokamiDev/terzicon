import { circle } from '#draw';

export const about = {
  name: { en: 'Vinyl record', tr: 'Plak' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['album', 'cd', 'record player', 'disc'],
    tr: ['albüm', 'pikap', 'disk', 'müzik diski'],
  },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M5.8 12A6.2 6.2 0 0 1 12 5.8M18.2 12A6.2 6.2 0 0 1 12 18.2'],
    dots: [circle(12, 12, 2.3)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'disc', 'album', 'compact disc', 'vinyl', 'record', 'optical disc', 'burn disc',
    'installation disc', 'songs', 'cd rom', 'movie disc', 'dvd player', 'disc drive', 'data disc',
    'writable disc', 'film collection', 'compact disk', 'media disc', 'lp', 'turntable',
    'gramophone', 'phonograph', 'dj deck', 'scratch a record', '45 rpm', 'crackling sound',
    'black round music thing', 'record store', 'vintage music', 'needle on the record',
  ],
  tr: [
    'disk', 'cd', 'dvd', 'albüm', 'müzik cdsi', 'plak', 'film diski', 'optik disk',
    'yuvarlak parlak', 'diske yaz', 'kurulum diski', 'yuvarlak ortası delik', 'şarkılar', 'format',
    'blu ray', 'veri diski', 'dvd film', 'dvd oynatıcı', 'parlak disk', 'disk sürücü',
    'film arşivi', 'yazılabilir disk', 'altın disk', 'gramofon', 'taş plak', 'kırk beşlik',
    'longplay', 'uzunçalar', 'plak iğnesi', 'cızırtılı müzik', 'dedemden kalma plaklar', 'plakçı',
    'sahaf plak', 'dj plağı', 'siyah yuvarlak müzik şeyi', 'otuz üç devir', 'retro müzik',
    'plak koleksiyonu',
  ],
};

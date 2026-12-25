import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Bus stop', tr: 'Otobüs durağı' },
  topic: 'Travel',
  sectors: ['travel', 'education'],
  words: {
    en: ['bus station', 'transit stop', 'bus shelter'],
    tr: ['durak', 'servis durağı', 'otobüs bekleme yeri'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(9.6, 4, 12.4, 15.4), evenRadius(p, 2.4))],
    details: ['M9.6 12H22'],
    dots: p.simple ? [] : [circle(13, 15.6, 1.05), circle(18.6, 15.6, 1.05)],
    solid: [
      circle(4.8, 4.8, 2.8),
      path(rect(11, 18.4, 3, 3.6), evenRadius(p, 0.8)),
      path(rect(17.6, 18.4, 3, 3.6), evenRadius(p, 0.8)),
    ],
    lines: [`M4.8 6V${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bus stop', 'public transport', 'where to catch the bus', 'bus sign', 'boarding point',
    'bus timetable', 'nearest stop', 'wait for the bus', 'next bus', 'get off here',
    'pick up point', 'school bus stop', 'bus pole', 'bus and sign', 'which stop', 'shuttle pick up',
    'i missed the bus', 'how to get to work', 'roadside bench with a roof', 'sign at the roadside',
    'where does the shuttle stop', 'coach stop', 'which bus goes there', 'getting here by bus',
    'press the bell', 'park and ride', 'bus arrival times', 'walk to the stop',
  ],
  tr: [
    'otobüs durağı', 'en yakın durak', 'durak tabelası', 'toplu taşıma', 'otobüs nereden kalkıyor',
    'minibüs durağı', 'nerede ineceğim', 'sefer saatleri', 'hat bilgisi', 'aktarma noktası',
    'otobüsle geliş', 'durakta bekliyorum', 'otobüs kaçta gelir', 'hangi durakta ineyim',
    'okul servisi nereden alıyor', 'biniş noktası', 'sıradaki durak', 'otobüsü kaçırdım',
    'işe nasıl gideceğim', 'yağmurda altında beklenen', 'yol kenarındaki tabela', 'iett',
    'dolmuş durağı', 'metrobüs', 'servis beni nereden alacak', 'ineceğim yere yaklaştım',
    'bas stop', 'tenteli bekleme yeri', 'kaç numara geçiyor', 'toplu taşımayla ulaşım',
    'durağa yürüme mesafesi', 'otobüs saatleri',
  ],
};

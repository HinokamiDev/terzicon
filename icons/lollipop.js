import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Lollipop', tr: 'Lolipop' },
  topic: 'Food and drink',
  sectors: ['baby', 'food'],
  words: {
    en: ['lolly', 'sucker', 'candy on a stick', 'swirl candy'],
    tr: ['çubuklu şeker', 'horoz şekeri', 'saplı şeker', 'yalanan şeker'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 9.8, 7.8)],
    details: [
      p.simple
        ? 'M12 9.8A1.8 1.8 0 0 1 15.4 9.8A3.4 3.4 0 0 1 8.6 9.8'
        : 'M12 9.8A1.7 1.7 0 0 1 15.4 9.8A3.1 3.1 0 0 1 9 9.8A3.8 3.8 0 0 1 12 6',
    ],
    lines: [`M12 17.4V${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sweet', 'candy shop', 'kids treat', 'party favor', 'confectionery', 'sugar pop', 'fairground',
    'sweet tooth', 'spiral candy', 'lick it', 'candy store', 'rainbow swirl', 'treat for children',
    'sugary', 'round candy with stick', 'carnival', 'stop the kid crying', 'doctor gives you one',
    'sugar on a stick', 'swirly round sweet', 'chupa chups', 'bad for teeth', 'trick or treat',
    'hard candy', 'childhood sweets', 'jawbreaker', 'sweets on sticks',
  ],
  tr: [
    'renkli helezon şeker', 'çocuk şekeri', 'şekerci', 'doğum günü ikramı', 'çocuklara ödül',
    'panayır', 'lunapark', 'şeker dükkanı', 'tatlı krizi', 'yuvarlak şeker', 'sarmal şeker',
    'bayram şekeri', 'meyveli lolipop', 'çocuk ikramı', 'şekerleme', 'parti ikramı',
    'spiral desenli şeker', 'çocuk ağlamasın diye verilen', 'çubuğun ucunda şeker',
    'yalaya yalaya biten', 'çubukta yuvarlak renkli', 'salyangoz gibi kıvrılan şeker',
    'emmeli şeker', 'çupa çups', 'lolipop şeker', 'elma şekeri', 'macun şekeri',
    'berberde verilen şeker', 'diş çürüten', 'şeker bayramı', 'ağızda eriyen', 'çocuk partisi',
  ],
};

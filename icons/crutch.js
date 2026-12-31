import { evenRadius, movePath, path, rect } from '#draw';

export const about = {
  name: { en: 'Crutch', tr: 'Koltuk değneği' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['crutches', 'walking aid', 'underarm crutch'],
    tr: ['değnek', 'yürüme desteği', 'yürüme değneği'],
  },
};

// One crutch with its middle at x = 0: pad, two rails with the grip low between them, leg, foot.
const crutch = (p, x) => {
  const place = (data) => movePath(data, x, 0);
  return {
    rails: ['M-2.8 4L-2.8 11C-2.8 13.6 0 13.8 0 16.4', 'M2.8 4L2.8 11C2.8 13.6 0 13.8 0 16.4'].map(
      place,
    ),
    leg: place('M0 16L0 20.6'),
    solid: [
      path(rect(-4.6, 2, 9.2, 2.8), evenRadius(p, 1.4)),
      path(rect(-2.8, 9.4, 5.6, 1.9), evenRadius(p, 0)),
      path(rect(-1.9, 19.2, 3.8, 2.8), evenRadius(p, 0.8)),
    ].map(place),
  };
};

/** A pair: one alone was taken for a paint brush. */
export function draw(p) {
  const pair = [6.6, 17.4].map((x) => crutch(p, x));
  return {
    fineLines: pair.flatMap(({ rails }) => rails),
    lines: pair.map(({ leg }) => leg),
    solid: pair.flatMap(({ solid }) => solid),
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crutch', 'injury', 'broken leg', 'mobility aid', 'orthopedic', 'medical supply',
    'sprained ankle', 'leg in a cast', 'after knee surgery', 'hard to walk', 'sports injury',
    'foot surgery', 'limping', 'broken foot', 'relearn to walk', 'helps you walk',
    'under the arm support', 'injured player', 'orthopedics', 'medical supplies', 'rehab',
    'walk with injured leg', 'armpit walking stick', 'recovering from surgery',
  ],
  tr: [
    'koltuk değneği', 'sakatlık', 'ayağım kırık', 'medikal ürün', 'yaralanma', 'yardımcı cihaz',
    'engellilik', 'ayağım alçıda', 'ameliyat sonrası yürüme', 'topallamak', 'bastonla gezmek',
    'geçici sakatlık', 'tek ayak üstünde', 'burkulan bilek', 'değnekle yürümek', 'bacağım kırıldı',
    'ayağı kırılınca kullanılan', 'kırık bacak', 'bacağım alçıda', 'koltuk altına konan',
    'yürümeye yardımcı', 'ortopedi', 'medikal ürünler', 'ayağı burkulan', 'sakatlanan oyuncu',
    'fizik tedavi', 'engelli desteği', 'ameliyat sonrası yürümek',
  ],
};

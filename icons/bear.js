import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Bear', tr: 'Ayı' },
  topic: 'Weather and nature',
  sectors: ['books', 'travel'],
  words: {
    en: ['grizzly', 'brown bear', 'wildlife'],
    tr: ['boz ayı', 'yaban hayatı', 'orman hayvanı'],
  },
};

/** Small ears far apart on a head that widens to the jaw; the toy bear has a round one. */
export function draw(p) {
  return {
    body: [
      'M12 4.4C13.4 4.4 14.7 4.6 15.8 5C16.2 3.2 17.4 2.2 19 2.2C20.8 2.2 22 3.5 22 5.3C22 6.8 21.2 8 20 8.5C21.2 10.2 22 12.2 22 14.2C22 19 17.8 21.8 12 21.8C6.2 21.8 2 19 2 14.2C2 12.2 2.8 10.2 4 8.5C2.8 8 2 6.8 2 5.3C2 3.5 3.2 2.2 5 2.2C6.6 2.2 7.8 3.2 8.2 5C9.3 4.6 10.6 4.4 12 4.4z',
    ],
    dots: [
      circle(8.2, 11, 1.25),
      circle(15.8, 11, 1.25),
      path(
        [
          [9.2, 13.2],
          [14.8, 13.2],
          [12, 16.8],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: p.simple ? null : ['M12 15.6V17.4M9.4 17.4C10.2 18.6 13.8 18.6 14.6 17.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bear', 'bear face', 'grizzly', 'brown bear', 'black bear', 'polar bear', 'wildlife',
    'hibernation', 'winter sleep', 'forest animal', 'honey lover', 'bear head', 'growl',
    'wild bear', 'bear market', 'beware of bears', 'bear cub', 'cuddly toy', 'panda', 'bear tracks',
    'three bears story', 'national park warning', 'sleeps all winter', 'raids the campsite',
    'round ears furry', 'bear hug', 'kodiak', 'cave animal',
  ],
  tr: [
    'ayı', 'ayı yüzü', 'boz ayı', 'ayı başı', 'orman ayısı', 'kış uykusu', 'vahşi ayı', 'bal seven',
    'yaban hayatı', 'ayı çıkabilir', 'kahverengi ayı', 'kutup ayısı', 'yavru ayı', 'iri hayvan',
    'ayı piyasası', 'kış uykusuna yatan', 'peluş ayı', 'pelüş oyuncak', 'koca oğlan',
    'balı çok seven hayvan', 'kampta çöpleri karıştıran', 'ayıdan kaçmak', 'düşen piyasa',
    'mağarada uyuyan', 'pençeli iri hayvan', 'doğa parkı', 'milli park uyarısı', 'grizli',
    'masaldaki üç ayı', 'tüylü yuvarlak kulaklı',
  ],
};

import { capInset, ground, round } from '#draw';

export const about = {
  name: { en: 'Helicopter', tr: 'Helikopter' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['chopper', 'air ambulance', 'helicopter tour'],
    tr: ['hava taşıtı', 'hava ambulansı', 'helikopter turu'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const half = p.weight / 2;
  return {
    body: [
      'M8 7H14C18.6 7 22 10 22 14.2C22 16.6 20.6 17.8 18.6 17.8H14.4C11.8 17.8 10.4 16.6 9.6 14.2z',
    ],
    details: p.simple ? [] : ['M15 7.4V12.8H21.6'],
    lines: [
      `M9 9.4H${round(2 + half)}M${round(2 + half)} ${round(5.8 + c)}V${round(13 - c)}`,
      `M${round(5 + c)} ${round(2 + half)}H${round(22 - c)}M13.4 3V7.6`,
      'M15.8 17.4V21',
      ground(p, 9.6, 22),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'whirlybird', 'spinning blades on top', 'see the city from above', 'scenic flight',
    'private flight', 'charter a helicopter', 'hover', 'helipad', 'airlift', 'fly over the city',
    'mountain rescue', 'helicopter', 'copter', 'aircraft', 'aviation', 'rotor', 'air ambulance',
    'helicopter tour', 'air taxi', 'rescue', 'flight', 'heliport',
  ],
  tr: [
    'tepesinde pervane dönen', 'üstünde pervanesi olan', 'havada asılı duran araç',
    'pat pat ses çıkaran', 'ambulans helikopter', 'yukarıdan şehir turu', 'şehri havadan gör',
    'helikopter kirala', 'havalimanına hızlı ulaşım', 'dağda kurtarma', 'oyuncak helikopter',
    'özel uçuş', 'trafiğe takılmadan git', 'vip transfer', 'helikopter', 'pervaneli hava aracı',
    'hava taksi', 'uçan araç', 'pervane', 'hava ambulansı', 'helikopter turu', 'havadan ulaşım',
    'dikey kalkış', 'kurtarma helikopteri', 'havacılık', 'pist', 'transfer', 'gökyüzünde uçmak',
    'chopper',
  ],
};

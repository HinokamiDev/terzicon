import { circle, ellipse, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Deer', tr: 'Geyik' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: {
    en: ['stag', 'antlers', 'reindeer'],
    tr: ['karaca', 'ren geyiği'],
  },
};

/** Branched antlers above a small face with a dark nose. */
export function draw() {
  const beam = 'M13.8 9.8C14 8 15.6 7.4 17.6 7C19.6 6.6 20.8 5.2 20.8 3';
  const tine = 'M16.6 7.2C15.8 6 15.6 4.6 15.8 3';
  const ear = 'M16.4 12C17.8 10.6 20 10.2 22 11C21.4 13.4 19.2 14.8 16.8 14.4z';
  const eyes = [circle(10.1, 13.8, 0.95), circle(13.9, 13.8, 0.95)];
  return {
    body: [
      'M12 9.2C15.4 9.2 17.6 10.8 17.6 13.4C17.6 15.4 16.4 16.8 15.8 18.6C15.2 20.8 14.2 22.2 12 22.2C9.8 22.2 8.8 20.8 8.2 18.6C7.6 16.8 6.4 15.4 6.4 13.4C6.4 10.8 8.6 9.2 12 9.2z',
    ],
    lines: [beam, mirrorPath(beam), tine, mirrorPath(tine)],
    solid: [ear, mirrorPath(ear)],
    dots: [...eyes, 'M8.4 18.2H15.6C15.2 20.8 14.2 22.2 12 22.2C9.8 22.2 8.8 20.8 8.4 18.2z'],
    selected: { dots: [...eyes, ellipse(1.9, 1.4, 0, 12, 19)] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'deer', 'reindeer', 'stag', 'antlers', 'doe', 'buck', 'forest animal', 'christmas deer', 'fawn',
    'deer crossing', 'woodland', 'venison', 'deer head', 'pulls the sleigh', 'rudolph',
    'hunting season', 'big antlers', 'forest walk', 'deer on the road', 'branches on its head',
    'santa animal', 'road sign animal', 'elk', 'moose like animal', 'jagermeister',
    'national park wildlife', 'spotted baby', 'graceful forest creature',
  ],
  tr: [
    'geyik', 'boynuzlu hayvan', 'ren geyiği', 'ceylan', 'karaca', 'orman hayvanı', 'çatallı boynuz',
    'yılbaşı geyiği', 'noel geyiği', 'orman', 'av hayvanı', 'geyik boynuzu',
    'dikkat hayvan çıkabilir', 'doğa', 'geyik kafası', 'dallı boynuzlu', 'kızağı çeken',
    'av sezonu', 'yola geyik çıkabilir', 'alageyik', 'başında dallar olan',
    'boynuzları dallanan hayvan', 'ormanda zıplayan zarif', 'yola çıkan hayvan levhası', 'geyikler',
    'noel babanın hayvanı', 'erkek geyik', 'benekli yavru', 'milli park hayvanı', 'geyik muhabbeti',
    'kırmızı burunlu', 'avcılık', 'iri siyah gözlü hayvan',
  ],
};

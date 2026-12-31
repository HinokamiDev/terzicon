import { circle, ellipse, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Pig', tr: 'Domuz' },
  topic: 'Weather and nature',
  sectors: ['food', 'baby'],
  words: { en: ['hog', 'pork', 'swine', 'piglet'], tr: ['domuzcuk', 'domuz eti', 'yaban domuzu'] },
};

/** The snout with its two nostrils says pig; the ears point up and out. */
export function draw() {
  const ear =
    'M15.2 5.4C16.8 3.4 19 2.2 21.4 2.2C21.9 5 21.2 7.6 19.6 9.6C18.6 7.8 17.2 6.3 15.2 5.4z';
  // Negative widths turn the nostrils the other way round, which cuts them out of the snout.
  const nostrils = ellipse(-0.85, 1.3, 0, 10.2, 15.3) + ellipse(-0.85, 1.3, 0, 13.8, 15.3);
  return {
    body: [ellipse(9.6, 9, 0, 12, 13)],
    solid: [ear, mirrorPath(ear)],
    dots: [circle(8, 10, 1.25), circle(16, 10, 1.25), ellipse(4.6, 3.3, 0, 12, 15.3) + nostrils],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pig', 'piggy', 'swine', 'hog', 'pork', 'farm animal', 'livestock', 'contains pork', 'boar',
    'farm', 'piglet', 'sow', 'pig face', 'pig snout', 'oink', 'no pork', 'pigsty',
    'bacon comes from', 'two nostrils', 'pink farm animal', 'round snout', 'curly tail', 'ham',
    'loves mud', 'wilbur', 'piggy bank animal', 'three little', 'not halal',
  ],
  tr: [
    'domuz', 'çiftlik hayvanı', 'pembe hayvan', 'domuzcuk', 'yaban domuzu', 'kıvırcık kuyruk',
    'hayvancılık', 'çiftlik', 'domuz eti', 'domuz ürünü içerir', 'oink', 'pembe burunlu',
    'domuz yılı', 'besi hayvanı', 'domuz burnu', 'domuz yüzü', 'domuz eti içermez',
    'üç küçük domuz', 'çamurda yuvarlanan', 'yuvarlak burunlu pembe', 'burnunda iki delik',
    'çamur seven', 'kumbara hayvanı', 'jambon', 'helal olmayan et', 'iki delikli burun',
    'domuz yağı', 'çiftlikteki pembe', 'domuzlar', 'kıvrık kuyruklu', 'alerjen et uyarısı',
    'tombul pembe hayvan',
  ],
};

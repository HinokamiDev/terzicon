import { circle } from '#draw';

export const about = {
  name: { en: 'Hedgehog', tr: 'Kirpi' },
  topic: 'Weather and nature',
  sectors: ['baby', 'books'],
  words: { en: ['spines', 'prickly', 'porcupine'], tr: ['dikenli', 'oklu kirpi', 'bahçe hayvanı'] },
};

/** A coat of spines over a pointed snout. */
export function draw(p) {
  const quills = p.simple
    ? ['M15.4 10.4L14.6 12.2', 'M17.2 15.4L15.4 15.8']
    : ['M13.4 9.6L13 11.2', 'M16.8 11.2L15.4 12.8', 'M17.2 15.7L15.4 16.1'];
  return {
    body: [
      'M2 16.4C3.8 15 5.6 13.4 6.8 11L6 7.4L9.2 7.8L9.8 4.2L12.4 6.2L14.6 3L16.2 6.2L19.2 5L19.2 8.4L22.2 9.6L20.8 12.4L22.4 15L20.8 16.8L21 20H5C3 20 2 18.4 2 16.4z',
    ],
    details: ['M6.8 11C10.2 11.8 12.2 15 11 20', ...quills],
    cutouts: ['M5.8 10.6L6.8 11C10.2 11.8 12.2 15 11 20V21', ...quills],
    dots: [circle(8, 15.5, p.simple ? 1 : 1.15)],
    solid: [circle(3, 16.4, 1.5), 'M6.4 19H10V22H6.4z', 'M15 19H18.6V22H15z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hedgehog', 'spiny', 'spikes', 'prickly', 'small mammal', 'spiny animal', 'garden animal',
    'nocturnal', 'curl up', 'wildlife', 'quills', 'cute animal', 'hibernation', 'porcupine',
    'do not touch', 'prickly personality', 'curls into a ball', 'spiky ball', 'handle with care',
    'needles on back', 'pointy nose small animal', 'rolls up', 'living pincushion',
    'garden night visitor', 'ouch spines', 'small thorny animal', 'eats slugs',
  ],
  tr: [
    'kirpi', 'dikenli hayvan', 'dikenler', 'iğneli hayvan', 'bahçe hayvanı', 'sevimli kirpi',
    'top olan hayvan', 'küçük memeli', 'gece hayvanı', 'yaban hayvanı', 'savunma', 'dikenli sırt',
    'kış uykusu', 'elime battı', 'oklu kirpi', 'dokununca top olan', 'kirpi gibi saçlar',
    'diken diken', 'sırtı iğne dolu', 'üstü dikenli küçük', 'mantar taşıyan hayvan',
    'sırtında elma taşıyan', 'bahçede gece gezen', 'batıyor dokunma', 'yuvarlanıp top olan',
    'kaktüs gibi hayvan', 'kirpiler', 'minik sivri burunlu', 'solucan yiyen', 'iğneleri olan',
    'masal kitabı hayvanı',
  ],
};

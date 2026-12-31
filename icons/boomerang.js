export const about = {
  name: { en: 'Boomerang', tr: 'Bumerang' },
  topic: 'Games and culture',
  sectors: ['baby', 'travel'],
  words: {
    en: ['throwing stick', 'returning stick', 'curved stick'],
    tr: ['geri dönen sopa', 'fırlatma sopası', 'kavisli tahta'],
  },
};

export function draw() {
  return {
    body: [
      'M18.7 2C14.2 2 10.2 2.3 6.4 3.2C4.6 3.6 3.6 4.6 3.2 6.4C2.3 10.2 2 14.2 2 18.7C2 23.1 8.5 23.1 8.7 18.7C8.8 14.8 9.2 12 9.9 10.9C10.1 10.5 10.5 10.1 10.9 9.9C12 9.2 14.8 8.8 18.7 8.7C23.1 8.5 23.1 2 18.7 2z',
    ],
    details: ['M15.4 0.6L15.9 10.4', 'M0.6 15.4L10.4 15.9'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'boomerang', 'throw and return', 'comes back', 'australian', 'aboriginal', 'backfire',
    'repercussion', 'curved wood', 'what goes around comes around', 'outdoor toy',
    'throw it and catch it', 'returning customer', 'australia souvenir', 'bent wooden stick',
    'comes back when thrown', 'v shaped wood', 'australian throwing toy', 'aboriginal hunting tool',
    'throw and catch', 'spins through the air', 'returns to you', 'bent wooden toy',
    'looping video effect',
  ],
  tr: [
    'bumerang', 'fırlat geri gelsin', 'aborjin aleti', 'avustralya', 'atınca dönen',
    'v şeklinde tahta', 'fırlatmak', 'geri teper', 'dönüp dolaşıp gelmek', 'plaj oyunu',
    'ters tepme', 'avustralya hatırası', 'attığın sana döner', 'açık hava oyuncağı',
    'atınca geri gelen', 'avustralya yerlilerinin aleti', 'aborjin avcı sopası',
    'dönerek uçan sopa', 'fırlatıp tutmak', 'kıvrık tahta oyuncak', 'müşteri geri gelsin',
    'geri dönüş sembolü', 'dirsek şeklinde sopa', 'havada dönen', 'instagramda ileri geri video',
    'dönüp dolaşıp gelen',
  ],
};

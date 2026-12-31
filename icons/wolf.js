export const about = {
  name: { en: 'Wolf', tr: 'Kurt' },
  topic: 'Weather and nature',
  sectors: ['books', 'travel'],
  words: { en: ['grey wolf', 'lone wolf', 'predator'], tr: ['boz kurt', 'yalnız kurt', 'yırtıcı'] },
};

/** Dark forehead, slanted eyes and ragged cheeks; the fox has a dark snout and smooth cheeks. */
export function draw(p) {
  const head =
    'M12 7.2C13 7.2 13.9 6.8 14.6 6.1L18.6 1.6C19.8 3.8 20.2 6.2 19.8 8.6L22.4 13L20.2 13.6L20.8 17L17.9 16.8L16.6 18.8C15.8 21 14.4 22.3 12 22.3C9.6 22.3 8.2 21 7.4 18.8L6.1 16.8L3.2 17L3.8 13.6L1.6 13L4.2 8.6C3.8 6.2 4.2 3.8 5.4 1.6L9.4 6.1C10.1 6.8 11 7.2 12 7.2z';
  const fur =
    'M12 7.2C13 7.2 13.9 6.8 14.6 6.1L18.6 1.6C19.8 3.8 20.2 6.2 19.8 8.6L20.4 9.6C18.9 10 17.8 11.3 17 13.1C15 13.1 13.5 14 12.9 17L12 17L11.1 17C10.5 14 9 13.1 7 13.1C6.2 11.3 5.1 10 3.6 9.6L4.2 8.6C3.8 6.2 4.2 3.8 5.4 1.6L9.4 6.1C10.1 6.8 11 7.2 12 7.2z';
  // Small drawings join forehead and nose and keep the cheeks low.
  const plainFur =
    'M12 7.2C13 7.2 13.9 6.8 14.6 6.1L18.6 1.6C19.8 3.8 20.2 6.2 19.8 8.6L22.4 13C19.8 12.8 18 13 16.8 14C15 13.8 13.8 14.8 13.2 16.8L12 18.6L10.8 16.8C10.2 14.8 9 13.8 7.2 14C6 13 4.2 12.8 1.6 13L4.2 8.6C3.8 6.2 4.2 3.8 5.4 1.6L9.4 6.1C10.1 6.8 11 7.2 12 7.2z';
  const eye = 'M13.5 11.8C15.9 12.3 17.5 10.8 17.2 8.8L13.5 11.8z';
  const otherEye = 'M6.8 8.8C6.5 10.8 8.1 12.3 10.5 11.8z';
  const nose =
    'M10.6 16.2H13.4C14.4 16.2 14.6 17.2 14 17.9L12.6 19.2C12.2 19.5 11.8 19.5 11.4 19.2L10 17.9C9.4 17.2 9.6 16.2 10.6 16.2z';
  return {
    body: [head],
    solid: [(p.simple ? plainFur : fur) + eye + otherEye],
    dots: p.simple ? null : [nose],
    selected: { solid: null, dots: [eye, otherEye, nose] },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wolf', 'wolf head', 'wolf face', 'wild animal', 'pack', 'howl', 'predator', 'grey wolf',
    'wildlife', 'forest animal', 'canine', 'lone wolf', 'big bad wolf', 'werewolf',
    'howling at the moon', 'sheep in danger', 'wolf pack', 'fierce eyes', 'alpha', 'awoo',
    'wild dog', 'little red riding hood', 'hunts in packs', 'grey fur predator',
    'three little pigs villain', 'stark family', 'wall street', 'full moon', 'husky lookalike',
  ],
  tr: [
    'kurt', 'kurt başı', 'boz kurt', 'yaban kurdu', 'kurt yüzü', 'vahşi hayvan', 'sürü lideri',
    'dağ kurdu', 'orman hayvanı', 'uluyan', 'yırtıcı', 'köpekgiller', 'yaban hayatı', 'kurt kafası',
    'yalnız kurt', 'kurt adam', 'kırmızı başlıklı kız', 'sürü', 'dişi kurt', 'aç kurt',
    'dolunayda uluyan', 'auuu', 'aya bakıp uluyan', 'ormandaki gri avcı', 'köpeğe benzeyen vahşi',
    'kuzu düşmanı', 'bozkurt', 'asena', 'ergenekon', 'sürüyle avlanan', 'kurtlar',
    'sivas kangalının düşmanı', 'büyükanne kılığında', 'kurtlar vadisi', 'sivri kulaklı gri',
  ],
};

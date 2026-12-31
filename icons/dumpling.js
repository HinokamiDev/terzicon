export const about = {
  name: { en: 'Dumpling', tr: 'Mantı' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['dumplings', 'dim sum', 'bao', 'wonton', 'momo'],
    tr: ['hamur bohçası', 'çin mantısı', 'bao', 'kayseri mantısı'],
  },
};

/** Dough gathered into a pleated knot; wide and low, so that it is no garlic and no money bag. */
export function draw(p) {
  return {
    body: [
      'M12 7.4C16.4 7.4 22 10.6 22 16C22 20 18.6 21 12 21C5.4 21 2 20 2 16C2 10.6 7.6 7.4 12 7.4z',
    ],
    details: [
      p.simple
        ? 'M12 8.4V13.6M8.2 9C7.8 11 7 12.6 5.8 14M15.8 9C16.2 11 17 12.6 18.2 14'
        : 'M12 8.4V13.6M8.4 9C8.2 11.2 7.4 13 6.2 14.6M15.6 9C15.8 11.2 16.6 13 17.8 14.6',
    ],
    solid: [
      'M8.6 3.6C9.2 2.6 10.2 2.8 10.7 3.5C11.2 2.6 12.8 2.6 13.3 3.5C13.8 2.8 14.8 2.6 15.4 3.6C16 4.6 15.2 5.4 14.6 6.2C13 5.8 11 5.8 9.4 6.2C8.8 5.4 8 4.6 8.6 3.6z',
    ],
  };
}
export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'soup dumpling', 'steamed dumpling', 'gyoza', 'potsticker', 'pierogi', 'stuffed dough',
    'filled dough', 'chinese food', 'asian food', 'turkish dumpling', 'manti', 'steamed bun',
    'pleated dough', 'dough pocket', 'dumpling house', 'khinkali', 'tortellini',
    'lunar new year food', 'pinched dough', 'steamed dough', 'filled dough pocket', 'pleated edge',
    'asian restaurant', 'bamboo steamer', 'folded dough with filling', 'crescent shaped dough',
    'dough with meat inside',
  ],
  tr: [
    'mantı', 'mantıcı', 'ev mantısı', 'yoğurtlu mantı', 'el açması mantı', 'içli hamur',
    'dolgulu hamur', 'kıymalı hamur', 'buharda mantı', 'buharda pişmiş hamur', 'bohça mantı',
    'sinop mantısı', 'hıngel', 'hinkal', 'uzak doğu mutfağı', 'çin yemeği', 'hamur işi',
    'büzgülü hamur', 'dim sum', 'kapatılmış hamur', 'içi kıymalı hamur', 'yoğurtlu sarımsaklı',
    'ağzı büzülmüş hamur', 'buharda pişen hamur', 'kenarı kıvrılmış hamur', 'asya mutfağı',
    'uzak doğu lokantası', 'sarımsaklı yoğurt üstüne', 'hamur kapamak', 'çin lokantası',
    'minik bohçalar', 'kaşıkla kırk tane', 'gyoza',
  ],
};

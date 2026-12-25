import { circle } from '#draw';

export const about = {
  name: { en: 'Cap', tr: 'Kep' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['baseball cap', 'snapback', 'trucker hat', 'headwear'],
    tr: ['siperli şapka', 'beyzbol şapkası', 'spor şapka'],
  },
};

/** Rounded crown with a button and a long brim to one side. */
export function draw(p) {
  return {
    body: ['M6.4 17.2C6.4 10.4 9 6.2 14 6.2C19 6.2 22 10.4 22 17.2z'],
    solid: [
      'M6.8 14.4C10.6 14.4 14 15.4 16.4 17.8C16.4 18.8 15.8 19.4 14.8 19.4H3C2 19.4 1.6 18.6 1.8 17.6C2.4 15.6 4.2 14.4 6.8 14.4z',
      circle(14, 5.8, 1.5),
    ],
    details: p.simple ? null : ['M14 6.2C16 9 16.6 13 16.4 18'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cap', 'baseball cap', 'ball cap', 'snapback', 'trucker hat', 'dad hat', 'sports cap',
    'golf cap', 'cap with a brim', 'peaked cap', 'kids cap', 'team cap', 'sun visor hat',
    'streetwear hat', 'hat for running', 'branded caps', 'sun in my eyes', 'bad hair day cover',
    'hat with a bill', 'worn backwards', 'embroidered hat', 'custom printed hats', 'uniform hat',
    'five panel', 'visor', 'flat brim', 'merch hat',
  ],
  tr: [
    'kep', 'siperli şapka', 'beyzbol şapkası', 'spor şapka', 'kep şapka', 'önü siperli',
    'güneşlik şapka', 'koşu şapkası', 'çocuk şapkası', 'taraftar şapkası', 'promosyon şapka',
    'arkası ayarlanır şapka', 'golf şapkası', 'yazlık şapka', 'sokak modası şapka',
    'şapkayı ters takmak', 'güneş gözüme giriyor', 'saçım kötü kapatayım',
    'amerikalıların taktığı şapka', 'önünde siperi olan', 'kasket şapka', 'snepbek', 'siperlik',
    'ters takılan şapka', 'logolu şapka bastır', 'nakışlı şapka', 'personel şapkası',
    'tır şoförü şapkası', 'sporcu başlığı', 'benzinci şapkası', 'arkası cırtlı',
  ],
};

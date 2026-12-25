import { circle } from '#draw';

export const about = {
  name: { en: 'Coconut', tr: 'Hindistan cevizi' },
  topic: 'Food and drink',
  sectors: ['food', 'cosmetics'],
  words: { en: ['coco', 'tropical fruit', 'palm nut'], tr: ['kokonat', 'koko', 'tropik meyve'] },
};

export function draw() {
  return {
    // The three eyes sit close together, and an open half with its flesh lies in front.
    body: [circle(9.4, 9.2, 7.6)],
    dots: [circle(7.8, 5.6, 0.95), circle(5.8, 8.4, 0.95), circle(9.2, 8.4, 0.95)],
    gap: ['M6 14.6C6 11 9.6 8.8 14.8 8.8S23.8 11 23.8 14.6V24H6z'],
    lines: [
      'M8.6 14.4C8.6 12.6 11.2 11.4 14.8 11.4S21 12.6 21 14.4C21 18.4 18.4 21.2 14.8 21.2S8.6 18.4 8.6 14.4z',
    ],
    solid: [
      'M8.6 14.4C9.6 16.6 12 17.6 14.8 17.6S20 16.6 21 14.4C21 18.4 18.4 21.2 14.8 21.2S8.6 18.4 8.6 14.4z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tropical fruit', 'tropical', 'coconut', 'coconuts', 'coconut milk', 'coconut oil',
    'palm fruit', 'tropical nut', 'coconut water', 'shredded coconut', 'beach drink',
    'coconut cream', 'half a coconut', 'crack it open', 'coconut scent', 'hair oil ingredient',
    'coconut flakes', 'vegan milk', 'pina colada', 'hairy brown ball', 'white inside brown outside',
    'tropical island', 'thai curry', 'straw in a coconut', 'copra', 'macaroon', 'coir',
    'island vacation', 'dairy free', 'falls from palm tree',
  ],
  tr: [
    'hindistan cevizi', 'hindistancevizi', 'tropik ceviz', 'kabuklu beyaz içli', 'palmiye meyvesi',
    'hindistan cevizi sütü', 'hindistan cevizi yağı', 'yaz tatili içeceği', 'kurabiyelik rende',
    'maymunun topladığı', 'hindistan cevizi suyu', 'ikiye kırılmış', 'saç yağı',
    'hindistan cevizi kokusu', 'bitkisel süt', 'kabuğu sert meyve', 'kokos', 'cocos', 'pina kolada',
    'rafaello gibi', 'hindistan cevizli kek', 'tropikal ada', 'kıllı kahverengi top',
    'içi beyaz dışı tüylü', 'plajda pipetle içilen', 'tayland mutfağı', 'köri sütü', 'vegan süt',
    'kokonat yağı', 'güneş yağı kokusu', 'kırması zor meyve', 'hindistan cevizi rendesi',
  ],
};

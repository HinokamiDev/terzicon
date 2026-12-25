import { circle } from '#draw';

export const about = {
  name: { en: 'Barrel', tr: 'Fıçı' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['cask', 'keg', 'wooden barrel', 'wine barrel'],
    tr: ['varil', 'şarap fıçısı', 'ahşap fıçı', 'meşe fıçı'],
  },
};

export function draw(p) {
  return {
    body: ['M6.6 2H17.4C21 7.4 21 16.6 17.4 22H6.6C3 16.6 3 7.4 6.6 2z'],
    details: ['M2 7.4H22M2 16.6H22'],
    // The bung hole.
    dots: p.simple ? null : [circle(12, 12, 1.4)],
  };
}

export const options = { maxWeight: 2.1, inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'barrel', 'beer keg', 'oil barrel', 'oak barrel', 'storage barrel', 'cellar', 'barrel aged',
    'vat', 'wine cellar', 'winery', 'distillery', 'whiskey cask', 'rum', 'pickle barrel',
    'wood with metal hoops', 'fermenting', 'aged in oak', 'crude oil price', 'donkey kong',
    'whisky', 'bourbon', 'wine tasting', 'vineyard tour', 'pirate ship cargo', 'wooden staves',
    'hogshead', 'beer on tap', 'wooden drum', 'rain barrel', 'roll out the barrel',
  ],
  tr: [
    'bira fıçısı', 'petrol varili', 'fıçıda bekletilmiş', 'bidon', 'tahta varil', 'yağ varili',
    'mahzen', 'çemberli kap', 'turşu fıçısı', 'şarap mahzeni', 'fıçı gibi', 'varil fiyatı',
    'brent petrol', 'şarap üretimi', 'damıtımevi', 'fıçıda yıllanmış', 'bağ evi', 'fermantasyon',
    'fuçi', 'şırahane', 'meşede dinlenmiş viski', 'kazan gibi tahta kap', 'korsan gemisindeki',
    'içine turşu basılan', 'bağ bozumu', 'bağ turu', 'tadım mahzeni', 'viski',
    'tahta çıtalı yuvarlak',
  ],
};

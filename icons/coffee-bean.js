import { ellipse } from '#draw';

export const about = {
  name: { en: 'Coffee bean', tr: 'Kahve çekirdeği' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['roasted beans', 'whole bean', 'roast', 'espresso blend'],
    tr: ['çekirdek kahve', 'kavrulmuş kahve', 'taze kavrum', 'espresso harmanı'],
  },
};

export function draw() {
  return {
    body: [ellipse(11, 7.4, -45)],
    details: ['M18.6 5.4C17.6 12 6.4 12 5.4 18.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'coffee beans', 'beans', 'single origin', 'house blend', 'light roast', 'medium roast',
    'dark roast', 'roastery', 'specialty coffee', 'unground coffee', 'fresh roasted',
    'grind to order', 'buy beans', 'oval with a line', 'brown seed', 'coffee origin',
    'green beans coffee', 'third wave', 'our roasts',
  ],
  tr: [
    'kahve çekirdeği', 'çiğ çekirdek', 'öğütülmemiş kahve', 'arabica', 'çekirdek halinde',
    'robusta', 'kahve tanesi', 'ortası çizgili oval', 'kahverengi tane', 'yöresel kahve çeşitleri',
    'tek kökenli', 'harmanlar', 'kavurma derecesi', 'açık kavrum', 'orta kavrum', 'koyu kavrum',
    'kavurma atölyesi', 'kahvecimizin çekirdekleri', 'nitelikli kahve', 'üçüncü dalga kahve',
    'öğüteyim mi', 'değirmende çekilecek', 'kahve kokusu', 'kahvenin kaynağı', 'hangi yöreden',
    'paket kahve çekirdek',
  ],
};

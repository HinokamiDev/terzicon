import { evenRadius, movePath, path, rect, HEART } from '#draw';

export const about = {
  name: { en: 'Donation box', tr: 'Bağış kutusu' },
  topic: 'Contact',
  sectors: ['finance', 'health'],
  words: {
    en: ['charity box', 'collection box', 'fundraising', 'money box for charity'],
    tr: ['yardım kutusu', 'bağış kumbarası', 'yardım kampanyası', 'hayır kutusu'],
  },
};

/** A heart falls into the slot. A coin above the box made it look like a person or a padlock. */
export function draw(p) {
  return {
    body: [path(rect(2, 11.4, 20, 10.6), evenRadius(p, 1.8))],
    details: ['M8 16.7H16'],
    solid: [movePath(HEART, 6.36, 0.2, 0.47)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'donation box', 'charity box', 'collection box', 'put money in the box', 'fundraising',
    'drop a donation', 'help people in need', 'charity collection', 'give to charity',
    'box with a heart', 'campaign for charity', 'round up for charity', 'leave a donation',
    'raise money', 'tip box', 'collect donations', 'want to give something back',
    'spare change for a cause', 'slot for coins with heart', 'charity box on the counter',
    'alms box', 'poor box', 'nonprofit', 'become a donor', 'support our cause', 'chip in',
    'disaster relief fund', 'where can i donate cash',
  ],
  tr: [
    'bağış kutusu', 'yardım kutusu', 'bağış kumbarası', 'kutuya para at', 'yardım topla',
    'yardım kampanyası', 'hayır kutusu', 'bağış topluyoruz', 'ihtiyaç sahipleri', 'derneğe bağış',
    'kalpli kutu', 'sadaka kutusu', 'bağış at', 'para toplama kutusu', 'küsuratı bağışla',
    'bağış kampanyası', 'ihtiyacım olmayan parayı vereyim', 'fakire fukaraya yardım',
    'bir hayır yapmak istiyorum', 'üstünde kalp olan para kutusu',
    'kasanın yanındaki yardım kutusu', 'iane', 'fitre zekat', 'destekçimiz olun', 'bağış yap',
    'vakıf', 'camideki para kutusu', 'deprem için yardım', 'üç beş kuruş atmak', 'bağışçı ol',
    'okula yardım toplama',
  ],
};

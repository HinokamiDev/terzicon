import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Boot', tr: 'Bot' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['boots', 'winter shoes', 'hiking boot'],
    tr: ['çizme', 'kışlık ayakkabı', 'postal', 'outdoor ayakkabı'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [14, 2],
          [14, 11.4, 1.4],
          [19.4, 12.8],
          [22, 16],
          [22, 21.6],
          [4, 21.6],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: ['M4 17.6H22', ...(p.simple ? [] : ['M10.4 6.2H14M10.4 9.8H14'])],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hiking boot', 'boots', 'trekking shoe', 'outdoor footwear', 'mountain boot', 'camping',
    'backpacking', 'trail', 'snow boot', 'work boot', 'lace up boot', 'hiking', 'keep my feet dry',
    'shoe that covers the ankle', 'shoes for snow', 'army shoes', 'steel toe', 'safety footwear',
    'ankle boot', 'combat boot', 'waterproof shoes', 'chelsea boot', 'wellies', 'timberland',
  ],
  tr: [
    'yürüyüş botu', 'bot', 'dağcı ayakkabısı', 'trekking botu', 'outdoor ayakkabı', 'kamp',
    'doğa yürüyüşü', 'dağ botu', 'kar botu', 'sağlam ayakkabı', 'bağcıklı bot', 'postal',
    'tırmanış', 'kahverengi bot', 'ayağım ıslanmasın', 'karda kaymayan ayakkabı', 'çamurda giyilen',
    'bileği saran ayakkabı', 'uzun konçlu ayakkabı', 'askerin giydiği ayakkabı', 'fotin', 'potin',
    'iş güvenliği ayakkabısı', 'çelik burunlu', 'kışın ayağa giyilen', 'su geçirmez ayakkabı',
    'bot tamiri', 'kışlık reyonu', 'işçi ayakkabısı',
  ],
};

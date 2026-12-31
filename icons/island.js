import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Island', tr: 'Ada' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['tropical island', 'isle', 'palm island', 'getaway'],
    tr: ['tropik ada', 'palmiyeli ada', 'ıssız ada', 'adacık'],
  },
};

/** A palm on a mound of sand with the sea in front. */
export function draw(p) {
  const c = capInset(p);
  return {
    lines: [
      'M11.6 7.4C12.4 9.6 12.4 12 11.8 15',
      `M${round(2 + c)} 20.8C4 19.9 5.8 19.9 7.4 20.6S10.4 21.4 12 20.7S15 19.9 16.6 20.6S20 21.4 ${round(22 - c)} 20.7`,
    ],
    solid: [
      'M4.4 17.6C5.6 14.8 8.6 13.2 12 13.2S18.4 14.8 19.6 17.6z',
      'M11.8 8C8 7.6 5.2 8.4 2.2 10.6C3 6.6 6.6 4.2 10.4 6C9.2 4.2 7.6 3 5.4 2.4C8.8 1 11.4 1.8 12.2 4.6C13 1.8 15.2 1 18.6 2.2C16.4 2.8 14.8 4.2 13.8 6C17.4 4.2 21 6.6 21.8 10.6C18.8 8.4 15.8 7.6 11.8 8z',
    ],
  };
}
export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'island', 'tropical island', 'desert island', 'palm island', 'isle', 'palm tree',
    'exotic holiday', 'castaway', 'stranded', 'island hopping', 'paradise', 'maldives', 'caribbean',
    'honeymoon', 'tropical vacation', 'private island', 'archipelago', 'getaway',
    'land surrounded by water', 'robinson crusoe', 'survivor show', 'bahamas', 'hawaii',
    'small sand with palm', 'ferry destination', 'bali', 'middle of the ocean', 'beach getaway',
  ],
  tr: [
    'ada', 'tropik ada', 'ıssız ada', 'palmiyeli ada', 'palmiye', 'egzotik tatil', 'adaya gitmek',
    'ada turu', 'maldivler', 'balayı', 'cennet gibi yer', 'özel ada', 'yunan adaları', 'adalar',
    'takımada', 'adada mahsur kalmak', 'adacık', 'ada tatili', 'denizin ortasında toprak',
    'etrafı suyla çevrili', 'kum üstünde palmiye', 'bozcaada', 'büyükada vapuru', 'robinson crusoe',
    'feribotla gidilen', 'survivor yarışması', 'tropik tatil', 'kumsal ve palmiye',
    'denizde küçük kara parçası', 'issız adaya düşmek', 'adada otel', 'hayalimdeki tatil',
  ],
};

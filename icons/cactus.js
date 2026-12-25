import { ground } from '#draw';

export const about = {
  name: { en: 'Cactus', tr: 'Kaktüs' },
  topic: 'Weather and nature',
  sectors: ['home', 'travel'],
  words: {
    en: ['cacti', 'succulent', 'desert plant'],
    tr: ['sukulent', 'çöl bitkisi', 'dikenli bitki'],
  },
};

export function draw(p) {
  return {
    body: ['M8.6 21V5.4A3.4 3.4 0 0 1 15.4 5.4V21z'],
    lines: [
      'M9 15.4H6.4A2.8 2.8 0 0 1 3.6 12.6V9',
      'M15 12.6H17.6A2.8 2.8 0 0 0 20.4 9.8V6.4',
      ground(p, 3.4, 20.6),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cactus', 'cacti', 'succulent', 'desert plant', 'spiny plant', 'thorns', 'dry climate',
    'desert', 'low water', 'prickly', 'cactus in a pot', 'mexico', 'wild west',
    'hard to kill plant', 'do not touch', 'arid', 'drought', 'prickly pear',
    'i forget to water plants', 'plant with needles', 'green thing with arms up',
    'cowboy movie plant', 'saguaro', 'low maintenance plant', 'desk plant', 'got pricked',
    'tequila', 'terrarium', 'prickly personality', 'plant nursery',
  ],
  tr: [
    'kaktüs', 'dikenli bitki', 'çöl bitkisi', 'sukulent', 'dikenler', 'çöl', 'az su isteyen',
    'kurak', 'süs bitkisi', 'sıcak iklim', 'kaktüs saksısı', 'çiçekli kaktüs', 'meksika',
    'vahşi batı', 'kuraklık', 'susuz yaşayan bitki', 'dokununca batan', 'mini kaktüs',
    'atlas çiçeği', 'sulamayı unutuyorum', 'hiç bakım istemeyen çiçek', 'elime diken battı',
    'iğneli bitki', 'kolları havada çöl bitkisi', 'kovboy filmindeki bitki', 'dikenli incir',
    'sabır otu', 'masa üstü bitkisi', 'terraryum', 'teraryum', 'tekila', 'ofis için bitki',
  ],
};

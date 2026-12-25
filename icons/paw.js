import { circle } from '#draw';

export const about = {
  name: { en: 'Paw', tr: 'Pati' },
  label: { en: 'Pets', tr: 'Evcil hayvan' },
  topic: 'Home and electronics',
  sectors: ['cosmetics'],
  words: {
    en: ['pet shop', 'pet', 'dog', 'cat', 'pets'],
    tr: [
      'evcil hayvan',
      'evcil hayvanlarım',
      'köpek',
      'kedi',
      'hayvan sağlığı',
      'veteriner',
      'pet health',
      'vet',
    ],
  },
  aliases: { sfSymbols: ['pawprint'] },
};

export function draw() {
  return {
    body: [
      'M12 11.2C14.8 11.2 16.5 13.6 17.9 15.7C19.4 18 18.2 21.6 15.4 21.6C14.1 21.6 13.2 21 12 21C10.8 21 9.9 21.6 8.6 21.6C5.8 21.6 4.6 18 6.1 15.7C7.5 13.6 9.2 11.2 12 11.2z',
    ],
    solid: [
      circle(4.5, 10.8, 2.3),
      circle(8.7, 5, 2.6),
      circle(15.3, 5, 2.6),
      circle(19.5, 10.8, 2.3),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'paw', 'paw print', 'pet', 'pets', 'dog', 'cat', 'animal', 'pet friendly', 'puppy', 'my pets',
    'pet supplies', 'kitten', 'something for my dog', 'adopt a pet', 'can i bring my dog',
    'furry friend', 'muddy footprints', 'animal lover', 'stray animals', 'vet',
    'four toes and a pad', 'claw', 'cat owner', 'animal shelter', 'paw prints', 'paw tracks',
    'animal tracks', 'pet trail', 'dog paw', 'cat paw', 'paw mark', 'veterinary', 'pawprint',
    'bear track',
  ],
  tr: [
    'pati', 'evcil hayvan', 'pati izi', 'köpek', 'kedi', 'evcil hayvanlarım', 'hayvan', 'pet shop',
    'mama alınacak dostum', 'köpeğim için', 'kedim için', 'ayak izi', 'hayvan dostu',
    'patili dostlar', 'veteriner', 'köpeğe ne alsam', 'kedim yemiyor', 'yavru köpek',
    'sokak hayvanları', 'tüylü dostum', 'hayvanla girilir mi', 'hayvan sahiplen',
    'çamurlu ayak izi', 'minnoş', 'kuyruklu dost', 'tasma mama kum', 'pençe', 'hayvanseverler',
    'tırnaklı ayak', 'hayvan bakımı', 'barınak', 'miyav hav', 'pençe izi', 'hayvan izi',
    'köpek izi', 'kedi izi', 'dört parmaklı iz', 'veteriner izi', 'patiler', 'hayvan takibi',
    'ayı izi', 'pet ürünleri izi', 'iz sürmek', 'evcil dostlar', 'patili dostlarımız',
  ],
};

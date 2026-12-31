import { ellipse, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Bat', tr: 'Yarasa' },
  topic: 'Weather and nature',
  sectors: ['books', 'travel'],
  words: {
    en: ['vampire', 'halloween', 'nocturnal'],
    tr: ['vampir', 'gece hayvanı', 'cadılar bayramı'],
  },
};

/** Dark body with ears between two open wings. */
export function draw() {
  const wing =
    'M13.6 10.7C16.6 10.2 18.4 8.4 19 5.6C21.8 8.2 23 12.2 22.4 17.4C21.2 15.8 19.6 15.8 18.6 17.6C17.4 16 15.6 16.2 13.6 17.4z';
  return {
    body: [wing, mirrorPath(wing)],
    solid: [
      'M12 6.2C12.6 6.2 13.1 6.3 13.6 6.5L15.2 3.8L15.8 8.6C15.8 9.8 15.4 10.8 14.8 11.6C15.4 14.4 14.4 18 12 20.4C9.6 18 8.6 14.4 9.2 11.6C8.6 10.8 8.2 9.8 8.2 8.6L8.8 3.8L10.4 6.5C10.9 6.3 11.4 6.2 12 6.2z' +
        ellipse(-0.8, 0.8, 0, 10.4, 9) +
        ellipse(-0.8, 0.8, 0, 13.6, 9),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bat', 'bats', 'flying mammal', 'halloween bat', 'vampire bat', 'night creature', 'nocturnal',
    'black wings', 'cave animal', 'spooky bat', 'hangs upside down', 'night flyer', 'vampire',
    'dracula', 'haunted house', 'spooky season', 'sees with sound', 'bat wings', 'gothic',
    'echolocation', 'leathery wings', 'mouse with wings', 'sleeps upside down',
    'pointed ears and wings', 'lives in the attic', 'hunts at night', 'blood sucking flyer',
    'halloween decoration', 'comes out at dusk',
  ],
  tr: [
    'yarasa', 'gece uçan hayvan', 'kanatlı memeli', 'vampir kuşu', 'drakula hayvanı',
    'cadılar bayramı yarasası', 'siyah kanatlar', 'mağara hayvanı', 'gececi', 'baş aşağı uyuyan',
    'karanlıkta uçan', 'korku teması', 'yarasalar', 'gece kuşu', 'vampir', 'perili ev',
    'sesle yön bulan', 'yarasa kanadı', 'mağarada yaşayan', 'gotik',
    'kanatlarını açmış siyah hayvan', 'sivri kulaklı uçan hayvan', 'kanatlı fareye benzeyen',
    'mağarada asılı duran', 'ters asılan hayvan', 'gece avlanan memeli', 'deri kanatlı hayvan',
    'tavan arasında uçan', 'akşam sokak lambasında uçan', 'kan emen kanatlı', 'halloween süsü',
    'radar gibi duyan', 'korku filmi hayvanı',
  ],
};

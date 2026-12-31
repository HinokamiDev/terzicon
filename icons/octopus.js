import { ellipse, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Octopus', tr: 'Ahtapot' },
  topic: 'Weather and nature',
  sectors: ['travel', 'food', 'books'],
  words: {
    en: ['kraken', 'cephalopod', 'tentacles', 'squid'],
    tr: ['sekiz kollu', 'kraken', 'kafadanbacaklı', 'kalamar'],
  },
};

/** Big soft head; the arms grow out of one dark skirt and curl outward. */
export function draw(p) {
  if (p.simple) return small();
  const arms = [
    'M7.6 13C7.6 15.8 5.4 16.6 3.8 15.6C2.6 14.8 2.6 12.8 4 12.4',
    'M10 14.4C10.2 18.4 9 20.8 6.6 20.8C5 20.8 4.2 19.8 4.6 18.8',
  ];
  return {
    body: [
      'M12 2C16.8 2 19.4 4.8 19.4 8.2C19.4 10.6 18.2 11.8 17.6 14.4H6.4C5.8 11.8 4.6 10.6 4.6 8.2C4.6 4.8 7.2 2 12 2z',
    ],
    solid: [
      'M6.2 12C9.6 13 14.4 13 17.8 12C18 14.4 16.8 15.6 15 16L14.6 18C13.4 15.8 10.6 15.8 9.4 18L9 16C7.2 15.6 6 14.4 6.2 12z',
    ],
    lines: [...arms, ...arms.map(mirrorPath)],
    dots: [ellipse(1.1, 1.6, 0, 9.6, 8.6), ellipse(1.1, 1.6, 0, 14.4, 8.6)],
  };
}

// Small, two dark eyes in an empty head look like a skull. There the skirt reaches up and holds light
// eyes, and the arms end before the curl closes.
function small() {
  const arms = ['M7.6 14C7 16.2 4.8 17 2.8 15.2', 'M10 14.4C10 18.6 8.4 20.8 4.8 20.4'];
  // The negative radius turns the outline around, which makes a hole of it.
  const eyes = [9.75, 14.25].map((x) => ellipse(1.15, -1.5, 0, x, 12));
  const web = 'C18.6 10.9 17.8 12.8 17.4 14.4L14.6 18C13.4 15.9 10.6 15.9 9.4 18L6.6 14.4';
  return {
    body: [
      'M12 2C16.8 2 19.2 4.8 19.2 8.2C19.2 10.8 18 12.4 17.4 14.4C16 15.4 14 15.6 12 15.6C10 15.6 8 15.4 6.6 14.4C6 12.4 4.8 10.8 4.8 8.2C4.8 4.8 7.2 2 12 2z',
    ],
    solid: [`M5.2 8.6C8.6 9.2 15.4 9.2 18.8 8.6${web}C6.2 12.8 5.4 10.9 5.2 8.6z${eyes.join('')}`],
    lines: [...arms, ...arms.map(mirrorPath)],
    selected: {
      solid: ['M17.4 14.4L14.6 18C13.4 15.9 10.6 15.9 9.4 18L6.6 14.4z'],
      dots: eyes,
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'octopus', 'eight arms', 'tentacles', 'mollusk', 'multitasking', 'kraken', 'squid',
    'suction cups', 'ink cloud', 'calamari', 'grilled octopus', 'cephalopod', 'many arms',
    'doing many things at once', 'sea monster', 'changes color', 'eight legs in the sea',
    'smart sea creature', 'takoyaki', 'eight legs', 'big head many legs', 'suckers on arms',
    'squidward', 'three hearts', 'greek grilled seafood', 'curly arms', 'under the sea creature',
    'hides in rocks', 'does everything at once',
  ],
  tr: [
    'ahtapot', 'sekiz kollu', 'vantuzlu kollar', 'dokunaçlı hayvan', 'mürekkep balığı gibi',
    'çok görevli', 'sekiz bacak', 'yumuşakça', 'ahtapot ızgara', 'ahtapot salatası', 'kalamar',
    'kraken', 'mürekkep püskürten', 'her işe yetişen', 'kolları olan deniz canlısı',
    'renk değiştiren', 'sekiz kolum olsa', 'deniz canavarı', 'ahtapot gibi',
    'çok kollu deniz hayvanı', 'kafası büyük kolları uzun', 'kolları kıvrılan', 'mezeci dükkanı',
    'rakı sofrası mezesi', 'deniz ürünü ızgara', 'karayip korsanları canavarı', 'her yere uzanan',
    'üç kalpli', 'bacakları vantuzlu', 'ahtapotlar', 'squidward', 'kollarıyla saran',
  ],
};

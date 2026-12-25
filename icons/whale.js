import { circle, round } from '#draw';

export const about = {
  name: { en: 'Whale', tr: 'Balina' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: {
    en: ['blue whale', 'ocean', 'marine life', 'whale watching'],
    tr: ['mavi balina', 'okyanus', 'deniz memelisi', 'balina izleme'],
  },
};

/** Heavy head, raised fluke and a spout. */
export function draw(p) {
  const top = round(2 + p.weight / 2);
  return {
    body: [
      'M2 15C2 11.2 4.8 9 8.6 9C13 9 14.4 12.4 16.4 12.2C17.6 12.1 17.8 10.8 17.6 9.4C15.8 8.6 14.8 6.4 15 3.4C16.8 3.4 18 4.2 18.8 5.6C19.6 4.2 20.8 3.4 22.4 3.4C22.6 6.4 21.6 8.6 20.4 9.4C20.9 10.4 21.2 11.6 21.2 13C21.2 18 17.2 21.4 11.4 21.4H8.6C4.6 21.4 2 18.8 2 15z',
    ],
    solid: [
      'M17.6 9.4C15.8 8.6 14.8 6.4 15 3.4C16.8 3.4 18 4.2 18.8 5.6C19.6 4.2 20.8 3.4 22.4 3.4C22.6 6.4 21.6 8.6 20.4 9.4z',
    ],
    dots: [circle(7, 13.8, 1.25)],
    details: p.simple ? null : ['M2 17.6H7.4C9.4 17.6 10.8 16.8 11.6 15.4'],
    lines: [
      `M8 7.4V5.6C8 ${round(top + 1)} 7.2 ${top} 5.9 ${top}C4.7 ${top} 3.9 ${round(top + 0.8)} 3.8 5M8 7.4V5.6C8 ${round(top + 1)} 8.8 ${top} 10.1 ${top}C11.3 ${top} 12.1 ${round(top + 0.8)} 12.2 5`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'whale', 'blue whale', 'ocean', 'sea animal', 'marine mammal', 'spout', 'marine life',
    'biggest animal', 'huge', 'whale watching', 'sea creature', 'deep sea', 'whale song',
    'humpback', 'crypto whale', 'big investor', 'save the whales', 'blows water from its head',
    'tail out of the water', 'killer whale', 'orca', 'sperm whale', 'moby dick', 'beached',
    'swallowed jonah', 'plankton eater', 'protect the oceans', 'high roller',
  ],
  tr: [
    'balina', 'mavi balina', 'dev deniz hayvanı', 'su fışkırtan', 'okyanus', 'deniz memelisi',
    'deniz canlısı', 'en büyük hayvan', 'deniz yaşamı', 'denizin devi', 'kocaman', 'balina izleme',
    'derin deniz', 'balina sesi', 'kambur balina', 'büyük yatırımcı', 'denizdeki en iri canlı',
    'sırtından su çıkaran', 'tepesinden su püskürten', 'kuyruğu sudan çıkan', 'karaya vuran',
    'yunus peygamberi yutan', 'katil balina', 'orka', 'ispermeçet', 'pinokyoyu yutan', 'kaşalot',
    'plankton yiyen', 'bebek balina', 'okyanusları koru',
  ],
};

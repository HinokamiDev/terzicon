import { ellipse, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Mosquito', tr: 'Sivrisinek' },
  topic: 'Weather and nature',
  sectors: ['health', 'home', 'travel'],
  words: {
    en: ['gnat', 'midge', 'bloodsucker', 'insect bite'],
    tr: ['tatarcık', 'üvez', 'böcek ısırığı'],
  },
};

/** Long needle, thin body, two wings and high knees. */
export function draw(p) {
  const soft = evenRadius(p, 0.8);
  const legs = [
    'M4.8 12.8L2.6 20.8',
    line(
      [
        [9, 13],
        [8.8, 16.8],
        [7.4, 21.4],
      ],
      soft,
    ),
    line(
      [
        [11.8, 13],
        [15, 17.4],
        [14.6, 21.4],
      ],
      soft,
    ),
  ];
  // Wings are thin lines, so that they stay open at 16 pixels.
  const wings = (more) => [
    ellipse(4.9 + more, 2.4 + more, -24, 17.1, 5),
    ellipse(3.6 + more, 2.5 + more, -96, 9, 5.7),
  ];
  const flesh = [
    'M3.7 12A1.9 1.9 0 0 1 6.9 10.6C8.4 9.4 10.4 9.2 12.4 9.6C16.4 10.4 20 12.2 21.6 14.6C22.2 16 21 16.8 19.8 16.2C17 14.4 14 13.6 11.4 13.6C9.6 13.6 8 13.4 6.9 13.4A1.9 1.9 0 0 1 3.7 12z',
  ];
  return {
    solid: flesh,
    fineLines: [...legs, ...wings(0)],
    selected: { fineLines: legs, solid: [...flesh, ...wings(0.6)] },
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mosquito', 'mosquito bite', 'repellent', 'malaria', 'dengue', 'insect bite', 'bloodsucker',
    'mosquito net', 'itch', 'buzzing insect', 'bug spray', 'gnat', 'midge', 'buzzing in my ear',
    'itchy bite', 'summer night pest', 'zika', 'bitten all over', 'keeps me awake at night',
    'west nile', 'sucks blood', 'needle nosed insect', 'itchy red bump', 'buzzes at night',
    'window screen', 'camping nuisance', 'flying biter', 'spreads disease', 'thin legs flying bug',
    'stop biting me',
  ],
  tr: [
    'sivrisinek', 'sivrisinek ısırığı', 'sokan böcek', 'sinek kovucu losyon', 'sivrisinek ilacı',
    'sıtma', 'kaşıntı', 'kan emen', 'cibinlik', 'vızıltı', 'yaz böceği', 'böcek ısırığı',
    'hastalık taşıyan', 'ilaçlama sivrisinek', 'tatarcık', 'kulağımda vızlıyor', 'her yerimi yedi',
    'gece uyutmayan böcek', 'sivrisinek kovucu', 'sinek ısırdı', 'kan emen böcek',
    'uzun iğneli böcek', 'bacağımı ısırdı', 'geceleri vızıldayan', 'ince bacaklı uçan böcek',
    'kaşınan ısırık', 'prize takılan ilaç', 'sineklik', 'belediye ilaçlaması', 'yazın ısıran',
    'kaşıntılı kabartı', 'kan içen', 'batı nil virüsü', 'kolumu soktu',
  ],
};

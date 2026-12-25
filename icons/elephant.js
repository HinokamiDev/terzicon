import { circle } from '#draw';

export const about = {
  name: { en: 'Elephant', tr: 'Fil' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby'],
  words: {
    en: ['trunk', 'safari', 'jumbo', 'heavy'],
    tr: ['hortum', 'safari', 'yavru fil', 'ağır'],
  },
};

/** Trunk to the ground, big ear and heavy legs. */
export function draw(p) {
  return {
    body: [
      'M8.6 3.4H14.6C19.2 3.4 22 6.4 22 11V21.4H18V18C18 16.8 17.2 16.2 16 16.2H14.6C13.4 16.2 12.6 16.8 12.6 18V21.4H8.6V14.6H6V18.4C6 20.2 5 21.4 3.6 21.4H2V9.8C2 6 4.6 3.4 8.6 3.4z',
    ],
    // At this width an outlined leg leaves a hair of white, so all but the thinnest lines fill it.
    solid:
      p.weight < 1.4
        ? null
        : [
            'M2 14.6H6V18.4C6 20.2 5 21.4 3.6 21.4H2z',
            'M8.6 16.2H12.6V21.4H8.6z',
            'M18 16.2H22V21.4H18z',
          ],
    dots: [circle(6.4, 9.2, 1.2)],
    details: ['M10 4C9.9 8.4 10 12.2 12.7 12.2C15.6 12.2 16.6 9.2 15.8 6.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'elephant', 'elephants', 'trunk', 'tusks', 'ivory', 'safari animal', 'big ears', 'jumbo',
    'african elephant', 'zoo elephant', 'never forgets', 'giant grey animal', 'baby elephant',
    'elephant memory', 'heavyweight', 'elephant in the room', 'long nosed animal',
    'biggest land animal', 'sprays water with its nose', 'scared of mice', 'dumbo',
    'asian elephant', 'pachyderm', 'nursery animal', 'safari tour', 'stop ivory hunting', 'tusker',
    'i remember everything',
  ],
  tr: [
    'fil', 'filler', 'hortumlu hayvan', 'iri hayvan', 'safari', 'büyük kulaklı', 'fildişi',
    'yavru fil', 'sirk fili', 'afrika fili', 'fil hafızası', 'unutmayan hayvan', 'hortum',
    'gri dev', 'hayvanat bahçesi', 'fil gibi ağır', 'uzun burunlu hayvan', 'burnuyla su fışkırtan',
    'karadaki en büyük hayvan', 'fareden korkan hayvan', 'züccaciye dükkanındaki',
    'dişi için avlanan', 'dambo', 'hint fili', 'filin hortumu', 'çocuk odası hayvanı',
    'kimsenin konuşmadığı sorun', 'hafızam çok iyi', 'safari turu', 'ayağı kocaman',
  ],
};

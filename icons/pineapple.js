import { ellipse } from '#draw';

export const about = {
  name: { en: 'Pineapple', tr: 'Ananas' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['tropical fruit', 'exotic'], tr: ['tropik meyve', 'egzotik'] },
};

export function draw(p) {
  return {
    body: [ellipse(5.8, 6.8, 0, 12, 15.2)],
    details: p.simple
      ? ['M8 12L16 18.6M16 12L8 18.6']
      : ['M8.4 10.4L17 17.4M6.6 13.4L14.6 20.4M15.6 10.4L7 17.4M17.4 13.4L9.4 20.4'],
    solid: [
      'M12 8.6C9.4 8.4 7.4 6.8 6.4 4C8 4 9.2 4.4 10 5C10.2 3.6 11 2.6 12 1.9C13 2.6 13.8 3.6 14 5C14.8 4.4 16 4 17.6 4C16.6 6.8 14.6 8.4 12 8.6z',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pineapple', 'tropical fruit', 'fruit', 'exotic', 'pineapple slice', 'summer', 'juice',
    'produce', 'tropics', 'spongebob house', 'hawaiian pizza', 'belongs on pizza', 'spiky fruit',
    'fruit with a leafy crown', 'aloha', 'luau', 'how to cut a pineapple',
    'prickly skin sweet inside', 'hospitality symbol',
  ],
  tr: [
    'ananas', 'tropik meyve', 'tropikal', 'dikenli meyve', 'manav', 'meyve suyu', 'yaz meyvesi',
    'egzotik', 'ananas dilimi', 'meyve', 'tatil havası', 'hawaii', 'ananaslı', 'sarı meyve',
    'pina colada', 'ananas suyu', 'tepesi yapraklı meyve', 'dışı pul pul', 'sünger bobun evi',
    'hawaii pizza', 'pizzaya ananas konur mu', 'ananası nasıl soyarım', 'ödem atan meyve',
    'kabuğu dikenli', 'taçlı meyve', 'detoks meyvesi', 'ananas konservesi', 'ekşi tatlı egzotik',
    'kokteyl süsü meyve', 'plaj partisi',
  ],
};

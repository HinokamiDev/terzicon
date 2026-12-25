import { capInset, evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Soft drink', tr: 'Soğuk içecek' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['soda', 'cola', 'cup with straw', 'cold drink'],
    tr: ['meşrubat', 'kola', 'gazoz', 'pipetli bardak', 'limonata'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 9.6],
          [19, 9.6],
          [17.4, 22],
          [6.6, 22],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    solid: [path(rect(3.4, 6, 17.2, 3.2), evenRadius(p, 1))],
    lines: [
      line(
        [
          [12, 6.4],
          [13, 2 + p.weight / 2],
          [17.4 - capInset(p), 2 + p.weight / 2],
        ],
        evenRadius(p, 0.6),
      ),
    ],
    details: ['M5.6 14H18.4'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fizzy drink', 'pop', 'soft drinks menu', 'takeaway cup', 'drink with lid', 'straw',
    'iced drink', 'add a drink', 'large drink', 'carbonated', 'refreshment', 'i am thirsty',
    'lemonade', 'fountain drink', 'iced tea', 'non alcoholic', 'cinema drink', 'choose your drink',
    'something cold', 'beverage',
  ],
  tr: [
    'soğuk içecekler', 'asitli içecek', 'gazlı içecek', 'buzlu içecek', 'pipet',
    'plastik bardakta içecek', 'içecek menüsü', 'büyük boy içecek', 'yanında içecek',
    'sinema içeceği', 'serinletici', 'buz gibi bir şey', 'susadım', 'menüye içecek ekle',
    'fıçı kola', 'buzlu çay', 'soda pipetli', 'paket servis bardağı', 'kapaklı bardak',
    'yazlık içecek', 'içecek seç', 'alkolsüz içecek', 'meyveli gazlı', 'hazır içecek',
    'ne içersiniz', 'bardakta kamış',
  ],
};

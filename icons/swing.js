import { capInset, evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Swing', tr: 'Salıncak' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: { en: ['playground', 'park', 'play area'], tr: ['çocuk parkı', 'oyun alanı', 'sallan'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [3 + capInset(p) * 0.4, 22 - capInset(p)],
          [6.6, 2 + p.weight / 2],
          [17.4, 2 + p.weight / 2],
          [21 - capInset(p) * 0.4, 22 - capInset(p)],
        ],
        evenRadius(p, 1),
      ),
      'M9.6 3V14M14.4 3V14',
    ],
    solid: [path(rect(7.6, 13, 8.8, 3.2), evenRadius(p, 1))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'swings', 'swing set', 'seat on two ropes', 'back and forth ride', 'push me higher',
    'garden swing', 'tree swing', 'tyre swing', 'kids playground', 'is there a park',
    'play equipment', 'children can play', 'outdoor play', 'baby swing', 'family friendly garden',
    'schoolyard', 'hanging seat', 'recreation area', 'swinging', 'nursery yard',
  ],
  tr: [
    'ipli oturak', 'parktaki sallanan şey', 'sallanmak istiyorum', 'bahçe salıncağı',
    'çocuk bahçesi', 'ağaca asılan oturak', 'zincirli salıncak', 'lastik salıncak',
    'ileri geri sallanan', 'beni salla', 'oyun parkı nerede', 'çocuklar oynasın', 'site oyun parkı',
    'belediye parkı', 'park aletleri', 'sallanan koltuk bahçe', 'hamak salıncak', 'bebek salıncağı',
    'çocuklu aileye uygun', 'anaokulu bahçesi', 'eğlence alanı', 'iki ip bir tahta',
    'dışarıda oyun', 'mekanda çocuk parkı', 'salıncakta sallanmak', 'oyun grubu',
  ],
};

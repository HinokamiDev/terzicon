import { path } from '#draw';

export const about = {
  name: { en: 'Baby clothes', tr: 'Zıbın' },
  label: { en: 'Baby clothes', tr: 'Bebek giyim' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: {
    en: ['bodysuit', 'onesie', 'romper'],
    tr: ['çıtçıtlı badi', 'body', 'tulum', 'bebek giyim'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7.8, 2.2, 0.4],
          [9.8, 5.4, 0.6],
          [14.2, 5.4, 0.6],
          [16.2, 2.2, 0.4],
          [22, 6.4, 0.4],
          [19.8, 10.4, 0.4],
          [17.4, 9.2, 0.2],
          [17.4, 15.6, 0.6],
          [14.6, 21.8, 0.4],
          [9.4, 21.8, 0.4],
          [6.6, 15.6, 0.6],
          [6.6, 9.2, 0.2],
          [4.2, 10.4, 0.4],
          [2, 6.4, 0.4],
        ],
        p,
      ),
    ],
    details: ['M6.6 17.4H17.4'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bodysuit', 'onesie', 'baby clothes', 'romper', 'baby bodysuit', 'babygrow', 'infant clothing',
    'baby outfit', 'sleepsuit', 'snap suit', 'newborn clothes', 'baby wear',
    'what to dress baby in', 'hospital bag', 'first outfit', 'buttons between legs',
    'vest with poppers', 'one piece for babies', 'tiny clothes', 'all in one', 'layette',
    'coming home outfit', 'baby grow', 'little baby vest',
  ],
  tr: [
    'zıbın', 'badi', 'bebek giysisi', 'çıtçıtlı badi', 'bebek tulumu', 'bebek kıyafeti',
    'bebek giyim', 'body', 'tulum', 'yenidoğan kıyafeti', 'iç giydirme', 'hastane çıkışı',
    'kısa kollu zıbın', 'bebek çamaşırı', 'bebeğe ne giydirsem', 'hastane çantası',
    'doğumda giydirilen', 'bacak arası düğmeli', 'altı çıtçıtlı', 'kundak altı giysi',
    'bebeğin ilk kıyafeti', 'bebek badisi', 'tek parça bebek giysisi', 'elli altı beden',
    'ufacık kıyafet', 'uyku tulumu bebek', 'pamuklu bebek üstü', 'takım bebek',
    'atlet gibi bebek giysisi', 'yenidoğan seti',
  ],
};

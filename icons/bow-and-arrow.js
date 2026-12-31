import { line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Bow and arrow', tr: 'Ok ve yay' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: { en: ['archery', 'archer', 'bow'], tr: ['okçuluk', 'yay', 'okçu'] },
};

/** A drawn bow: the string is pulled back along the arrow. */
export function draw(p) {
  const t = round(22 - tipInset(p));
  const b = round(24 - t);
  return {
    lines: [
      'M3.4 4.2C11 2.6 21.4 13 19.8 20.6',
      `M3.2 20.8L${t} ${b}`,
      line(
        [
          [t - 4.4, b],
          [t, b],
          [t, b + 4.4],
        ],
        noRadius(p),
      ),
    ],
    fineLines: [
      line(
        [
          [3.4, 4.2],
          [6, 18],
          [19.8, 20.6],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'archery', 'archer', 'bow and arrow', 'bow', 'drawn bow', 'shoot an arrow', 'archery club',
    'traditional archery', 'hunting bow', 'ranged weapon', 'medieval weapon', 'longbow', 'take aim',
    'archery range', 'ranger class', 'hunter', 'robin hood', 'cupid weapon', 'pull the string back',
    'hunting with arrows', 'target sport', 'olympic archery', 'curved weapon with string',
    'hunger games',
  ],
  tr: [
    'ok ve yay', 'ok yay', 'okçuluk', 'okçu', 'yay', 'gerilmiş yay', 'ok atmak', 'ok atma',
    'geleneksel okçuluk', 'okçuluk kulübü', 'okçuluk kursu', 'avcı', 'menzilli silah',
    'orta çağ silahı', 'nişan almak', 'okçu sınıfı', 'gerilen ipli silah', 'ok fırlatan',
    'kızılderili silahı', 'robin hood', 'hedefe ok atmak', 'eros oku', 'avcının eski silahı',
    'oku yaya takmak', 'yayı germek', 'kemankeş', 'kavisli yay sivri ok', 'okla vurmak',
    'yaydan çıkan ok',
  ],
};

import { evenRadius, path, textLines } from '#draw';

export const about = {
  name: { en: 'Indent', tr: 'Girinti' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['increase indent', 'tab in', 'paragraph indent'],
    tr: ['paragraf başı', 'içeri al', 'metni içeri kaydır'],
  },
  aliases: { sfSymbols: ['increase.indent'] },
};

export function draw(p) {
  return {
    lines: textLines(p, [
      [4.6, 2.6, 21.4],
      [9.5, 11, 21.4],
      [14.5, 11, 21.4],
      [19.4, 2.6, 21.4],
    ]),
    solid: [
      path(
        [
          [2.6, 8],
          [7.4, 12],
          [2.6, 16],
        ],
        evenRadius(p, 0.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'indent text', 'increase indentation', 'shift line right', 'arrow into lines', 'tab key',
    'nest item', 'make sub bullet', 'first line indent', 'code indentation', 'move in one level',
    'demote list item', 'add leading space', 'indent quote', 'push line inwards', 'indent block',
    'sub item', 'move away from margin', 'tab space',
  ],
  tr: [
    'girinti artır', 'içeriden başlat', 'satırı içeri çek', 'sağa kaydır satırı', 'ok ve çizgiler',
    'sağa bakan okla satırlar', 'tab boşluğu', 'sekme tuşu', 'paragraf girintisi', 'alt madde yap',
    'bir kademe içeri', 'alt başlık gibi içeri', 'boşluk bırakarak başla', 'ilk satır girintisi',
    'kod girintisi', 'maddeyi alta al', 'seviye düşür', 'listede içeri taşı', 'satır başı boşluğu',
    'alıntıyı içeri al', 'hiyerarşi ver', 'içe doğru kaydır', 'girintile', 'satırın önünü aç',
    'kenardan uzaklaştır yazıyı', 'tab ver',
  ],
};

import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Cursor', tr: 'İmleç' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['mouse pointer', 'arrow cursor', 'click', 'select tool'],
    tr: ['fare oku', 'seçim oku', 'tıkla', 'işaretçi'],
  },
  aliases: { sfSymbols: ['cursorarrow', 'pointer.arrow'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 2, 0.6],
          [20.8, 8.8, 0.8],
          [13, 12.8, 0.4],
          [8.8, 20.8, 0.8],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [`M14.4 14.4L${round(21.4 - capInset(p) * 0.7)} ${round(21.4 - capInset(p) * 0.7)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pointer', 'selection arrow', 'select', 'pointing arrow', 'tilted arrowhead', 'arrow on screen',
    'computer pointer', 'hover over', 'click to select', 'selection mode', 'pick object',
    'mouse click', 'default pointer', 'selector', 'point and click', 'where to click',
    'move tool arrow', 'mouse tip', 'choose element',
  ],
  tr: [
    'fare imleci', 'mouse oku', 'mouse', 'ok işareti fare', 'seçme aracı', 'seç', 'ekrandaki ok',
    'eğik ok ucu', 'sol üste bakan ok', 'bilgisayar oku', 'fareyi göster', 'üstüne gel',
    'buraya tıklayın', 'nesne seç', 'işaretle ve seç', 'seçim modu', 'tıklanacak yer',
    'farenin ucu', 'kursör', 'mouse ile tıkla', 'normal fare görünümü', 'seçici',
    'taşımadan sadece seç', 'göstergeç', 'tıklama oku', 'farenin şekli', 'imleci getir',
  ],
};

import { arrow } from '#draw';

export const about = {
  name: { en: 'Arrow left', tr: 'Sol ok' },
  label: { en: 'Back', tr: 'Geri' },
  hint: {
    en: 'Goes back to the previous step or page.',
    tr: 'Önceki adıma ya da sayfaya dönülüyor.',
  },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['back', 'go back'], tr: ['geri', 'geri dön', 'geri ok'] },
  aliases: { sfSymbols: ['arrow.left', 'arrow.backward'] },
};

export function draw(p) {
  return {
    lines: [arrow(p, (q) => [q[0], q[1]])],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'back', 'go back', 'back arrow', 'arrow left long', 'return to previous screen', 'back button',
    'previous screen', 'step back', 'back to list', 'navigate back', 'go backwards', 'return arrow',
    'clicked the wrong thing', 'take me back', 'where i was before', 'how do i get out',
    'last page i was on', 'return to shop', 'back to results', 'previous step', 'wrong page',
    'retreat', 'long arrow to left', 'reverse out',
  ],
  tr: [
    'geri', 'geri dön', 'geri ok', 'önceki ekran', 'geri git', 'bir adım geri', 'sola uzun ok',
    'listeye dön', 'alışverişe dön', 'az önceki yere', 'geldiğim yere dönmek istiyorum',
    'vazgeçip dön', 'geri tuşu', 'kuyruklu sol ok', 'yanlış yere girdim', 'nasıl çıkarım buradan',
    'önceki yere götür', 'bir evvelki sayfa', 'oradan döneyim', 'geldiğim sayfa', 'adımı geri al',
    'mağazaya geri dön', 'ürünlere dön', 'yanlış tıkladım', 'rücu', 'bir adım önceki',
    'dönmek istiyorum', 'sonuçlara dön', 'uzun çizgili sol ok', 'avdet',
  ],
};

import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Paragraph', tr: 'Paragraf işareti' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['pilcrow', 'paragraph mark', 'new paragraph'],
    tr: ['paragraf', 'yeni paragraf', 'paragraf simgesi'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const c = capInset(p);
  const [top, left] = [round(2.4 + half), 12];
  const middle = 13.2;
  const r = round((middle - top) / 2);
  const bowl = `M${left} ${top}H9.4A${r} ${r} 0 0 0 9.4 ${middle}H${left}z`;
  return {
    lines: [
      bowl,
      `M${left} ${top}V${round(21.6 - c)}M17.4 ${top}V${round(21.6 - c)}M${left} ${top}H${round(20.8 - c)}`,
    ],
    selected: { body: [bowl] },
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'paragraph sign', 'backwards p', 'show hidden characters', 'formatting marks', 'body text',
    'paragraph style', 'block of text', 'line break mark', 'end of paragraph', 'show invisibles',
    'nonprinting characters', 'start a new paragraph', 'paragraph settings', 'normal text',
    'reversed p with two lines', 'editor', 'break up the text', 'wall of text',
    'weird symbol in word', 'remove those marks in word', 'symbol after pressing enter', 'passage',
    'text section', 'add a text block', 'backward p', 'alinea', 'hard return', 'p tag',
  ],
  tr: [
    'ters p harfi', 'gizli karakterleri göster', 'biçim işaretleri', 'paragraf sonu', 'düz metin',
    'gövde metni', 'metin bloğu', 'satır sonu işareti', 'görünmeyen karakterler', 'paragraf ayarı',
    'paragraf stili', 'yeni paragrafa geç', 'iki bacaklı ters p', 'normal yazı', 'paragraf ekle',
    'boşlukları göster', 'yazı çok sıkışık böl', 'metni parçalara ayır', 'satır başı yap',
    'enter basınca çıkan işaret', 'worddeki garip işaret', 'worddeki p işareti', 'tersten p',
    'iki çubuklu işaret', 'bent', 'fıkra', 'pasaj', 'metin düzenleme', 'yazıya yeni bölüm',
    'bu işareti nasıl kaldırırım', 'uzun yazı', 'blog metni ekle',
  ],
};

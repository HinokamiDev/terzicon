import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Reply', tr: 'Yanıtla' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['answer', 'respond', 'reply to message'],
    tr: ['cevap ver', 'cevapla', 'yoruma cevap'],
  },
  aliases: { sfSymbols: ['arrowshape.turn.up.left'] },
};

export function draw(p) {
  const x = round(2 + tipInset(p));
  return {
    lines: [
      line(
        [
          [x + 5.8, 4],
          [x, 9.8],
          [x + 5.8, 15.6],
        ],
        noRadius(p),
      ),
      `M${round(x + 0.4)} 9.8H14A7 7 0 0 1 21 16.8V${round(20 - capInset(p))}`,
    ],
  };
}

export const options = { accent: 'lines 0' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'answer back', 'write back', 'respond to', 'response', 'reply to comment', 'reply to email',
    'reply to review', 'quote message', 'quote reply', 'curved arrow left', 'get back to someone',
    'answer a question', 'seller response', 'send a response', 'reply now', 'message them back',
    'awaiting reply', 'answer this', 'get back to you soon', 'leave a reply',
  ],
  tr: [
    'cevap', 'yanıt', 'yanıtlar', 'mesajı yanıtla', 'maile cevap ver', 'yoruma yanıt yaz',
    'soruya cevap ver', 'müşteriye cevap ver', 'cevabını yaz', 'karşılık ver', 'geri yaz',
    'sola kıvrılan ok', 'mesajı alıntıla', 'alıntılayarak cevapla', 'bana dönüş yapın',
    'size dönelim', 'ona ne desem', 'cevap bekliyor', 'satıcının cevabı', 'yorumlara yanıt',
    'mesaja karşılık', 'bir şey yaz ona', 'mektuba cevap', 'hemen yanıtla', 'soruma cevap geldi mi',
    'cevap yazmak istiyorum',
  ],
};

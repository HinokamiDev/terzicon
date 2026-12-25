import { line, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Chat', tr: 'Sohbet' },
  label: { en: 'Chat', tr: 'Satıcıya sor' },
  hint: { en: 'A two-way conversation.', tr: 'Karşılıklı yazışma.' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['conversation', 'ask seller', 'q&a'],
    tr: ['satıcıya sor', 'soru ve cevap', 'sorularım', 'canlı sohbet', 'yazışma'],
  },
  aliases: { sfSymbols: ['bubble.left.and.bubble.right'], lucide: ['messages-square', 'messages'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [2, 8],
          [15.4, 8],
          [15.4, 18.2],
          [8.4, 18.2, 0.3],
          [5, 21.8, 0.3],
          [5, 18.2, 0.3],
          [2, 18.2],
        ],
        maxRadius(p, 2.4),
      ),
    ],
    lines: [
      line(
        [
          [7, 5.4],
          [7, 2 + half],
          [22 - half, 2 + half],
          [22 - half, 13.6],
          [18, 13.6],
        ],
        maxRadius(p, 2.4),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chat', 'live chat', 'speech bubble', 'messaging', 'conversation', 'ask the seller',
    'ask a question', 'messages', 'my questions', 'talk', 'chat window', 'instant message',
    'comments bubble', 'got a question', 'text us', 'message us now', 'comic book bubble',
    'rather type than call', 'any reply', 'dm', 'chatbot', 'chit chat', 'write to the seller',
    'talk bubble', 'have a word', 'interview', 'conversation series',
  ],
  tr: [
    'sohbet', 'canlı sohbet', 'yazışma', 'konuşma balonu', 'mesajlaşma', 'satıcıya sor',
    'soru sor', 'soru ve cevap', 'sorularım', 'yazarak sormak istiyorum', 'mesajlarım',
    'yazışalım', 'baloncuk', 'anlık mesaj', 'sohbet penceresi', 'telefon etmeden sorayım',
    'cevap yazan var mı', 'telefondan yazar gibi', 'bize mesaj yazın', 'çizgi roman balonu',
    'konuşma kutusu', 'muhabbet', 'laflamak', 'şimdi yazın cevaplayalım', 'satıcıyla yazış',
    'merak ettiğim bir şey var', 'çet', 'karşılıklı mesaj', 'cevap geldi mi', 'hemen yazın',
    'söyleşi', 'söyleşiler', 'karşılıklı konuşma',
  ],
};

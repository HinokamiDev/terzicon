import { capInset, line, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Mailbox', tr: 'Posta kutusu' },
  topic: 'Contact',
  sectors: ['logistics'],
  words: {
    en: ['letterbox', 'post box', 'mail', 'letters'],
    tr: ['mektup kutusu', 'posta', 'adrese gelen mektup'],
  },
};

export function draw(p) {
  return {
    body: ['M2 17.2V10.6A4.8 4.8 0 0 1 6.8 5.8H17.2A4.8 4.8 0 0 1 22 10.6V17.2z'],
    details: ['M11.6 17.2V10.4C11.6 8.2 10.8 6.6 9.6 5.4'],
    lines: [
      `M13 17.2V${round(22 - capInset(p))}`,
      line(
        [
          [16.4, 10.4],
          [16.4, 2 + p.weight / 2],
          [20.4 - capInset(p), 2 + p.weight / 2],
        ],
        noRadius(p),
      ),
    ].slice(0, 1),
    dots: [path(rect(14.6, 9.8, 4.4, 2), noRadius(p))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'you have mail', 'post a letter', 'where do letters go', 'box on a post', 'mail slot',
    'send by post', 'mailing address', 'write to us', 'postal service', 'drop box', 'paper bills',
    'mail arrived', 'mailbox', 'letterbox', 'postbox', 'letters', 'mail drop', 'po box', 'postman',
    'incoming mail', 'post office', 'delivery box', 'post box', 'letter box', 'send letter',
    'drop mail', 'snail mail', 'pillar box',
  ],
  tr: [
    'bize yazın', 'adresinize gelsin', 'kutuma bir şey gelmiş', 'zarfların atıldığı kutu',
    'mektup koyulan yer', 'ptt kutusu', 'tebligat geldi', 'fatura eve gelsin', 'kapıdaki kutu',
    'posta gönder', 'posta kodu', 'nereye postalarım', 'direkte duran kutu',
    'broşür bırakılan kutu', 'haber mektubu al', 'posta kutusu', 'mektup kutusu', 'mektup at',
    'postane', 'posta', 'apartman posta kutusu', 'gelen mektuplar', 'bayraklı kutu',
    'mektup bırakma', 'posta adresi', 'teslimat kutusu', 'evrak bırakma', 'postacı',
    'mektubum geldi mi', 'mail', 'post', 'kırmızı posta kutusu', 'mektup atmak', 'mektup gönder',
    'kartpostal at', 'sokak posta kutusu', 'postaneye ver', 'posta ile gönder', 'yazışma adresi',
    'evrak postalamak', 'postal',
  ],
};

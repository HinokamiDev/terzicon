import { line, maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Email', tr: 'E-posta' },
  hint: { en: 'An email address.', tr: 'E-posta adresi.' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['mail', 'newsletter', 'envelope'],
    tr: ['eposta', 'posta', 'bülten', 'e-bülten', 'zarf'],
  },
  aliases: { sfSymbols: ['envelope'], lucide: ['mail'] },
};

export function draw(p, behindSign) {
  const tip = behindSign ? 11.4 : 13.6;
  return {
    body: [path(rect(2, 4, 20, 16), p)],
    details: [
      line(
        [
          [2.6, 6.4],
          [12, tip],
          [21.4, 6.4],
        ],
        maxRadius(p, 1),
      ),
    ],
    cutouts: [
      line(
        [
          [0, 4.4],
          [12, tip],
          [24, 4.4],
        ],
        maxRadius(p, 1),
      ),
    ],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  closed: {
    name: { en: 'Email, closed', tr: 'E-posta, kapalı' },
    words: { en: ['closed envelope'], tr: ['kapalı zarf'] },
    draw,
  },
  open: {
    name: { en: 'Email, open', tr: 'E-posta, açık' },
    words: { en: ['open envelope'], tr: ['açık zarf', 'okunmuş e-posta'] },
    maxWeight: 2.3,
    draw: (p) => ({
      body: [
        path(
          [
            [2, 9.2, 0.6],
            [12, 2.2, 0.7],
            [22, 9.2, 0.6],
            [22, 21.8],
            [2, 21.8],
          ],
          p,
        ),
      ],
      details: [
        line(
          [
            [2.8, 10.4],
            [12, 16.6],
            [21.2, 10.4],
          ],
          maxRadius(p, 1),
        ),
      ],
      cutouts: [
        line(
          [
            [0, 8.6],
            [12, 16.6],
            [24, 8.6],
          ],
          maxRadius(p, 1),
        ),
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'email', 'envelope', 'letter', 'email address', 'newsletter', 'inbox', 'send email', 'e mail',
    'subscribe', 'write to us', 'contact by email', 'drop us an email', 'you have mail',
    'stamp goes on it', 'letter cover', 'get updates', 'correspondence', 'mailbox',
    'electronic mail', 'reach us in writing', 'sign up for news', 'unread mail', 'contact us',
    'envelope at', 'message', 'inbox mail', 'mailto', 'subscribe to the newsletter',
  ],
  tr: [
    'eposta', 'e posta', 'mail', 'zarf', 'posta', 'mektup', 'eposta adresi', 'bülten', 'e bülten',
    'mail at', 'mail adresim', 'bize yazın', 'gelen kutusu', 'posta adresi', 'abone ol',
    'elektronik posta', 'elektronik mektup', 'iletinizi bekliyoruz', 'yazılı ulaşın',
    'kampanyalar postama gelsin', 'post', 'haberdar olayım', 'pul yapıştırılan',
    'mektup kağıdının konduğu', 'bana posta geldi mi', 'e ileti', 'kurumsal posta', 'posta kutum',
    'mailden dönün bana', 'haber mektubu', 'gelen postalar', 'mail gönder', 'at işaretli zarf',
    'eposta adresim', 'gelen mesaj', 'iletişim', 'bülten aboneliği', 'bültene abone ol',
    'haftalık bülten',
  ],
};

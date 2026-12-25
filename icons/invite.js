import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Invite', tr: 'Davet et' },
  hint: { en: 'Someone new is being invited.', tr: 'Yeni biri çağrılıyor.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['invite a friend', 'add user', 'referral'],
    tr: ['arkadaşını davet et', 'kişi ekle', 'referans kodu'],
  },
  aliases: { sfSymbols: ['person.badge.plus', 'person.crop.circle.badge.plus'] },
};

export function draw(p) {
  return {
    body: [
      circle(9, 7, 4.6),
      path(
        [
          [2, 21.6, 0.5],
          [2, 13.8, { radius: 5 }],
          [16, 13.8, { radius: 5 }],
          [16, 21.6, 0.5],
        ],
        p,
      ),
    ],
    lines: [
      p.roundCaps
        ? `M18.6 5.2V11.6M15.4 8.4H${round(22 - p.weight / 2)}`
        : 'M18.6 4.8V11.6M15.2 8.2H22',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'invite', 'invite a friend', 'add user', 'add person', 'referral', 'referral code',
    'invite people', 'add member', 'refer a friend', 'user plus', 'send invitation',
    'invite to team', 'bring a friend', 'get friends to join', 'both get rewards', 'share my code',
    'add someone', 'ask them to join', 'person with plus sign', 'add teammate', 'come join us',
    'add a guest', 'earn by referring', 'recruit',
  ],
  tr: [
    'davet et', 'davet', 'arkadaşını davet et', 'arkadaşını çağır', 'kişi ekle', 'referans kodu',
    'davetiye gönder', 'yeni üye getir', 'arkadaşım da gelsin', 'artılı kişi', 'kullanıcı ekle',
    'önerip kazan', 'ekibe çağır', 'tavsiye et kazan', 'arkadaşım da üye olsun',
    'arkadaş getir kazan', 'beraber kullanalım', 'aileden birini ekle', 'sen de gel',
    'yeni üye çağır', 'link yolla katılsın', 'ekibime birini alayım', 'misafir çağır', 'buyur et',
    'kişinin yanında artı', 'rehberden ekle', 'bize katıl de', 'kodumu paylaş kazan',
    'birini dahil et', 'takıma al',
  ],
};

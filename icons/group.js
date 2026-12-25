import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Group', tr: 'Grup' },
  hint: { en: 'More than one person.', tr: 'Birden çok kişi.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['people', 'group buying', 'team'],
    tr: ['grup alışverişi', 'birlikte al', 'kişiler', 'topluluk', 'ekip'],
  },
  aliases: { sfSymbols: ['person.2', 'person.3'], lucide: ['users', 'users-round'] },
};

export function draw(p) {
  const half = p.weight / 2;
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
      `M15.4 ${round(2.6 + half)}A${round(4.6 - half)} ${round(4.6 - half)} 0 0 1 15.4 ${round(11.4 - half)}`,
      `M18 14.4C20.2 15.2 ${22 - half} 17 ${22 - half} 19.4V${p.roundCaps ? round(22 - half) : 22}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'group', 'people', 'users', 'team', 'community', 'group buy', 'members', 'crowd',
    'buy together', 'contacts', 'multiple users', 'family', 'audience', 'meet the team',
    'all of us', 'folks', 'who is here', 'several heads', 'gang', 'the more the cheaper',
    'shared with friends', 'our customers', 'gathering', 'everyone', 'join the club', 'user group',
    'organization', 'staff', 'our team', 'friends', 'collaborators',
  ],
  tr: [
    'grup', 'grup alışverişi', 'birlikte al', 'kişiler', 'topluluk', 'ekip', 'takım', 'üç kişi',
    'birden çok kişi', 'arkadaş grubu', 'insanlar', 'kullanıcılar', 'üyeler', 'hep beraber', 'aile',
    'hep birlikte alalım', 'ailece kullanalım', 'kalabalık olunca ucuz', 'kaç kişisiniz',
    'kalabalık', 'cemaat', 'ahali', 'takım arkadaşlarım', 'hakkımızda ekibimiz', 'kitle',
    'birkaç adam yan yana', 'komşularla ortak al', 'toplu sipariş', 'kimler var',
    'arkadaşlarla beraber', 'müşteriler', 'organizasyon', 'ortak çalışma', 'personel', 'arkadaşlar',
    'takipçiler',
  ],
};

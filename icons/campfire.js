import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Campfire', tr: 'Kamp ateşi' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['bonfire', 'camp', 'firewood', 'outdoors'],
    tr: ['ateş yak', 'odun ateşi', 'mangal başı', 'piknik'],
  },
};

export function draw(p) {
  return {
    body: [
      'M12.6 2C13 5.6 17.8 7.2 17.8 11.4A5.8 5.8 0 0 1 6.2 11.4C6.2 9 7.4 7.8 8 6.2C9 6.8 9.6 7.6 9.8 8.6C11.4 7 12.6 4.8 12.6 2z',
    ],
    lines: [
      `M${round(3.4 + capInset(p) * 0.8)} ${round(17.6 + capInset(p) * 0.2)}L${round(20.6 - capInset(p) * 0.8)} ${round(21.2 - capInset(p) * 0.6)}M${round(20.6 - capInset(p) * 0.8)} ${round(17.6 + capInset(p) * 0.2)}L${round(3.4 + capInset(p) * 0.8)} ${round(21.2 - capInset(p) * 0.6)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'camp fire', 'fire pit', 'burning logs', 'flames over wood', 'sit around the fire',
    'roast marshmallows', 'camping site', 'summer camp', 'scouts', 'night in the woods',
    'make a fire', 'open fire allowed', 'keep warm outside', 'camping trip', 'logs for sale',
    'wilderness', 'fireside stories', 'crackling fire', 'campground', 'nature stay',
  ],
  tr: [
    'ateş başı', 'yanan odunlar', 'çapraz odun ve alev', 'kamp yeri', 'kamp ateşi yakılır mı',
    'ormanda ısınmak', 'marshmallow kızartmak', 'gece ateş etrafında', 'izcilik',
    'doğada konaklama', 'kampçılık', 'şenlik ateşi', 'ocak ateşi açık havada', 'odun temini',
    'ateş yakma alanı', 'ateş çukuru', 'yaz kampı', 'karavan kampı', 'doğa turu',
    'ateş başında sohbet', 'odun satışı', 'közde pişirmek', 'nevruz ateşi', 'çıra tutuşturmak',
    'açık ateş', 'kamp gecesi',
  ],
};

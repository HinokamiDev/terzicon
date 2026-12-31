import { circle } from '#draw';

export const about = {
  name: { en: 'Ninja', tr: 'Ninja' },
  topic: 'Games and culture',
  sectors: ['books', 'software'],
  words: {
    en: ['shinobi', 'masked fighter', 'stealth'],
    tr: ['gizli savaşçı', 'maskeli savaşçı', 'gölge savaşçı'],
  },
};

const EYES = 'M5.8 10.4L9.6 12.2C9.4 14 6.2 13.8 5.8 10.4zM15.4 10.4C15 13.8 11.8 14 11.6 12.2z';

/** Hood with a slit for the eyes, and the knot of the band at the side. */
export function draw() {
  return {
    body: [circle(10.6, 12.6, 8.8)],
    dots: ['M3.4 8.8V15.4H17.8V8.8z' + EYES],
    lines: ['M18.4 9.4L20.8 6M18.6 10.4L21.2 11.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ninja', 'shinobi', 'ninja face', 'masked fighter', 'masked warrior', 'stealth', 'stealth mode',
    'hidden warrior', 'assassin', 'japanese warrior', 'martial arts', 'sneaky', 'code ninja',
    'eye mask', 'silent fighter', 'only eyes visible', 'black mask', 'throwing star',
    'silent assassin', 'sneaky person', 'headband warrior', 'anonymous user',
  ],
  tr: [
    'ninja', 'ninja yüzü', 'ninja maskesi', 'gizli savaşçı', 'maskeli savaşçı', 'maskeli dövüşçü',
    'gölge savaşçı', 'suikastçı', 'japon savaşçı', 'gizli mod', 'gizlice', 'sessizce gelen',
    'dövüş sanatı', 'kod ninjası', 'sadece gözleri görünen', 'siyah maskeli kişi', 'kara kuşak',
    'gizlice yaklaşan', 'sessiz savaşçı', 'siyah kıyafetli', 'ninja kaplumbağalar', 'kılıçlı japon',
    'görünmez adam', 'yıldız fırlatan', 'yazılım ustası', 'kimse görmeden',
  ],
};

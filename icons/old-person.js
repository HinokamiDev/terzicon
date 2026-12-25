import { capInset, circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Old person', tr: 'Yaşlı' },
  topic: 'Health',
  sectors: ['health', 'travel'],
  words: { en: ['elderly', 'senior', 'grandparent'], tr: ['ihtiyar', 'yaşlı kişi', 'bastonlu'] },
};

/** Bent back and a short stick to lean on, not the long cane held ahead. */
export function draw(p) {
  const c = capInset(p);
  return {
    solid: [circle(13.8, 4.4, 2.4)],
    lines: [
      `M11.6 8.8C8 9 6.6 12 7 15.2L6.2 ${round(22 - c)}`,
      line(
        [
          [7.2, 15],
          [11.3, 17.6],
          [11.6, round(22 - c)],
        ],
        evenRadius(p, 1),
      ),
      line(
        [
          [11.2, 9],
          [12.8, 13],
          [16.6, 13.2],
        ],
        evenRadius(p, 1),
      ),
    ],
    fineLines: [`M15.4 12.2C15.4 10.6 18.6 10.4 18.6 12.8V${round(22 - c * 0.7)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'old person', 'elderly', 'senior', 'senior citizen', 'grandparent', 'grandpa', 'grandma',
    'elderly care', 'nursing home', 'walking stick', 'cane', 'bent back', 'aged', 'over 65',
    'priority seat', 'retirement', 'retired', 'help the elderly', 'home care', 'my knees hurt',
    'old man with a cane', 'grandparents day', 'senior discount', 'pensioner', 'caregiver needed',
    'golden years', 'geriatric', 'walks slowly', 'retirement home', 'old folks', 'assisted living',
  ],
  tr: [
    'yaşlı', 'yaşlı kişi', 'ihtiyar', 'bastonlu', 'dede', 'nine', 'büyükanne', 'büyükbaba',
    'yaşlı bakımı', 'huzurevi', '65 yaş üstü', 'emekli', 'emeklilik', 'öncelikli koltuk',
    'beli bükülmüş', 'baston', 'yaşlılara yer ver', 'evde bakım', 'bakıcı arıyorum',
    'kıdemli yolcu', 'ninem', 'babaanne', 'anneanne', 'dedem hastalandı', 'pir', 'piri fani',
    'aksakal', 'kocamış', 'dizlerim ağrıyor', 'yaşlı indirimi', 'emekli maaşı', 'elinde değnek',
    'torunlu', 'geriatri', 'yaş almış', 'bastonla yürüyen',
  ],
};

import { round } from '#draw';

export const about = {
  name: { en: 'Ear', tr: 'Kulak' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['hearing', 'ent', 'listen'],
    tr: ['işitme', 'kulak burun boğaz', 'duyma', 'dinle'],
  },
  aliases: { sfSymbols: ['ear'] },
};

export function draw() {
  return {
    lines: [
      `M5.6 ${round(9.4)}A6.4 6.4 0 0 1 18.4 9.4C18.4 13.2 14.8 14 14.4 17C14 19.6 12.4 21 10.4 21C8.2 21 6.8 19.6 6.8 17.6`,
      'M9.2 9.8A2.8 2.8 0 0 1 14.8 9.6C14.8 11.6 12 12 11.6 14.4',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ear', 'hearing', 'listen', 'hear', 'hearing impaired', 'deaf', 'auditory', 'hearing aid',
    'body part', 'listening', 'hearing loss', 'audiology', 'sense of hearing', 'ringing in my ears',
    'tinnitus', 'blocked ear', 'earache', 'speak up', 'all ears', 'we are listening',
    'hearing test', 'eardrum', 'where earrings go', 'hard of hearing', 'ear piercing',
  ],
  tr: [
    'kulak', 'duymak', 'dinlemek', 'işitme', 'işitme engeli', 'kulak memesi', 'duyamıyorum',
    'kulak burun boğaz', 'sesli anlatım', 'dinle', 'işitme cihazı', 'organ', 'duyu',
    'kulağım ağrıyor', 'işitsel erişilebilirlik', 'kulağım çınlıyor', 'kulağım tıkandı',
    'kbb doktoru', 'ağır işitiyorum', 'bağır duymuyorum', 'sese kulak ver', 'küpe takılan yer',
    'kulak kepçesi', 'kulak kiri', 'işitme testi', 'sağır', 'dedikoduya kulak misafiri', 'odyoloji',
    'kulak zarı', 'sizi dinliyoruz', 'kulak estetiği',
  ],
};

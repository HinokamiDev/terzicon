import { round } from '#draw';

export const about = {
  name: { en: 'Light bulb', tr: 'Ampul' },
  topic: 'Home and electronics',
  sectors: ['core'],
  words: {
    en: ['idea', 'tip', 'hint', 'suggestion', 'light', 'lightbulb'],
    tr: ['fikir', 'ipucu', 'öneri', 'ışık', 'aydınlatma', 'püf noktası'],
  },
  aliases: { sfSymbols: ['lightbulb'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      'M12 2A7.4 7.4 0 0 1 16.4 15.35C15.6 16 15.2 16.6 15.2 17.6H8.8C8.8 16.6 8.4 16 7.6 15.35A7.4 7.4 0 0 1 12 2z',
    ],
    lines: [`M9.2 ${round(22 - half)}H14.8`],
    details: p.simple ? null : ['M12 17.6V11.4M9.6 9.4L12 11.6L14.4 9.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'did you know', 'pro tip', 'good to know', 'any ideas', 'share your idea', 'invention',
    'innovation', 'brainstorm', 'aha moment', 'led bulb', 'energy saving', 'light went out',
    'light bulb', 'bulb', 'idea', 'lightbulb', 'tip', 'hint', 'suggestion', 'insight',
    'inspiration', 'electricity', 'i have an idea', 'bright idea',
  ],
  tr: [
    'aklıma bir şey geldi', 'nasıl yapılır küçük sır', 'biliyor muydunuz',
    'işinize yarayacak bilgi', 'önerin var mı', 'önerinizi yazın', 'buluş', 'icat', 'parlak fikir',
    'evin ışığı yanmıyor', 'elektrikçi', 'duy', 'tasarruflu lamba', 'elektrik faturası', 'ampul',
    'fikir', 'bir fikrim var', 'ışık', 'öneri', 'ipucu', 'lamba ampulü', 'elektrik', 'aklıma geldi',
    'yaratıcı fikir', 'püf noktası', 'aydınlatma ampulü', 'fikir ver', 'yeni fikir',
  ],
};

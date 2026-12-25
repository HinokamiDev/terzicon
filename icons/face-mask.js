export const about = {
  name: { en: 'Face mask', tr: 'Maske' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['surgical mask', 'hygiene', 'cover your face'],
    tr: ['cerrahi maske', 'ağız maskesi', 'hijyen', 'korunma'],
  },
  aliases: { sfSymbols: ['facemask'] },
};

export function draw(p) {
  return {
    body: [
      'M4.8 8.6C8 8.2 9.8 6 12 6S16 8.2 19.2 8.6V13.4C19.2 17.4 15.6 20 12 20S4.8 17.4 4.8 13.4z',
    ],
    lines: ['M5 9.8C2.2 9.2 2.2 15 5.4 14.8M19 9.8C21.8 9.2 21.8 15 18.6 14.8'],
    details: p.simple ? ['M8.6 13H15.4'] : ['M8.4 11.4H15.6', 'M8.4 15H15.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mask', 'medical mask', 'protective mask', 'wear a mask', 'mask required', 'covid', 'pandemic',
    'virus', 'flu', 'contagious', 'infection control', 'dust mask', 'respirator', 'ear loops',
    'cover nose and mouth', 'i have a cold', 'health and safety', 'doctor mask', 'stop the spread',
    'ppe',
  ],
  tr: [
    'yüz maskesi', 'tıbbi maske', 'koruyucu maske', 'doktor maskesi', 'ağzını burnunu kapat',
    'maske tak', 'maskeni tak', 'maske takmak zorunlu', 'kulaktan lastikli', 'salgın', 'pandemi',
    'virüs', 'bulaşıcı hastalık', 'grip', 'grip oldum', 'öksürük', 'toz maskesi',
    'solunum koruması', 'hastaya bulaştırmak istemiyorum', 'hijyen kuralları', 'ameliyat maskesi',
    'ağzı kapatan bez', 'sağlık önlemi', 'maskeli yüz', 'hava kirliliği', 'bez maske',
  ],
};

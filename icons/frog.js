import { circle } from '#draw';

export const about = {
  name: { en: 'Frog', tr: 'Kurbağa' },
  topic: 'Weather and nature',
  sectors: ['baby', 'books'],
  words: {
    en: ['toad', 'amphibian', 'tadpole'],
    tr: ['kara kurbağası', 'amfibi', 'iribaş'],
  },
};

/** Eyes on top of the head, mouth from side to side. */
export function draw() {
  return {
    body: [
      'M12 6.6C12.6 6.6 13.1 6.6 13.6 6.7C14 4.4 15.6 2.8 17.6 2.8C20.1 2.8 21.8 4.7 21.8 7.1C21.8 7.9 21.6 8.7 21.2 9.4C21.7 10.5 22 11.8 22 13.2C22 18 17.6 21.2 12 21.2C6.4 21.2 2 18 2 13.2C2 11.8 2.3 10.5 2.8 9.4C2.4 8.7 2.2 7.9 2.2 7.1C2.2 4.7 3.9 2.8 6.4 2.8C8.4 2.8 10 4.4 10.4 6.7C10.9 6.6 11.4 6.6 12 6.6z',
    ],
    dots: [circle(6.7, 7.8, 1.35), circle(17.3, 7.8, 1.35)],
    details: ['M6.6 13.4C8.8 16.6 15.2 16.6 17.4 13.4'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'frog', 'toad', 'ribbit', 'amphibian', 'frog face', 'croak', 'pond animal', 'hop', 'tadpole',
    'frog prince', 'leap', 'tree frog', 'kiss a frog', 'lily pad', 'bulging eyes', 'wide mouth',
    'frog in my throat', 'eats flies', 'bullfrog', 'green jumper', 'long sticky tongue',
    'croaks at night', 'turns into a prince', 'swamp sound', 'eyes on top', 'water and land animal',
    'slimy green animal', 'jumping amphibian',
  ],
  tr: [
    'kurbağa', 'kurbağa yüzü', 'vırak', 'vırak vırak', 'zıplayan yeşil hayvan', 'iribaş',
    'göl hayvanı', 'kurbağa prens', 'patlak gözlü', 'zıp zıp', 'amfibi', 'yeşil surat',
    'kara kurbağası', 'kurbağalama', 'nilüfer üstünde oturan', 'sinek yiyen', 'derede öten',
    'kurbağa öpmek', 'yeşil zıplayan', 'gözü tepede hayvan', 'dere kenarında yaşayan',
    'prense dönüşen', 'uzun dilli', 'yağmurdan sonra çıkan', 'göletteki yeşil',
    'bataklıkta vıraklayan', 'kurbağalar', 'ağzı kocaman yeşil', 'suda ve karada yaşayan',
    'nemli derili', 'yaprak üstünde oturan',
  ],
};

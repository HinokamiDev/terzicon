import { circle, dot, path, rect } from '#draw';

export const about = {
  name: { en: 'Washing machine', tr: 'Beyaz eşya' },
  label: { en: 'Appliances', tr: 'Beyaz eşya' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: { en: ['home appliances', 'appliances'], tr: ['çamaşır makinesi', 'ankastre'] },
  aliases: { sfSymbols: ['washer'] },
};

export function draw(p) {
  return {
    body: [path(rect(3.6, 2, 16.8, 20), p)],
    details: p.simple ? [circle(12, 14, 3.6)] : ['M3.6 7.6H20.4', circle(12, 14.6, 3.7)],
    cutouts: p.simple ? [circle(12, 14, 3.6)] : ['M2 7.6H22', circle(12, 14.6, 3.7)],
    ...(p.simple
      ? {}
      : {
          dots: [dot(p, 16.9, 4.9)],
        }),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'washing machine', 'washer', 'laundry', 'appliances', 'home appliances', 'white goods', 'dryer',
    'wash clothes', 'laundry machine', 'tumble dryer', 'front loader', 'household appliances',
    'clothes are dirty', 'laundromat', 'spin cycle', 'round glass door machine', 'fridge and oven',
    'big kitchen machines', 'wash day', 'dry cleaning', 'stain on my shirt', 'machine with drum',
    'detergent goes in', 'clothes washer',
  ],
  tr: [
    'beyaz eşya', 'çamaşır makinesi', 'çamaşır', 'çamaşır yıkama', 'kurutma makinesi', 'ankastre',
    'ev aletleri', 'yuvarlak kapaklı makine', 'çamaşırları yıka', 'makine modelleri',
    'kirli çamaşır', 'yıkama programı', 'büyük ev aletleri', 'beyaz eşya reyonu',
    'çamaşırlar birikti', 'gömleğim lekelendi', 'kaç devir', 'buzdolabı fırın bulaşık',
    'yuvarlak camlı makine', 'tamburlu', 'deterjan konulan', 'mutfak ve banyo cihazları',
    'kuru temizleme', 'evlenince alınan eşyalar', 'çeyiz', 'büyük ev cihazları',
    'su almıyor sıkma yapmıyor', 'merdaneli', 'yeni eve makine', 'çamaşırhane',
  ],
};

import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Child seat', tr: 'Çocuk koltuğu' },
  topic: 'Vehicles',
  sectors: ['baby', 'automotive'],
  words: {
    en: ['baby car seat', 'child car seat', 'infant seat', 'isofix'],
    tr: ['oto koltuğu', 'bebek oto koltuğu', 'ana kucağı'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 2, { radius: 4.4 }],
          [19, 2, { radius: 4.4 }],
          [20.6, 13],
          [22, 14.6],
          [20.4, 22],
          [3.6, 22],
          [2, 14.6],
          [3.4, 13],
        ],
        evenRadius(p, 2),
      ),
    ],
    dots: [circle(12, 7.8, 2.3)],
    details: ['M8.2 11.6L12 16L15.8 11.6', 'M12 16V19.2'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kids car seat', 'toddler seat', 'booster seat', 'child safety seat', 'car seat for baby',
    'newborn carrier for car', 'rear facing seat', 'travelling with a baby', 'travelling with kids',
    'child restraint', 'where the baby sits in the car', 'add a child seat', 'rent a baby seat',
    'isofix anchor', 'install car seat', 'little passenger seat', 'baby on board',
    'child safety in the car', 'seat for little one',
  ],
  tr: [
    'bebek koltuğu', 'çocuk oto koltuğu', 'araba bebek koltuğu', 'çocuk güvenlik koltuğu',
    'yükseltici koltuk', 'arabada çocuk oturağı', 'bebeği arabada nereye koyarım',
    'çocukla yolculuk', 'küçük yolcu koltuğu', 'arka koltuğa bağlanan çocuk yeri',
    'içinde bebek oturan koltuk', 'yenidoğan taşıma koltuğu', 'portbebe araca',
    'çocuk koltuğu bağlantısı', 'çocuk koltuğu takma', 'yaşa göre oto koltuğu',
    'bebekle arabaya binmek', 'çocuk güvenliği araçta', 'ters montaj koltuk',
    'kiralık bebek koltuğu', 'bebek koltuğu istiyorum', 'çocuk koltuğu ekle',
    'kemerli çocuk koltuğu', 'arabada bebek', 'çocuk koltuğu yasal zorunluluk',
  ],
};

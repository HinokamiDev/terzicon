export const about = {
  name: { en: 'Sustainability', tr: 'Sürdürülebilirlik' },
  label: { en: 'Eco-friendly', tr: 'Çevre dostu' },
  topic: 'Fuel and energy',
  sectors: ['core'],
  words: {
    en: ['recycle', 'leaf', 'eco', 'eco-friendly'],
    tr: ['çevre', 'geri dönüşüm', 'yaprak'],
  },
  aliases: { sfSymbols: ['leaf'] },
};

export function draw(p) {
  return {
    body: [
      `M${!p.sharp ? '19.6 3C20.3 3 20.8 3.5 20.8 4.2C21.2 13 17.6 18.8 11.4 18.8' : '20.9 3C21.6 13 17.6 18.8 11.4 18.8'}C7.4 18.8 4.6 16 4.6 12.2C4.6 6.2 10.4 3 ${!p.sharp ? '19.6 3z' : '20.9 3z'}`,
    ],
    details: ['M15.4 8.4L6.6 17.2'],
    cutouts: ['M15.4 8.4L4.6 19.2'],
    lines: [p.roundCaps ? `M${3 + p.weight * 0.2} ${21 - p.weight * 0.2}L6.8 17` : 'M3 21L6.8 17'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sustainability', 'leaf', 'eco', 'green', 'environment', 'recycling', 'eco friendly', 'nature',
    'plant', 'organic', 'sustainable', 'go green', 'carbon footprint', 'good for the planet',
    'zero waste', 'made from recycled materials', 'falls from a tree', 'climate friendly',
    'plant based', 'vegan option', 'natural ingredients', 'our environmental policy', 'garden',
    'low carbon', 'earth friendly',
  ],
  tr: [
    'sürdürülebilirlik', 'yaprak', 'çevre', 'doğa dostu', 'geri dönüşüm', 'ekolojik', 'yeşil',
    'çevreci', 'organik', 'bitki', 'çevreye duyarlı', 'doğayı koru', 'karbon ayak izi',
    'sürdürülebilir üretim', 'yeşil yaprak', 'dünyayı temiz bırakalım', 'gelecek nesiller için',
    'doğal', 'çevre politikamız', 'ağaç dalından kopan', 'sıfır atık', 'vegan', 'bitkisel',
    'iklim dostu', 'karbon ayak izimiz', 'doğaya zarar vermeyen', 'geri dönüştürülmüş malzeme',
    'orman', 'bahçe', 'filiz', 'ekoloji',
  ],
};

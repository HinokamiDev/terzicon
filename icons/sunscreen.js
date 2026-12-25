import { circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Sunscreen', tr: 'Güneş kremi' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'travel'],
  words: {
    en: ['sun cream', 'spf', 'sun protection', 'sunblock'],
    tr: ['güneş koruyucu', 'bronzlaşma', 'güneş yağı'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4, 6.8, 16, 15.2), evenRadius(p, 2.8))],
    solid: [path(rect(7.6, 2, 8.8, 3.8), evenRadius(p, 0.9))],
    dots: [circle(12, 14.4, 2)],
    details: (p.simple ? [0, 90, 180, 270] : [0, 45, 90, 135, 180, 225, 270, 315]).map((a) => {
      const t = (a * Math.PI) / 180;
      const c = Math.cos(t);
      const q = Math.sin(t);
      return `M${round(12 + 3.7 * c)} ${round(14.4 + 3.7 * q)}L${round(12 + 4.3 * c)} ${round(14.4 + 4.3 * q)}`;
    }),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sunscreen', 'suntan lotion', 'sun lotion', 'sunburn prevention', 'uv protection', 'spf fifty',
    'i keep getting burnt', 'tube with a sun', 'stop my skin burning', 'beach lotion',
    'tanning oil', 'after sun', 'sun care', 'water resistant sunblock', 'cream for the beach',
    'shop sun care', 'face sunscreen', 'kids sun cream', 'what to wear in sun', 'protect from rays',
    'summer skin protection',
  ],
  tr: [
    'güneş kremi', 'güneşten koruyan krem', 'koruyucu faktör', 'faktör elli',
    'güneşte yanmamak için', 'cildim yanmasın', 'güneş losyonu', 'güneş sütü',
    'plajda sürülen krem', 'tüplü krem güneşli', 'güneş çizili tüp', 'yanık önleyici',
    'uv koruması', 'güneşe karşı koruma', 'omuzlarım kızardı', 'çocuklar için koruyucu',
    'sürüp denize girmek', 'yaz bakım ürünleri', 'leke yapmasın güneş', 'güneş ürünleri',
    'ne sürsem yanmam', 'bronzlaştırıcı', 'güneş sonrası losyon', 'suya dayanıklı koruyucu',
    'güneş kremi al', 'yüze güneş koruması', 'güneşlenirken sürülen şey',
  ],
};

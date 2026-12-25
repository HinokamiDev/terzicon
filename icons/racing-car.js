import { ellipse, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Racing car', tr: 'Yarış arabası' },
  topic: 'Vehicles',
  sectors: ['automotive', 'books'],
  words: {
    en: ['race car', 'motorsport', 'single seater', 'go kart'],
    tr: ['yarış aracı', 'motor sporları', 'formula arabası', 'gokart'],
  },
};

export function draw(p) {
  const tire = (x, y, w, h) => path(rect(x, y, w, h), evenRadius(p, 1.2));
  return {
    // Seen from above: wings at both ends and wheels that stand free of the body.
    body: [
      path(
        [
          [10.4, 4, 0],
          [13.6, 4, 0],
          [14.8, 9, 0.5],
          [16.4, 12.4],
          [15.4, 20, 0],
          [8.6, 20, 0],
          [7.6, 12.4],
          [9.2, 9, 0.5],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    dots: p.weight > 2 && p.simple ? [] : [ellipse(1.1, 1.8, 0, 12, 13.6)],
    solid: [
      path(rect(6, 2, 12, 2.4), evenRadius(p, 0.9)),
      path(rect(5.6, 19.6, 12.8, 2.4), evenRadius(p, 0.9)),
      ...[tire(3.2, 6.4, 3.4, 4.8), tire(17.4, 6.4, 3.4, 4.8)],
      ...[tire(2, 13.2, 3.8, 5), tire(18.2, 13.2, 3.8, 5)],
    ],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'racing car', 'racing', 'speed', 'grand prix', 'rally', 'fast car', 'race track',
    'open wheel car', 'car with wings', 'race driver', 'pit stop', 'qualifying lap', 'racing game',
    'track day', 'race weekend', 'car from above', 'pole position', 'i need speed', 'f1',
    'formula one', 'car low to the ground', 'wheels sticking out', 'indycar', 'book a track day',
    'toy race car', 'fastest lap', 'rear wing', 'helmet and fireproof suit', 'motor racing',
  ],
  tr: [
    'yarış arabası', 'yarış pisti', 'hızlı araba', 'ralli', 'spoylerli araç', 'yarışçı', 'karting',
    'açık tekerli araç', 'otomobil yarışı', 'pist günü', 'pit stop', 'sıralama turu',
    'yarış pilotu', 'yarış oyunu', 'yarış hafta sonu', 'tek kişilik araba',
    'üstten görünen yarış arabası', 'çok hızlı gitmek istiyorum', 'piste çıkmak',
    'kanatlı yere yapışık araba', 'tekerleri dışarıda araba', 'kaskla binilen araba', 'formula bir',
    'formıla', 'istanbul park', 'karting pisti', 'çocukların yarış oyuncağı', 'pilotluk deneyimi',
    'direksiyon başında yarış', 'son sürat', 'tur zamanı',
  ],
};

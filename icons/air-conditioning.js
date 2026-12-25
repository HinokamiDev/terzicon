import { path, rect } from '#draw';

export const about = {
  name: { en: 'Air conditioning', tr: 'Klima' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: { en: ['air conditioner', 'climate'], tr: ['iklimlendirme'] },
  aliases: { sfSymbols: ['air.conditioner.horizontal'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 4, 20, 9.4), p)],
    details: ['M6 10H18'],
    lines: [
      !p.sharp
        ? 'M7 16.4C7 18 5.6 18 5.6 19.8M12 16.4V20M17 16.4C17 18 18.4 18 18.4 19.8'
        : 'M7 16.4L5.6 20M12 16.4V20M17 16.4L18.4 20',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'air conditioning', 'air conditioner', 'ac', 'aircon', 'cooling', 'climate control', 'cool air',
    'hvac', 'split unit', 'ventilation', 'its too hot', 'air con', 'cool my room', 'blows cold air',
    'hot summer room', 'wall unit', 'fan', 'needs gas refill', 'chill the air',
    'heating and cooling', 'keep the house cool', 'car blows warm air', 'breeze',
  ],
  tr: [
    'klima', 'iklimlendirme', 'soğutucu', 'klima servisi', 'serinletme', 'soğutma',
    'sıcaktan bunaldım', 'havalandırma', 'duvar kliması', 'ısıtma soğutma', 'serin hava',
    'klima montajı', 'klima modelleri', 'soğuk hava üfleyen', 'evde duramıyorum sıcaktan',
    'yazın açılan', 'duvarda asılı üfleyen', 'gaz dolumu', 'btu', 'filtre temizliği',
    'kumandasıyla derece düşürülen', 'vantilatör', 'arabada soğuk üflemiyor', 'havayı serinlet',
    'kışın ısıtan yazın soğutan', 'esinti', 'split', 'iç ünite dış ünite', 'havalandırma sistemi',
    'ferahlık',
  ],
};

import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Battery charging', tr: 'Şarj oluyor' },
  topic: 'Fuel and energy',
  sectors: ['electronics', 'automotive'],
  words: {
    en: ['charging', 'plugged in', 'battery with bolt', 'recharging'],
    tr: ['şarj', 'şarjda', 'şimşekli pil', 'pil doluyor'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 6, 17.4, 12), p)],
    solid: [
      path(
        [
          [20.6, 9.6, 0],
          [22, 9.6],
          [22, 14.4],
          [20.6, 14.4, 0],
        ],
        maxRadius(p, 0.9),
      ),
    ],
    dots: ['M12 8.7L6 12.7H10L9.4 15.3L15.4 11.3H11.4z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'battery charging', 'charge', 'fast charge', 'charging status', 'recharge', 'charger connected',
    'battery filling up', 'charging now', 'is it charging', 'bolt in battery', 'charge my phone',
    'wireless charging', 'time to full', 'topping up', 'plugged my phone in', 'is it filling up',
    'lightning in a rectangle', 'juice up', 'juicing', 'power bank connected',
    'how many percent now', 'dont unplug it', 'notify when full', 'taking power', 'on the charger',
    'trickle charge',
  ],
  tr: [
    'şarj oluyor', 'batarya şarjı', 'şarja tak', 'telefonu şarj et', 'doluyor', 'güç bağlı',
    'fişe takılı', 'enerji dolumu', 'şarj durumu', 'şarj oluyor mu', 'şarj aleti takılı',
    'kablosuz şarj', 'içinde şimşek olan pil', 'dolmasına ne kadar var', 'araç şarjda',
    'telefonum kapanmak üzere tak', 'prize taktım doluyor mu', 'içinde yıldırım olan dikdörtgen',
    'telefon doluyor', 'çarc', 'çarj', 'çarj oluyor', 'yüzde kaç doldu', 'hızlı dolum',
    'powerbank ile doldur', 'tam dolunca haber ver', 'şarjdan çekme', 'akü doluyor',
    'elektrik alıyor', 'kablo takılı',
  ],
};

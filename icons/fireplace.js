import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Fireplace', tr: 'Şömine' },
  topic: 'Home and electronics',
  sectors: ['home', 'travel'],
  words: {
    en: ['hearth', 'open fire', 'wood burning fireplace', 'mantelpiece'],
    tr: ['ocak başı', 'odun şöminesi', 'duvar şöminesi'],
  },
};

export function draw(p) {
  const inset = capInset(p);
  const y = round(3 + (p.weight * (p.contrast || 1)) / 2);
  return {
    // Mantel shelf on a surround that stands open to the floor, with the fire between its feet.
    body: ['M2.7 21V3H21.3V21H15.5V12.3A3.5 3.5 0 0 0 8.5 12.3V21z'],
    lines: [`M${round(1.7 + inset)} ${y}H${round(22.3 - inset)}`],
    solid: [
      'M12.4 11.6C12.7 13.8 14.2 15 14.2 17.6V18.8A2.2 2.2 0 0 1 9.8 18.8C9.8 17 10.1 16.2 10.7 15.4C10.9 15.9 11.2 16.2 11.7 16.2C11.5 14.4 11.7 12.8 12.4 11.6z',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cozy evening', 'log fire', 'living room fire', 'warm house', 'winter cabin', 'chalet',
    'crackling fire', 'sit by the fire', 'electric fireplace', 'home heating',
    'hotel room with fireplace', 'chimney', 'burning logs', 'christmas evening', 'mantel',
    'fire inside the house', 'cozy living room', 'winter evening', 'chalet feature', 'brick fire',
    'stockings hang here', 'warm by the fire', 'room with fireplace',
  ],
  tr: [
    'şömine keyfi', 'çıtır çıtır yanan odun', 'şömineli ev', 'dağ evi', 'kış evi', 'kış tatili',
    'ateş başında oturmak', 'sıcak yuva', 'elektrikli şömine', 'baca', 'odun yakmak',
    'salon ısıtma', 'şömineli oda', 'kışın sıcacık', 'yılbaşı akşamı', 'taş şömine',
    'evin içinde yanan ateş', 'salonda ateş', 'kış akşamı', 'odun ateşi', 'bacalı duvar ocağı',
    'yılbaşı çorabı asılan', 'sıcak oda', 'otel şömineli oda', 'ısınmak', 'çıtır çıtır odun',
    'noel babanın geldiği yer',
  ],
};

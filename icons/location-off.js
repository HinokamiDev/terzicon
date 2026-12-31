import { circle, round } from '#draw';

export const about = {
  name: { en: 'Location off', tr: 'Konum kapalı' },
  topic: 'Stores and places',
  sectors: ['software', 'travel'],
  words: {
    en: ['no location', 'location disabled', 'crossed out map pin', 'gps off'],
    tr: ['konumu kapat', 'konum izni yok', 'üstü çizili konum', 'gps kapalı'],
  },
};

/** The combination that this drawing stands for. */
export const stands = 'location off';

export function draw(p) {
  const half = p.weight / 2;
  const d = round((half + 1.3) * 0.71);
  // What the slash leaves of the hole: the arc on its upper right.
  const turn = Math.acos((half * (p.roundCaps ? 2 : 1.7) + 1.3 - 1.41) / 3);
  const at = (angle) => `${round(12 + 3 * Math.cos(angle))} ${round(10 + 3 * Math.sin(angle))}`;
  const middle = -Math.PI / 4;
  return {
    body: [
      p.radius > 2
        ? 'M10.81 20.66L6.04 15.33A8 8 0 1 1 17.96 15.33L13.19 20.66A1.6 1.6 0 0 1 10.81 20.66z'
        : 'M12 22L6.04 15.33A8 8 0 1 1 17.96 15.33z',
    ],
    details: p.simple || p.text ? [] : [`M${at(middle - turn)}A3 3 0 0 1 ${at(middle + turn)}`],
    gap: [`M${3 - d} ${3 + d}L${3 + d} ${3 - d}L${21 + d} ${21 - d}L${21 - d} ${21 + d}z`],
    lines: [p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6'],
    selected: { details: null, holes: [circle(12, 10, 3)] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turn off location', 'stop sharing my location', 'dont track me', 'location access denied',
    'hide where i am', 'location services off', 'gps not working', 'cant find my position',
    'no location permission', 'map pin with a slash', 'address not found', 'no stores nearby',
    'position unavailable', 'do not follow me', 'location blocked', 'dont want to be tracked',
    'phone cant find me', 'ghost mode', 'stop following my phone', 'geolocation off',
    'gps signal lost', 'please enable location', 'we dont deliver here', 'not in your area',
    'keep my address private', 'continue without location', 'off the map',
  ],
  tr: [
    'konumumu gizle', 'konumumu paylaşma', 'beni takip etmesin', 'yerimi görmesinler',
    'konum servisleri kapalı', 'konum bulunamadı', 'konumuma erişemiyor', 'konum iznini kapat',
    'konum paylaşımını durdur', 'gps çalışmıyor', 'çizik harita iğnesi', 'adres bulunamadı',
    'yakında mağaza yok', 'nerede olduğum görünmesin', 'konumu reddet', 'yerim belli olmasın',
    'nerede olduğumu bilmesinler', 'izlenmek istemiyorum', 'telefon yerimi bulamıyor',
    'haritada kendimi göremiyorum', 'çarpı atılmış yer işareti', 'lokasyon kapalı',
    'navigasyon yolumu bulamıyor', 'konum izni verilmedi', 'konumunuzu açın', 'hayalet modu',
    'adresimi gizli tut', 'uydu bağlantısı yok', 'bölgenizde hizmet yok',
    'teslimat bölgesi dışında', 'konum kullanmadan devam et',
  ],
};

import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Bluetooth off', tr: 'Bluetooth kapalı' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'automotive'],
  words: {
    en: ['disable bluetooth', 'bluetooth disconnected', 'turn off bluetooth'],
    tr: ['bluetooth kapat', 'bluetooth bağlantısı kesildi', 'eşleşme kesildi'],
  },
};

/** The combination that this drawing stands for. */
export const stands = 'bluetooth off';

export function draw(p) {
  const half = p.weight / 2;
  // How far from the slash a line has to end, measured along x or y.
  const c = (half * (p.roundCaps ? 2 : 1.7) + 1.3) * 1.41;
  const down = (c + 7.4 - 17.2) / -20.4;
  const up = (9.8 + c) / 20.4;
  const low = (9.4 - c) / 10;
  // The slash takes the place of the long stroke that runs the same way.
  return {
    lines: [
      line(
        [
          [12, round(12 - c)],
          [12, 2.6],
          [17.2, 7.4],
          [round(17.2 - 10.8 * down), round(7.4 + 9.6 * down)],
        ],
        noRadius(p),
      ),
      line(
        [
          [12, round(12 + c)],
          [12, 21.4],
          [round(12 + 5.2 * low), round(21.4 - 4.8 * low)],
        ],
        noRadius(p),
      ),
      `M${round(17.2 - 10.8 * up)} ${round(7.4 + 9.6 * up)}L6.4 17`,
      p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bluetooth is off', 'bluetooth not connecting', 'headphones wont pair', 'unpair device',
    'pairing failed', 'device disconnected', 'no bluetooth', 'bluetooth with a slash',
    'bluetooth not available', 'forget this device', 'speaker wont connect', 'lost pairing',
    'bluetooth disabled', 'car wont find my phone', 'earbuds disconnected',
    'music wont go to speaker', 'watch not syncing to phone', 'please turn on bluetooth',
    'crossed out rune b', 'wireless off to save battery', 'cant pair', 'no paired devices',
    'wireless keyboard dropped', 'out of bluetooth range', 'car kit not connecting',
    'stop wireless pairing',
  ],
  tr: [
    'bluetoothu kapat', 'bluetooth açık değil', 'bluetooth bağlanmıyor', 'kulaklık bağlanmıyor',
    'kulaklık eşleşmiyor', 'eşleştirme başarısız', 'eşleşmeyi kaldır', 'cihaz bağlantısı koptu',
    'bu cihazı unut', 'bluetooth yok', 'araba telefonu görmüyor', 'hoparlöre bağlanamadım',
    'çizik bluetooth işareti', 'bluetooth devre dışı', 'cihazı bulamıyor', 'bluetooth açılmıyor',
    'müzik kulaklığa gitmiyor', 'kablosuz kulaklık koptu', 'blutut kapalı', 'mavi diş',
    'saatim telefona bağlanmıyor', 'kablosuz aktarım yok', 'pil bitmesin diye kapat',
    'hoparlör eşleşmesi gitti', 'b harfine çizgi çekilmiş', 'eşleşmiş cihaz yok', 'blutut çekmiyor',
    'kablosuz bağlantıyı sonlandır', 'önce bluetoothu açmalısınız', 'klavye koptu kablosuz',
    'araç kiti bağlanmadı',
  ],
};

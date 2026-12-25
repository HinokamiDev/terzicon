import { round } from '#draw';

export const about = {
  name: { en: 'Command key', tr: 'Command tuşu' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['command', 'cmd key', 'keyboard shortcut', 'mac key'],
    tr: ['cmd tuşu', 'klavye kısayolu', 'mac tuşu', 'komut tuşu'],
  },
};

/** One line that makes a loop at each corner of a square. */
export function draw(p) {
  const r = round((10 - p.weight / 2) * 0.32);
  const near = round(2 + p.weight / 2 + 2 * r);
  const far = round(24 - near);
  const low = round(near - r);
  const high = round(far + r);
  const arc = `A${r} ${r} 0 1 0`;
  return {
    lines: [
      `M${near} ${near}V${low}${arc} ${low} ${near}H${high}${arc} ${far} ${low}V${high}${arc} ${high} ${far}H${low}${arc} ${near} ${high}z`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'command', 'command key', 'cmd', 'looped square', 'square with loops', 'hot key',
    'press command', 'command menu', 'quick commands', 'shortcut key', 'four loops',
    'apple keyboard key', 'key next to the space bar', 'command palette', 'how to copy on mac',
    'do it without the mouse', 'curly square', 'pretzel key', 'cloverleaf key', 'apple key',
    'cmd c', 'cmd k', 'keyboard cheat sheet', 'saint johns arms', 'looks like a pretzel',
    'macbook key',
  ],
  tr: [
    'command', 'command tuşu', 'cmd', 'dört ilmekli kare', 'ilmekli kare', 'kısayol tuşu',
    'hızlı komut', 'komut paleti', 'komut menüsü', 'mac klavyesindeki tuş',
    'boşluğun yanındaki tuş', 'tuş birleşimi', 'klavyeden aç', 'kısayolla aç',
    'mac ta kopyalama nasıl yapılır', 'fareyi kullanmadan yapayım', 'dört köşesi kıvrık kare',
    'yonca gibi tuş', 'fiyonk gibi kare', 'çiçek gibi klavye işareti', 'komand', 'kamend tuşu',
    'elma tuşu', 'windows tuşunun karşılığı', 'kısayollar listesi', 'macbook klavyesi',
    'tarihi yer işareti iskandinav', 'tuşa basılı tut',
  ],
};

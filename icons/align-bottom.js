import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Align bottom', tr: 'Alta hizala' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['vertical align bottom', 'align bottom edges', 'bottom edge'],
    tr: ['alt kenara hizala', 'aşağı hizala', 'alttan hizala'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.6);
  const c = capInset(p);
  return {
    // Two objects of different heights stand on one line; top and middle are its siblings.
    body: [path(rect(3.8, 2, 7, 16), soft), path(rect(13.2, 8.4, 7, 9.6), soft)],
    lines: [`M${round(2 + c)} ${round(22 - p.weight / 2)}H${round(22 - c)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'line up the bottoms', 'same bottom edge', 'snap to bottom', 'push objects down',
    'align objects to bottom', 'align layers bottom', 'flex end', 'align items end',
    'bottom aligned boxes', 'stand on a line', 'two boxes on a line', 'bottoms are uneven',
    'sit on the same line', 'move to bottom edge', 'align selection down',
    'one sits higher than another', 'make them end together', 'like books on a shelf',
    'rest on the floor', 'bars standing on a line', 'vertical alignment bottom',
    'text to bottom of cell', 'ground everything', 'level the lower edges', 'base line up',
    'pull to the bottom',
  ],
  tr: [
    'altları aynı hizada olsun', 'alt kenarları eşitle', 'nesneleri alta yasla', 'aşağı yasla',
    'kutuları aşağı hizala', 'katmanları alta hizala', 'alttan aynı hizaya getir',
    'çizginin üstünde iki kutu', 'tabanları aynı olsun', 'seçimi alta hizala', 'alt hizalama',
    'aynı zemine otursun', 'alt çizgiye daya', 'aşağıdan hizalansın',
    'biri yukarıda biri aşağıda kalmış', 'resimler aynı yerde bitsin', 'tabana diz',
    'yere basar gibi dursun', 'altta çizgi üstünde çubuklar', 'dibe yasla', 'dipten hizala',
    'alta sırala', 'fotoğrafların dibi tutmuyor', 'hizası bozuk altta', 'figmada alta daya',
    'hücrede yazıyı alta al', 'dikey hizalama alt', 'metin alta insin', 'raftaki gibi dizilsin',
  ],
};

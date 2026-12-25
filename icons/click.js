import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Click', tr: 'Tıklama' },
  topic: 'Search and navigation',
  sectors: ['software', 'electronics'],
  words: {
    en: ['mouse click', 'clicking', 'cursor click', 'pointer with rays'],
    tr: ['tıkla', 'fare tıklaması', 'bas', 'ışınlı imleç'],
  },
};

export function draw(p) {
  const reach = p.roundCaps ? 6.9 - p.weight / 2 : 6.9;
  const start = p.roundCaps ? 3.3 + p.weight / 2 : 3.3;
  const ray = (degrees) => {
    const cos = Math.cos((degrees * Math.PI) / 180);
    const sin = Math.sin((degrees * Math.PI) / 180);
    return `M${round(9 + start * cos)} ${round(9 + start * sin)}L${round(9 + reach * cos)} ${round(9 + reach * sin)}`;
  };
  return {
    body: [
      path(
        [
          [8.6, 8.6, 0.6],
          [22.6, 13.6, 0.8],
          [16.6, 16.6, 0.4],
          [13.6, 22.6, 0.8],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    lines: [[135, 180, 225, 270, 315].map(ray).join('')],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'click here', 'single click', 'number of clicks', 'click rate', 'call to action',
    'press the button', 'clickable', 'cursor with sparks', 'clickable area', 'one click',
    'click through', 'hit the button', 'cursor hitting something', 'interactive', 'double click',
    'right click', 'mouse press', 'click does nothing', 'pay per click', 'cta', 'ctr',
    'arrow with little lines', 'press here to open', 'left mouse button', 'click heatmap',
    'select by clicking',
  ],
  tr: [
    'buraya tıkla', 'tıklama', 'tek tık', 'tıklama işareti', 'tıklama sayısı', 'tıklama oranı',
    'butona bas', 'düğmeye tıkla', 'tıklanabilir', 'parlayan imleç', 'tıklayınca açılır',
    'imleçle bas', 'tık sesi', 'bir tıkla', 'fareyle bas', 'klik', 'klikle', 'çift tıkla',
    'mausla basmak', 'sağ tık', 'farenin sol tuşu', 'tıkladım açılmadı', 'tıklamıyor',
    'reklama tıklayanlar', 'tıklama başına ödeme', 'eylem çağrısı', 'incelemek için basın',
    'okun ucundan çizgiler çıkıyor', 'seçmek için üstüne bas', 'tıklama haritası',
  ],
};

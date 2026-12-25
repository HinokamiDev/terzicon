import { evenRadius, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Pen tool', tr: 'Kalem aracı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['pen nib', 'fountain pen nib', 'bezier pen'],
    tr: ['dolma kalem ucu', 'çizim kalemi', 'kalem ucu', 'pen aracı'],
  },
};

export function draw(p) {
  const turn = (data) => rotatePath(data, 45);
  return {
    // The nib of a fountain pen: collar, shoulders, breather hole and slit.
    body: [
      turn(
        'M8.2 7.2L15.8 7.2C16.2 10.2 18.6 12 18.6 14.6C18.6 18.2 14.2 21.6 12 25.3C9.8 21.6 5.4 18.2 5.4 14.6C5.4 12 7.8 10.2 8.2 7.2z',
      ),
    ],
    solid: [turn(path(rect(7.2, 1.8, 9.6, 3.9), evenRadius(p, 1)))],
    dots: [turn('M10.2 13.6A1.8 1.8 0 0 1 13.8 13.6A1.8 1.8 0 0 1 10.2 13.6z')],
    details: [turn('M12 14L12 23.2')],
    // The slit of the filled nib opens at the tip.
    cutouts: [turn('M12 14L12 26')],
  };
}

export const options = { maxWeight: 1.7 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'draw a path', 'draw vector shape', 'add anchor point', 'vector pen', 'draw with points', 'nib',
    'fountain pen', 'ink pen', 'calligraphy pen', 'trace a shape', 'path drawing',
    'logo drawing tool', 'illustrator pen', 'draw custom shape', 'graphic designer',
    'clipping path', 'redraw my logo', 'cut out photo by hand', 'pointed tip with a slit',
    'old fashioned writing pen', 'dip pen', 'logo design service', 'sign with ink',
    'illustrator p key', 'outline by clicking',
  ],
  tr: [
    'vektör kalemi', 'yol çiz', 'noktalarla çiz', 'serbest şekil çiz', 'dolma kalem',
    'mürekkepli kalem', 'kaligrafi kalemi', 'kalemle dekupe', 'çapa noktası ekle', 'logo çizimi',
    'grafik tasarımcı', 'hat kalemi', 'çizim aracı', 'üstünden geçerek çiz',
    'logomu yeniden çizdireceğim', 'resmin kenarından kesip almak', 'ucu sivri mürekkepli',
    'ortası yarıklı kalem ucu', 'illustrator kalemi', 'divit', 'kamış kalem', 'hokka', 'grafiker',
    'logo tasarım hizmeti', 'imza kalemi', 'tasarımcı aranıyor', 'pen tuul',
  ],
};

import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Frame', tr: 'Çerçeve' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['frame tool', 'layout frame', 'bounding frame'],
    tr: ['çerçeve aracı', 'kapsayıcı', 'alan çerçevesi'],
  },
};

export function draw(p) {
  const from = round(2 + capInset(p));
  const to = round(22 - capInset(p));
  return {
    // Four straight edges that run past the corners.
    lines: [`M6.6 ${from}V${to}M17.4 ${from}V${to}M${from} 6.6H${to}M${from} 17.4H${to}`],
  };
}

export const options = { accent: 'lines 2 3', maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'new frame', 'add a frame', 'draw a frame', 'wrap in a frame', 'frame selection',
    'auto layout frame', 'screen frame', 'four crossing lines', 'square with extended corners',
    'design frame', 'parent container', 'section frame', 'put inside a frame', 'fit to frame',
    'frame around it', 'figma square tool', 'hashtag looking square', 'lines crossing at corners',
    'border around a picture', 'picture framing', 'phone screen area', 'box to hold things',
    'group into a container', 'mark the boundaries', 'viewport area', 'boundary box',
  ],
  tr: [
    'yeni çerçeve', 'çerçeve ekle', 'çerçeve çiz', 'çerçeveye al', 'çerçeve içine koy',
    'seçimi çerçevele', 'ekran çerçevesi', 'kesişen dört çizgi', 'kenarları taşan kare',
    'tasarım çerçevesi', 'kapsayıcı kutu', 'bölüm çerçevesi', 'etrafına çerçeve',
    'çerçeveye sığdır', 'frame', 'figmadaki kare aracı', 'dört ucu taşan kare',
    'diyez gibi kesişen çizgiler', 'kare içine almak', 'ekran boyutunda alan aç',
    'telefon ekranı alanı ekle', 'freym', 'resim çerçeveletmek', 'tablo çerçevesi', 'kenarlık koy',
    'sınırlarını çiz', 'bileşenleri içine topla', 'taslak ekranı',
  ],
};

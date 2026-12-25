import { evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Drag and drop', tr: 'Sürükle bırak' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: {
    en: ['drag', 'drop here', 'drag files', 'drag into place'],
    tr: ['sürükle', 'buraya bırak', 'tutup taşı', 'sürükleyip bırak'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = round(2 + half);
  return {
    body: [path(rect(7, 7, 13, 13), evenRadius(p, 2.4))],
    lines: [`M${a} 12V10.4M${a} 6.4V${a}H6.4M10.4 ${a}H12`],
    solid: [
      path(
        [
          [12, 12, 0.6],
          [22.4, 15.7, 0.8],
          [18, 18, 0.4],
          [15.7, 22.4, 0.8],
        ],
        evenRadius(p, 1),
      ),
    ],
    gap: ['M9.7 9.7L24 14.7V24H14.7z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'drop files here', 'drag your file here', 'drag to upload', 'move the box', 'pull and drop',
    'drag to reorder', 'drag into the cart', 'pick up and put down', 'arrange by dragging',
    'drag element', 'drop zone', 'drag with the mouse', 'box with cursor', 'move item by hand',
    'where do i put photos', 'change the order myself', 'grab it and move it',
    'dashed box for files', 'drop your resume here', 'dnd', 'move card to another column',
    'drag n drop', 'slide it over', 'drag and drop builder', 'let go to place it',
  ],
  tr: [
    'dosyayı buraya bırakın', 'dosyayı sürükle', 'dosyaları buraya sürükleyin', 'kutuyu taşı',
    'sürükleyerek sırala', 'tut ve bırak', 'basılı tutup taşı', 'fareyle çek', 'yerine sürükle',
    'resmi içine at', 'bırakma alanı', 'sürükleyerek yükle', 'öğeyi taşı', 'kutu ve imleç',
    'alıp başka yere koy', 'elle yerleştir', 'resmi nasıl yükleyeceğim',
    'sırasını değiştirmek istiyorum', 'kesik çizgili kutunun içine at', 'fareyle tutup götürmek',
    'parmağınla çekip bırak', 'drag drop', 'dıreg end drop', 'dosya bırakma kutusu',
    'cvnizi buraya sürükleyin', 'takvimde yerini değiştir', 'kartı öbür sütuna taşı',
    'sürüklemeli editör', 'tutup kaydır', 'kendi sayfanı sürükleyerek yap',
  ],
};

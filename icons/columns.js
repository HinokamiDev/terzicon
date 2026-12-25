import { path, rect } from '#draw';

export const about = {
  name: { en: 'Columns', tr: 'Sütunlar' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['column layout', 'split columns', 'add column'],
    tr: ['üç sütun düzen', 'sütunlara böl', 'sütun ekle'],
  },
  aliases: { sfSymbols: ['rectangle.split.3x1'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3, 20, 18), p)],
    details: ['M8.8 3V21M15.2 3V21'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'columns', 'three columns', 'vertical sections', 'side by side blocks', 'column view',
    'choose columns', 'show or hide columns', 'newspaper layout', 'square split in three',
    'vertical dividers', 'multi column', 'table columns', 'two columns', 'number of columns',
    'column settings', 'arrange side by side', 'vertical panes', 'manage columns', 'column grid',
    'box with vertical lines',
  ],
  tr: [
    'sütun', 'kolon', 'kolonlar', 'dikey bölümler', 'yan yana bölmeler', 'çok sütunlu görünüm',
    'sütun düzeni', 'sütun sayısı', 'sütunları ayarla', 'sütun gizle göster', 'gazete gibi yazı',
    'üçe bölünmüş kare', 'dikey çizgili kutu', 'metni sütunlara ayır', 'yan yana dizmek istiyorum',
    'sayfayı dikine bölmek', 'tablo sütunları', 'hangi sütunlar görünsün', 'sütunları seç',
    'ikili sütun', 'üçlü yerleşim', 'dikey şeritler', 'sütunlu görünüm', 'kolon ekle',
    'kolon ayarları', 'yan yana üç kutu',
  ],
};

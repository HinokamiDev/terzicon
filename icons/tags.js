import { capInset, circle, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Tags', tr: 'Etiketler' },
  topic: 'Price and offers',
  sectors: ['shopping', 'software'],
  words: {
    en: ['labels', 'price tags', 'keywords', 'tag list'],
    tr: ['fiyat etiketleri', 'anahtar kelimeler', 'etiket listesi'],
  },
};

export function draw(p) {
  const x = round(22 - p.weight / 2);
  const soft = evenRadius(p, 1.8);
  return {
    // The price tag, with the edge of a second one behind it.
    body: [
      path(
        [
          [10.4, 2, 0.6],
          [17.8, 2],
          [17.8, 9.4, 0.6],
          [9.4, 17.8],
          [2, 10.4],
        ],
        soft,
      ),
    ],
    dots: [circle(13.6, 6.2, 1.5)],
    lines: [
      line(
        [
          [x, round(5.4 + capInset(p))],
          [x, 11, 0.6],
          [round(11.4 + capInset(p) * 0.7), round(20.6 - capInset(p) * 0.7)],
        ],
        soft,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'multiple tags', 'product tags', 'add tags', 'two tags', 'topics', 'sort by tag', 'blog tags',
    'tagged items', 'categories and tags', 'manage labels', 'label group', 'tag cloud',
    'related tags', 'all deals', 'sale labels', 'filter by label', 'swing tags', 'two tags stacked',
    'product labels', 'hashtags', 'sale items', 'price list', 'blog topics', 'multiple labels',
    'labels with holes', 'stack of labels',
  ],
  tr: [
    'birden çok etiket', 'ürün etiketleri', 'etiket ekle', 'iki etiket', 'konu etiketleri',
    'etikete göre sırala', 'blog etiketleri', 'etiketli ürünler', 'etiketleri yönet',
    'etiket bulutu', 'ilgili etiketler', 'bütün fırsatlar', 'indirim etiketleri',
    'etikete göre filtrele', 'karton etiket', 'anahtar sözcükler', 'etiket grubu',
    'iki etiket üst üste', 'delikli etiketler', 'kategori etiketleri', 'konu başlıkları',
    'etiketlemek', 'etiketlenen', 'kampanyalı ürünler', 'fiyatlar', 'blog konuları', 'hashtagler',
    'ürün özellikleri', 'filtre etiketleri',
  ],
};

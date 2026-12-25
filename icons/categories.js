import { circle, round } from '#draw';
import { draw as drawGrid } from './grid.js';

export const about = {
  name: { en: 'Categories', tr: 'Kategoriler' },
  hint: { en: 'Product groups open.', tr: 'Ürün grupları açılıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['category', 'all products', 'list'],
    tr: ['kategori', 'tüm ürünler', 'liste', 'liste görünümü'],
  },
  aliases: { sfSymbols: ['list.bullet'] },
};

export function draw(p) {
  const b = p.roundCaps ? 21 : 22;
  return {
    lines: [`M9 5.4H${b}M9 12H${b}M9 18.6H${b}`],
    solid: [5.4, 12, 18.6].map((y) =>
      p.roundCaps || p.roundDots ? circle(3.9, y, 1.8) : `M2.2 ${round(y - 1.6)}h3.2v3.2h-3.2z`,
    ),
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  list: {
    name: { en: 'Categories, list', tr: 'Kategoriler, liste' },
    words: { en: ['category list'], tr: ['kategori listesi'] },
    draw,
  },
  grid: {
    name: { en: 'Categories, grid', tr: 'Kategoriler, ızgara' },
    words: { en: ['category grid'], tr: ['kategori ızgarası'] },
    draw: drawGrid,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'categories', 'category', 'all products', 'departments', 'browse categories',
    'shop by category', 'product groups', 'sections', 'all categories', 'collections menu',
    'product types', 'aisles', 'catalogue', 'what do you sell', 'which section is it in',
    'browse the range', 'sorted by type', 'circle square triangle', 'assorted shapes',
    'shop by type', 'kinds of products', 'classes', 'find by group', 'topics', 'our range',
  ],
  tr: [
    'kategoriler', 'kategori', 'tüm ürünler', 'ürün grupları', 'bölümler', 'reyonlar',
    'kategori listesi', 'neler satıyorsunuz', 'ürün çeşitleri', 'departmanlar', 'tüm kategoriler',
    'kategorilere göz at', 'ürün türleri', 'gruplar halinde', 'dört şekil', 'hangi bölümde bulurum',
    'ne tür ürünler var', 'reyon reyon gez', 'çeşitlere bak', 'daire kare üçgen',
    'geometrik şekiller', 'katalog bölümleri', 'sınıflar', 'türüne göre seç', 'koleksiyonlar',
    'her şey nerede', 'ne arıyorsan burada', 'cins', 'fasıl', 'ürün ailesi', 'bölüme göre gez',
    'kadın erkek çocuk',
  ],
};

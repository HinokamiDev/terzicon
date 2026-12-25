import { circle, path } from '#draw';

export const about = {
  name: { en: 'Search', tr: 'Ara' },
  hint: { en: 'Search box or search results.', tr: 'Arama kutusu ya da arama sonucu.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['find', 'magnifier', 'magnifying glass', 'lookup'],
    tr: ['arama', 'bul', 'büyüteç'],
  },
  aliases: { sfSymbols: ['magnifyingglass'] },
};

export function draw(p) {
  const grip = p.weight * 0.72; // the handle is 1.44 times as thick as the ring, at any weight
  const q = grip * 0.7071;
  const end = 22 - q;
  const handle = [
    [14.9 + q, 14.9 - q, 0],
    [end + q, end - q],
    [end - q, end + q],
    [14.9 - q, 14.9 + q, 0],
  ];
  return {
    lines: [circle(10, 10, 8 - p.weight / 2)],
    solid: [path(handle, { ...p, radius: Math.min(p.radius * 1.2, grip) })],
  };
}

export const options = { tintOutline: (shape) => shape.lines };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'search', 'find', 'magnifying glass', 'magnifier', 'lookup', 'search box', 'search bar',
    'look for', 'search results', 'query', 'find a product', 'loupe', 'search the site',
    'cant find what i need', 'what are you looking for', 'type to find', 'find something',
    'keyword box', 'looking glass', 'seek', 'detective glass', 'do you have this',
    'hunt for a product', 'search by name', 'find it fast', 'browse by keyword',
  ],
  tr: [
    'ara', 'arama', 'büyüteç', 'bul', 'arama yap', 'arama kutusu', 'ürün ara', 'sitede ara',
    'arama çubuğu', 'mercek', 'aramak istiyorum', 'aradığımı bulamıyorum', 'arama sonuçları',
    'sorgula', 'saplı yuvarlak cam', 'bir şey bulmam lazım', 'nerede bu ürün', 'ne aramıştınız',
    'ürün adını yaz', 'kelimeyle bul', 'kataloğu tara', 'sitede bulamadım', 'burada var mı bakayım',
    'pertavsız', 'büyütücü cam', 'dedektif camı', 'anahtar kelime gir', 'ne arıyorsunuz',
    'model adıyla bul', 'arayıp bulmak', 'sözcük yazıp bakmak', 'aratmak',
  ],
};

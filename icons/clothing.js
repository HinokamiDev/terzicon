import { path } from '#draw';

export const about = {
  name: { en: 'Clothing', tr: 'Giyim' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'baby'],
  words: {
    en: ['t-shirt', 'clothes', 'shirt', 'apparel'],
    tr: ['tişört', 'gömlek', 'bluz', 'üst giyim', 'kıyafet', 'tekstil'],
  },
  aliases: { sfSymbols: ['tshirt'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7.8, 2.4, 0.4],
          [9.8, 5.4, 0.6],
          [14.2, 5.4, 0.6],
          [16.2, 2.4, 0.4],
          [22, 6.8, 0.4],
          [19.8, 11, 0.4],
          [17.4, 9.8, 0.2],
          [17.4, 21.6, 0.6],
          [6.6, 21.6, 0.6],
          [6.6, 9.8, 0.2],
          [4.2, 11, 0.4],
          [2, 6.8, 0.4],
        ],
        p,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'clothing', 'clothes', 'apparel', 't shirt', 'tshirt', 'shirt', 'outfit', 'garment', 'fashion',
    'tops', 'wear', 'textile', 'blouse', 'what to wear', 'refresh my wardrobe', 'garb', 'tee',
    'cotton top', 'crew neck', 'new season pieces', 'threads', 'attire', 'printed tee',
    'menswear and womenswear', 'something for my body',
  ],
  tr: [
    'giyim', 'tişört', 'kıyafet', 'giysi', 'üst giyim', 'gömlek', 'bluz', 'tekstil', 'giyecek',
    'üstüme bir şey', 'moda', 'hazır giyim', 'kısa kollu', 'tişört şekli', 'elbise dolabı ürünleri',
    'ne giysem', 'üstüm başım', 'gardırobu yenile', 'kılık kıyafet', 'urba', 'esvap',
    'çamaşırda çekti', 'pamuklu üst', 'yazlık penye', 'yeni sezon parçalar', 'erkek kadın üst',
    'sıfır yaka', 'baskılı tişört', 'çıplak kalmayayım', 'dolabıma yeni parça', 'tekstil ürünleri',
    'konfeksiyon',
  ],
};

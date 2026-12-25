import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Heading', tr: 'Başlık' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['title', 'headline', 'section title', 'letter h'],
    tr: ['metin başlığı', 'büyük yazı', 'bölüm adı', 'h harfi'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M${round(4 + p.weight / 2)} ${round(3 + capInset(p))}V${round(21 - capInset(p))}M${round(20 - p.weight / 2)} ${round(3 + capInset(p))}V${round(21 - capInset(p))}`,
      'M5 12H19',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'add heading', 'header text', 'heading style', 'main title', 'subtitle', 'subheading', 'big h',
    'h1', 'heading level', 'caption at the top', 'page title', 'make it a header',
    'large bold line', 'topic line', 'name of the article', 'heading format', 'title text',
    'section header',
  ],
  tr: [
    'başlık ekle', 'başlık yap', 'başlık stili', 'ana başlık', 'alt başlık',
    'yazıyı büyüt başlık olsun', 'konu başlığı', 'manşet', 'serlevha', 'büyük h', 'başlık seviyesi',
    'h bir h iki', 'bölüm başlığı', 'üst yazı', 'yazının adı', 'sayfa başlığı', 'ilan başlığı',
    'başlık biçimi', 'paragraf değil başlık', 'kalın büyük satır', 'göze çarpsın diye büyük',
    'içeriği bölümlere ayırmak', 'ünvan satırı', 'başlık yazısı', 'konuyu belirt',
    'üstteki iri yazı',
  ],
};

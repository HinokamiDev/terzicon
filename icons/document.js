import { path } from '#draw';

export const about = {
  name: { en: 'Document', tr: 'Belge' },
  hint: { en: 'A document to read.', tr: 'Okunacak belge.' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['text file', 'pdf', 'catalog', 'brochure', 'guide', 'list', 'file'],
    tr: [
      'dosya',
      'doküman',
      'katalog',
      'broşür',
      'kılavuz',
      'rehber',
      'liste',
      'listelerim',
      'ilan',
      'ilanlarım',
      'sayfa',
      'sözleşme',
    ],
  },
  aliases: {
    sfSymbols: ['doc', 'doc.text', 'document', 'text.document'],
    lucide: ['file', 'file-text'],
  },
};

export function draw(p, behindSign) {
  const rows = p.simple ? 'M8.4 12H15.6M8.4 16.4H12.4' : 'M8.2 12H15.8M8.2 16H13';
  return {
    body: [
      path(
        [
          [4, 2],
          [14.6, 2, 0.3],
          [20, 7.4, 0.3],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    details: [behindSign ? 'M8.2 9H14.6M8.2 13.2H10.8' : rows],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [ 'file', 'files', 'a file', 'blank file',
    'document', 'paper', 'doc', 'page', 'text file', 'brochure', 'catalog', 'manual',
    'my documents', 'read file', 'sheet of paper', 'written page', 'paperwork', 'read the terms',
    'leaflet', 'user guide pdf', 'something to read', 'printed sheet', 'folded corner page',
    'view the file', 'official paper', 'datasheet', 'handout', 'blank page', 'new file',
    'open file', 'attachment', 'my files', 'sheet', 'upload file',
  ],
  tr: [
    'belge', 'doküman', 'file', 'dosya', 'evrak', 'döküman', 'katalog', 'broşür',
    'kullanım kılavuzu', 'metin dosyası', 'sayfa', 'belgelerim', 'belgeyi aç', 'oku',
    'köşesi kıvrık kağıt', 'yazılı kağıt', 'sözleşme metni', 'kağıt işleri', 'resmi yazı',
    'okunacak metin', 'vesika', 'varaka', 'matbu evrak', 'yazıyı okumak istiyorum', 'prospektüs',
    'tanıtım kitapçığı', 'sayfalarca yazı', 'şartları oku', 'dosyayı incele', 'elimdeki kağıt',
    'a4 kağıdı', 'rapor metni', 'ürün dokümanları', 'boş sayfa', 'yeni dosya', 'dosyayı aç',
    'dosya ekle', 'ek', 'dosyalarım', 'pdf', 'kayıtlı dosya', 'dosya gönder', 'yazı dosyası',
  ],
};

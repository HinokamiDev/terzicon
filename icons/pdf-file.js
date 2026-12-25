import { capInset, path, round } from '#draw';

export const about = {
  name: { en: 'PDF file', tr: 'PDF dosyası' },
  topic: 'Time and documents',
  sectors: ['software', 'finance'],
  words: {
    en: ['pdf', 'pdf document', 'portable document', 'save as pdf'],
    tr: ['pdf', 'pdf belgesi', 'pdf olarak kaydet', 'pdf eki'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const t = round(12.8 + half);
  const b = round(22 - half);
  const foot = round(22 - capInset(p));
  const [x, y, z] = [2, 9.2, 16.8].map((v) => round(v + half));
  const right = (v) => round(v + 5.6 - p.weight);
  const bowl = 1.95;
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
    gap: ['M0 11.2H24V24H0z'],
    lines: [
      `M${x} ${foot}V${t}H${round(right(x) - bowl)}A${bowl} ${bowl} 0 0 1 ${round(right(x) - bowl)} ${round(t + 2 * bowl)}H${x}`,
      `M${y} ${t}H${round(right(y) - 2.6)}A2.6 2.6 0 0 1 ${right(y)} ${round(t + 2.6)}V${round(b - 2.6)}A2.6 2.6 0 0 1 ${round(right(y) - 2.6)} ${b}H${y}z`,
      `M${z} ${foot}V${t}H${round(22 - capInset(p))}M${z} ${round(t + 3.4)}H${round(21.2 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'open the pdf', 'download pdf', 'export to pdf', 'print to pdf', 'pdf attachment',
    'pdf catalog', 'pdf invoice', 'manual in pdf', 'user guide pdf', 'printable file',
    'read only document', 'scan to pdf', 'view pdf', 'file that says pdf', 'e-ticket pdf',
    'statement as pdf', 'brochure pdf', 'acrobat file', 'looks the same everywhere',
    'cant edit this document', 'pdf wont open', 'merge pdf', 'sign a pdf', 'download our brochure',
    'resume as pdf', 'pdf menu', 'spec sheet pdf', 'ebook pdf', 'word to pdf',
  ],
  tr: [
    'pdf aç', 'pdf indir', 'pdf’e çevir', 'pdf yazdır', 'pdf katalog', 'pdf fatura', 'pdf kılavuz',
    'kullanım kılavuzu pdf', 'çıktısı alınacak dosya', 'taranmış pdf', 'pdf görüntüle',
    'üstünde pdf yazan dosya', 'pdf bilet', 'ekstreyi pdf al', 'pdf broşür', 'pdf sözleşme',
    'pdf gönder', 'word dosyasını bozulmasın diye çevir', 'her telefonda aynı açılan belge',
    'değiştirilemeyen belge', 'pedefe', 'pidief', 'acrobat dosyası', 'okuyucu ile açılan belge',
    'menüyü pdf görmek istiyorum', 'pdf açılmıyor', 'broşürü indirin', 'teknik şartname pdf',
    'e kitap pdf', 'pdf birleştir', 'pdf imzala', 'özgeçmişimi pdf gönder', 'form pdf',
  ],
};

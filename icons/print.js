import { line, maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Print', tr: 'Yazdır' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['printer'], tr: ['yazıcı'] },
  aliases: { sfSymbols: ['printer'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(2, 7.8, 20, 10.2), p)],
    lines: [
      line(
        [
          [6.6, 7.8],
          [6.6, 2 + half],
          [17.4, 2 + half],
          [17.4, 7.8],
        ],
        maxRadius(p, 1),
      ),
      path(rect(6.6, 13.6, 10.8, round(8.4 - half)), maxRadius(p, 1)),
    ],
    gap: ['M5 12H19V22H5z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'print', 'print page', 'printout', 'hard copy', 'print document', 'printing', 'print receipt',
    'print preview', 'paper copy', 'office printer', 'send to printer', 'i need it on paper',
    'get a copy to sign', 'print the label', 'print my ticket', 'put it on paper', 'office machine',
    'run off a copy', 'paper version', 'inkjet', 'make a printed copy', 'print this recipe',
    'paper coming out',
  ],
  tr: [
    'yazdır', 'yazıcı', 'printer', 'çıktı al', 'sayfayı bastır', 'baskı', 'kağıda dök',
    'çıktısını istiyorum', 'faturayı yazdır', 'basılı kopya', 'belgeyi yazdır', 'yazıcıdan çıkar',
    'kağıt çıkan makine', 'print al', 'bana kağıdı lazım', 'dosyayı elime almak istiyorum',
    'imzalamak için çıkar', 'ozalit', 'matbaa', 'kargo etiketini çıkar', 'bileti bas',
    'duvara asmak için bas', 'kağıda geçir', 'bilgisayardan kağıda', 'döküm al', 'ofisteki makine',
    'yazıcım nerede', 'tarifi kağıda bas', 'kağıda aktar', 'kopyasını bas',
  ],
};

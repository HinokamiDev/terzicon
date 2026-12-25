import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Strikethrough', tr: 'Üstü çizili' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['strike text', 'crossed out text', 'old price'],
    tr: ['yazının üstünü çiz', 'eski fiyat çizgisi', 'iptal edilen yazı'],
  },
  aliases: { sfSymbols: ['strikethrough'] },
};

export function draw(p) {
  return {
    lines: [
      'M17 6.8C16.2 4.5 14.4 3.3 12 3.3C9.2 3.3 7 4.9 7 7.4C7 8.6 7.5 9.6 8.4 10.2M15.6 13.8C16.5 14.5 17 15.4 17 16.6C17 19.1 14.8 20.7 12 20.7C9.3 20.7 7.4 19.5 6.6 17.2',
      `M${round(2.4 + capInset(p))} 12H${round(21.6 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'strikethrough text', 'cross out', 'line through text', 's with a line', 'strike out',
    'crossed off item', 'done item crossed off', 'was price', 'scored through price',
    'mark as obsolete', 'no longer valid text', 'strike without deleting', 'cancelled words',
    'text with a line', 'cross off list', 'struck through', 'show old price crossed',
    'line through the middle',
  ],
  tr: [
    'üstü çizik', 'üzeri çizili yazı', 'karalama çizgisi', 'ortasından çizgi geçen harf',
    'çizgili s harfi', 'yazıyı iptal et görünsün', 'silmeden çiz', 'yanlış olduğunu belli et',
    'vazgeçildi işareti metinde', 'indirim öncesi fiyat', 'üstü karalanmış fiyat',
    'yapıldı diye çiz', 'listeden çizdim', 'tamamlanan maddeyi çiz', 'ortasına çizgi çek',
    'kelimeyi çiz', 'geçersiz yazı', 'artık geçerli değil yazısı', 'üzerinden çizgi',
    'metin biçimi çizili', 'düzeltme çizgisi', 'çizili metin', 'fiyatı çizip yenisini yaz',
    'yazı karalama', 'yazının ortasından hat', 'eski bilgiyi belli et',
  ],
};

export const about = {
  name: { en: 'Invoice paid', tr: 'Fatura ödendi' },
  topic: 'Payment',
  sectors: ['shopping', 'logistics', 'finance'],
  words: { en: ['bill paid'], tr: ['ödenmiş fatura'] },
};

export const mark = { base: 'invoice', sign: 'check' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'invoice paid', 'bill paid', 'paid invoice', 'receipt with checkmark', 'settled bill',
    'invoice approved', 'payment receipt', 'paid in full', 'no balance due', 'cleared invoice',
    'paid bills', 'confirmed receipt', 'i paid the electric bill', 'proof of payment',
    'nothing left to pay', 'debt cleared', 'this month is done', 'got my receipt', 'tab is settled',
    'auto paid', 'zero balance', 'past payments', 'payment on record', 'bill with tick',
  ],
  tr: [
    'fatura ödendi', 'ödenmiş fatura', 'ödendi yazan fatura', 'tikli fatura', 'borç kapandı',
    'faturamı ödedim', 'onaylı fatura', 'tikli fiş', 'makbuz onayı', 'fatura tamam',
    'ödemesi yapılmış fatura', 'borcum yok', 'ödenen faturalarım', 'hesap kapatıldı',
    'elektriği yatırdım', 'parasını verdim fişi burada', 'ödeme makbuzum', 'tahsil edildi',
    'bu ay tamam', 'borçlar bitti', 'ödeme dekontu', 'kalan borç sıfır', 'faturanız kesildi',
    'alındı belgesi', 'taksitim bitti', 'otomatik ödendi', 'su faturası yattı', 'hesabı ödedik',
    'fişte onay', 'geçmiş ödemeler',
  ],
};

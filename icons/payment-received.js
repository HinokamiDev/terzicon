export const about = {
  name: { en: 'Payment received', tr: 'Ödeme alındı' },
  topic: 'Payment',
  sectors: ['shopping', 'logistics', 'finance'],
  words: {
    en: ['payment successful', 'saved card'],
    tr: ['ödeme başarılı', 'kart onaylandı', 'kayıtlı kart'],
  },
};

export const mark = { base: 'card', sign: 'check' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'payment received', 'payment successful', 'saved card', 'payment approved', 'card accepted',
    'paid', 'payment confirmed', 'transaction complete', 'card with checkmark', 'card verified',
    'payment success', 'charge succeeded', 'did my payment go through', 'money taken',
    'bank said yes', 'thank you for paying', 'you have paid', 'funds received', 'card is valid',
    'purchase went through', 'authorized', 'all paid up', 'card saved successfully',
    'tick on a card',
  ],
  tr: [
    'ödeme alındı', 'ödeme başarılı', 'kart onaylandı', 'ödeme tamamlandı', 'ödeme onayı',
    'kayıtlı kart', 'tikli kart', 'paramı ödedim', 'ödendi', 'kartla ödeme geçti',
    'ödeme kabul edildi', 'doğrulanmış kart', 'başarılı işlem', 'tahsilat yapıldı',
    'para hesabımdan çekildi', 'ödemem geçti mi', 'kart kabul', 'banka onayladı', 'para ulaştı',
    'borcum ödendi', 'işleminiz gerçekleşti', 'parayı verdim', 'teşekkürler ödemeniz için',
    'provizyon alındı', 'çekim başarılı', 'limit onaylandı', 'kartınız tanımlandı',
    'kart başvurum onaylandı', 'hesaptan düştü', 'kart geçerli',
  ],
};

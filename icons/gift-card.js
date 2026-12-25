import { movePath, path, rect } from '#draw';

export const about = {
  name: { en: 'Gift card', tr: 'Hediye kartı' },
  topic: 'Price and offers',
  sectors: ['shopping'],
  words: {
    en: ['gift voucher', 'gift certificate', 'store gift card', 'card with a bow'],
    tr: ['hediye çeki', 'hediye kart', 'mağaza hediye kartı', 'kurdeleli kart'],
  },
};

/** The bow of the gift on a card with an amount. */
export function draw(p) {
  const x = 8;
  return {
    body: [path(rect(2, 7.6, 20, 13.8), p)],
    details: [`M${x} 7.6V21.4`, 'M14 16.8H17.8'],
    cutouts: [`M${x} 5V24`, 'M14 16.8H17.8'],
    lines: [
      movePath(
        'M12 6.8C9 6.8 7 5.8 7 4.2C7 2.4 10.6 2 12 6.8C13.4 2 17 2.4 17 4.2C17 5.8 15 6.8 12 6.8',
        x - 12,
        1.2,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'gift card', 'gift voucher', 'gift certificate', 'buy a gift card', 'redeem gift card',
    'gift card balance', 'give money as a gift', 'not sure what to buy', 'store credit card gift',
    'digital gift card', 'birthday gift card', 'send a gift card', 'card with ribbon',
    'e gift card', 'use my gift card', 'top up gift card', 'let them choose the gift',
    'last minute present', 'gift token', 'store voucher', 'prepaid present card',
    'scratch off the code', 'corporate gift cards', 'egift', 'gift card not working',
    'card with money on it', 'present for a coworker', 'check gift balance',
  ],
  tr: [
    'hediye kartı', 'hediye çeki', 'hediye kartı al', 'hediye kartım var', 'hediye kartı bakiyesi',
    'ne alacağımı bilemedim', 'dijital hediye kartı', 'doğum gününe hediye çeki',
    'hediye çeki kullan', 'hediye kartı yükle', 'kurdeleli kart', 'kart hediye et',
    'hediye bakiyesi', 'mağaza çeki', 'hediye kartı kodu', 'hediye kartı gönder', 'gift kart',
    'alışveriş çeki', 'fiyonklu kart', 'kendi seçsin diye kart', 'son dakika hediyesi',
    'para yerine geçen kart', 'personele hediye çeki', 'kurumsal hediye kartı',
    'hediye kartımın süresi doldu', 'kartın arkasını kazı', 'hediye kodu çalışmıyor',
    'öğretmene hediye çeki', 'e hediye kartı', 'içi para yüklü kart',
  ],
};

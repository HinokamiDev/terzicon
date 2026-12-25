import { circle, path } from '#draw';

export const about = {
  name: { en: 'Celebration', tr: 'Kutlama' },
  label: { en: 'Order placed', tr: 'Siparişiniz alındı' },
  topic: 'Price and offers',
  sectors: ['core'],
  words: {
    en: ['order complete', 'congratulations', 'order placed'],
    tr: ['sipariş onay', 'sipariş tamamlandı', 'tebrikler'],
  },
  aliases: { sfSymbols: ['party.popper'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8, 8.4, 0.4],
          [15.6, 16, 0.4],
          [2.2, 21.8, 0.6],
        ],
        p,
      ),
    ],
    lines: [
      !p.sharp
        ? 'M13 9.6C15.4 8 15.4 5 13.4 3.2M15.4 11.4C17.2 9 19.2 8.6 20.9 9.5'
        : 'M13 9.6L15 6.4L13.4 3.2M15.4 11.4L18.2 9L21.6 9.6',
    ],
    solid: [circle(19.4, 4.6, 1.5), circle(19.6, 16, 1.5), circle(8.2, 3.8, 1.5)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'celebration', 'congratulations', 'confetti', 'party', 'party popper', 'order complete',
    'hooray', 'well done', 'success party', 'celebrate', 'cheers', 'we did it', 'happy new year',
    'you won', 'birthday bash', 'thanks for your order', 'colorful paper bits', 'hurray',
    'anniversary', 'festive', 'milestone reached', 'good news', 'wedding party',
  ],
  tr: [
    'kutlama', 'tebrikler', 'konfeti', 'parti', 'sipariş tamamlandı', 'başardın', 'hayırlı olsun',
    'kutlarım', 'parti patlatıcı', 'sürpriz kutlama', 'yaşasın', 'yay', 'bayram havası',
    'iş tamam kutlayalım', 'konfeti patlatıcı', 'sonunda oldu', 'oh be bitti', 'yaş günü',
    'mutlu yıllar', 'yıl dönümü', 'siparişiniz alındı teşekkürler', 'renkli kağıt parçaları',
    'düğün dernek', 'eğlence var', 'kazandınız', 'hadi hayırlısı', 'patlayınca kağıt saçan',
    'zafer', 'işlem başarılı sevinelim', 'yılbaşı', 'nice yıllara',
  ],
};

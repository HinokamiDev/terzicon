import { path } from '#draw';

export const about = {
  name: { en: 'Ticket', tr: 'Bilet' },
  topic: 'Travel',
  sectors: ['books', 'travel'],
  words: {
    en: ['event ticket', 'admission', 'concert', 'pass'],
    tr: ['etkinlik bileti', 'konser', 'giriş bileti', 'koçan'],
  },
  aliases: { sfSymbols: ['ticket'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 5],
          [12.8, 5, 0.3],
          [14.8, 7.4, { radius: 1.2 }],
          [16.8, 5, 0.3],
          [22, 5],
          [22, 19],
          [16.8, 19, 0.3],
          [14.8, 16.6, { radius: 1.2 }],
          [12.8, 19, 0.3],
          [2, 19],
        ],
        p,
      ),
    ],
    details: ['M14.8 9.4V10.8M14.8 13.2V14.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'reserve my seat', 'go to a concert', 'show it at the door', 'didnt get my ticket',
    'where are my tickets', 'entrance fee', 'box office', 'raffle ticket', 'museum entry',
    'festival pass', 'seat number', 'sold out', 'ticket', 'tickets', 'admission', 'entry pass',
    'event ticket', 'concert ticket', 'movie ticket', 'buy tickets', 'my tickets', 'voucher',
    'stub', 'admit one', 'booking',
  ],
  tr: [
    'yerimi ayırtmak istiyorum', 'konsere gitmek istiyorum', 'hangi koltuktayım',
    'kapıda gösterilen kağıt', 'içeri girmek için gereken', 'yırtılan kağıt', 'biletim gelmedi',
    'bilet iadesi', 'kaç para giriş', 'festival', 'müze girişi', 'müzekart', 'çekiliş bileti',
    'yer var mı', 'gişe', 'bilet', 'giriş bileti', 'etkinlik bileti', 'konser bileti',
    'sinema bileti', 'maç bileti', 'bilet al', 'biletlerim', 'davetiye', 'giriş kartı',
    'biniş bileti', 'koçanlı bilet', 'tiyatro', 'etkinliğe katılmak istiyorum', 'biletimi göster',
    'kupon',
  ],
};

import { circle } from '#draw';

export const about = {
  name: { en: 'Dot', tr: 'Nokta' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: { en: ['point', 'bullet', 'filled circle'], tr: ['benek', 'dolu daire', 'puan işareti'] },
};

export function draw() {
  return { solid: [circle(12, 12, 4)] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'small dot', 'black dot', 'single dot', 'solid circle', 'bullet point', 'unread dot',
    'status dot', 'indicator dot', 'one point', 'round spot', 'spot', 'tiny circle', 'center point',
    'presence indicator', 'brush size', 'record dot', 'dot in the middle', 'full stop',
    'period at the end', 'what ends a sentence', 'speck', 'polka dot', 'dot com',
    'you are here point', 'little round mark', 'carousel page dot', 'green when online',
    'new item marker', 'top of the letter i',
  ],
  tr: [
    'tek nokta', 'küçük yuvarlak', 'dolu yuvarlak', 'okunmadı noktası', 'durum noktası',
    'madde imi', 'madde işareti', 'ortadaki nokta', 'merkez noktası', 'küçük daire',
    'içi dolu daire', 'çevrimiçi noktası', 'yeni bildirim noktası', 'puntolu liste', 'nokta koy',
    'bir nokta', 'benek gibi', 'cümlenin sonundaki işaret', 'yazı bitince konan',
    'noktalama işareti', 'pıtırcık', 'benek benek', 'kalemin bıraktığı iz', 'siyah yuvarlacık',
    'kayıt noktası', 'i harfinin üstündeki', 'nokta kadar kalmış', 'slayt sayfa noktası',
    'seçili sayfa noktası', 'com dan önceki', 'üstünde yeşil yanıyor',
  ],
};

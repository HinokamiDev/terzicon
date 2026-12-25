import { circle } from '#draw';

export const about = {
  name: { en: 'Location', tr: 'Konum' },
  hint: { en: 'An address or a store on the map.', tr: 'Bir adres ya da mağaza noktası.' },
  topic: 'Stores and places',
  sectors: ['core'],
  words: {
    en: ['map pin', 'pin', 'address', 'place', 'marker', 'store locator'],
    tr: [
      'adres',
      'yer',
      'mağaza bul',
      'adreslerim',
      'en yakın mağaza',
      'en yakın şube',
      'mağazalar',
      'mağazalarımız',
      'servis noktası',
      'hizmet noktası',
    ],
  },
  aliases: { sfSymbols: ['mappin.and.ellipse', 'mappin'] },
};

export function draw(p, behindSign) {
  // With a sign the hole moves up a little, away from the corner that the sign opens.
  const hole = behindSign ? circle(11.4, 9.4, p.text ? 2.4 : 2.7) : circle(12, 10, 3);
  const pin =
    p.radius > 2 || behindSign
      ? 'M10.81 20.66L6.04 15.33A8 8 0 1 1 17.96 15.33L13.19 20.66A1.6 1.6 0 0 1 10.81 20.66z'
      : 'M12 22L6.04 15.33A8 8 0 1 1 17.96 15.33z';
  return { body: [pin], holes: [hole] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [ 'pin', 'location pin',
    'location', 'address', 'map pin', 'marker pin', 'place', 'find a store', 'show on map',
    'where are you', 'store locator', 'directions', 'map marker', 'pushpin', 'how do i get there',
    'near me', 'where is it', 'find us', 'take me there', 'upside down drop', 'current position',
    'whereabouts', 'which street', 'drop a pin', 'get directions', 'use my location', 'our address',
    'pinned map', 'marked location', 'saved places', 'we are here', 'meeting point', 'place on map',
    'destination', 'pinned',
  ],
  tr: [
    'konum', 'adres', 'yer', 'harita iğnesi', 'pin', 'konum iğnesi', 'mağaza bul',
    'haritada göster', 'nerede', 'neredesiniz', 'adresimiz', 'yol tarifi', 'teslimat adresi',
    'harita noktası', 'damla şeklinde işaret', 'en yakın şube', 'nasıl gelirim',
    'oraya nasıl giderim', 'bana en yakın', 'hangi mahallede', 'haritada nerede', 'semt',
    'ters damla', 'raptiye', 'nereye gelecek', 'evimin yeri', 'bulunduğum yer', 'çevremdekiler',
    'adres tarifi', 'yerimizi gör', 'mevki', 'kapı numarası sokak', 'buraya getirin',
    'haritada işaretli yer', 'iğneli harita', 'harita pini', 'işaretlenmiş konum', 'buradayız',
    'mekanın yeri', 'kayıtlı yerler', 'konumu işaretle', 'adres haritası', 'nerede olduğumuz',
    'buluşma noktası', 'haritaya iğne', 'gidilecek yer', 'harita üzerinde',
  ],
};

import { circle } from '#draw';

export const about = {
  name: { en: 'Wi-Fi', tr: 'Wi-Fi' },
  topic: 'Home and electronics',
  sectors: ['core'],
  words: {
    en: ['wireless', 'internet', 'network', 'hotspot', 'signal'],
    tr: ['wifi', 'kablosuz ağ', 'kablosuz internet', 'çekim gücü'],
  },
  aliases: { sfSymbols: ['wifi'] },
};

export function draw(p) {
  return {
    lines: ['M2.4 9.4A13.6 13.6 0 0 1 21.6 9.4', 'M5.8 13A8.8 8.8 0 0 1 18.2 13'].concat(
      p.simple ? [] : ['M9 16.4A4.3 4.3 0 0 1 15 16.4'],
    ),
    solid: [circle(12, 19.4, p.simple ? 1.9 : 1.5)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'whats the wifi password', 'does the hotel have wifi', 'no signal', 'internet not working',
    'connect to the internet', 'curved lines', 'fan shaped lines', 'no connection', 'wlan',
    'without mobile data', 'get online', 'reconnect', 'wireless', 'network', 'signal strength',
    'connect to network', 'free wifi', 'online', 'wireless network', 'connection status',
    'broadband', 'internet access', 'connectivity', 'cordless', 'access point', 'no cables',
    'wireless sign',
  ],
  tr: [
    'internet şifresi ne', 'wifi şifresi', 'otelde internet var mı', 'telefonum çekmiyor',
    'internet kesildi', 'paketim bitti', 'mobil veri kullanmadan', 'yelpaze gibi çizgiler',
    'üç kavisli çizgi', 'kafede internet', 'ağ bulunamadı', 'nete girmek istiyorum',
    'kablosuz bağlan', 'wifi', 'kablosuz internet', 'kablosuz ağ', 'internet bağlantısı',
    'internet var mı', 'şifresiz internet', 'sinyal gücü', 'çekim gücü', 'modem', 'ağa bağlan',
    'ücretsiz internet', 'yay şeklinde çizgiler', 'internetim yok', 'hotspot', 'bağlantı durumu',
    'internet', 'router', 'kablosuz', 'kablosuz bağlantı', 'ağ sinyali', 'kablo gerektirmez',
    'modem yayını', 'ağa bağlı', 'erişim noktası', 'geniş bant', 'ağ ayarları',
    'kablosuz kare işareti', 'internet hizmeti', 'kablosuz cihaz', 'çekiyor mu',
  ],
};

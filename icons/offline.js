import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Offline', tr: 'Çevrimdışı' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['no internet', 'no connection', 'wifi off', 'disconnected'],
    tr: ['internet yok', 'bağlantı koptu', 'kablosuz kapalı', 'ağ hatası'],
  },
  aliases: { sfSymbols: ['wifi.slash'] },
};

export function draw(p) {
  return {
    lines: [
      'M2.6 9.4A13.4 13.4 0 0 1 5.6 7.2M11 5.4A13.4 13.4 0 0 1 21.4 9.4',
      'M6 13.2A8.6 8.6 0 0 1 9 11.3M15.4 11.2A8.6 8.6 0 0 1 18 13.2',
      `M${round(4 + capInset(p) * 0.6)} ${round(2.8 + capInset(p) * 0.6)}L${round(20 - capInset(p) * 0.6)} ${round(21.2 - capInset(p) * 0.6)}`,
    ],
    solid: [circle(11.4, 18.6, 1.8)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'you are offline', 'internet is down', 'lost connection', 'crossed out wifi',
    'wifi not working', 'cant connect', 'network error', 'offline mode', 'works without internet',
    'check your connection', 'connection lost', 'unreachable', 'no network', 'retry connection',
    'page wont load', 'not connected', 'wifi with a slash', 'no service online', 'router is off',
  ],
  tr: [
    'internet kesildi', 'internetim yok', 'bağlantı yok', 'ağ bağlantısı kesildi',
    'üstü çizili kablosuz', 'çizik atılmış wifi', 'wifi çekmiyor', 'modem çalışmıyor',
    'sayfa açılmıyor', 'internete bağlanamıyorum', 'bağlanılamadı', 'ağ yok', 'çevrim dışı mod',
    'internetsiz kullan', 'internetsiz de çalışır', 'bağlantınızı kontrol edin',
    'tekrar bağlanmayı dene', 'hat düştü', 'bulut bağlantısı yok', 'sunucuya ulaşılamıyor',
    'kablosuz bağlantı koptu', 'offline mod', 'ağ kapalı', 'net gitti', 'bağlantısız',
    'senkron yapılamadı',
  ],
};

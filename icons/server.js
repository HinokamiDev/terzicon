import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Server', tr: 'Sunucu' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['hosting', 'data centre', 'server status', 'rack'],
    tr: ['barındırma', 'sunucu durumu', 'veri merkezi'],
  },
  aliases: { sfSymbols: ['server.rack'] },
};

export function draw(p) {
  return {
    body: [
      path(rect(2.4, 2.6, 19.2, 8.6), evenRadius(p, 2)),
      path(rect(2.4, 12.8, 19.2, 8.6), evenRadius(p, 2)),
    ],
    dots: [circle(6.9, 6.9, 1.2), circle(6.9, 17.1, 1.2)],
    details: ['M12.4 6.9H17.4', 'M12.4 17.1H17.4'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'web hosting', 'host', 'data center', 'server rack', 'backend', 'infrastructure', 'mainframe',
    'virtual server', 'vps', 'server down', 'server error', 'site is down', 'uptime',
    'where my site lives', 'stacked boxes with lights', 'cloud server', 'remote computer',
    'it infrastructure', 'system status', 'dedicated server',
  ],
  tr: [
    'barındırma hizmeti', 'web barındırma', 'site nerede duruyor', 'sitemi yayına almak istiyorum',
    'sunucu kirala', 'sanal sunucu', 'sunucu hatası', 'sunucuya bağlanılamıyor', 'site çöktü',
    'site açılmıyor', 'sunucu dolabı', 'üst üste kutular', 'ışıklı kutular', 'bilgi işlem odası',
    'altyapı', 'yedekleme sunucusu', 'ana makine', 'ana bilgisayar', 'sistem odası', 'arka uç',
    'kesintisiz çalışma', 'verilerim nerede tutuluyor', 'sunucu bakımı', 'uzak bilgisayar',
    'sistem durumu',
  ],
};

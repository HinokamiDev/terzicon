import { circle, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Router', tr: 'Modem' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['modem', 'internet box', 'network device', 'home internet'],
    tr: ['internet kutusu', 'ağ cihazı', 'yönlendirici', 'ev interneti'],
  },
  aliases: { sfSymbols: ['wifi.router'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(2, 13, 20, 8.4), p)],
    dots: [circle(6.6, 17.2, 1.2), circle(10.4, 17.2, 1.2)],
    details: ['M14 17.2H18.4'],
    lines: [
      'M17 13.4V9.2',
      'M14.4 7A3.7 3.7 0 0 1 19.6 7',
      ...(p.simple ? [] : [`M12 4.5A7.2 7.2 0 0 1 ${round(22 - half * 0.5)} 4.5`]),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'internet is down', 'slow internet', 'box with blinking lights', 'box with antennas',
    'where is my wifi password', 'get internet at home', 'isp', 'dsl', 'fibre broadband',
    'reset the router', 'internet plan', 'wifi box', 'wifi router', 'access point', 'network',
    'lan', 'wireless router', 'broadband', 'network device', 'restart router', 'home internet',
  ],
  tr: [
    'internet gelmiyor', 'internetim çok yavaş', 'ışıkları yanan kutu', 'duvardaki internet aleti',
    'evime internet bağlat', 'internet başvurusu', 'wifi şifresi nerede yazıyor',
    'telefoncunun verdiği kutu', 'adsl', 'vdsl', 'modem arızası', 'internet aboneliği',
    'altyapı sorgulama', 'evde wifi çekmiyor', 'taahhütlü internet', 'modem', 'router',
    'yönlendirici', 'kablosuz ağ', 'wifi cihazı', 'internet cihazı', 'antenli kutu modem',
    'internet bağlantısı', 'ağ cihazı', 'erişim noktası', 'internet çekmiyor',
    'modemi yeniden başlat', 'ev interneti', 'fiber internet', 'ağ ayarları', 'internet', 'hotspot',
  ],
};

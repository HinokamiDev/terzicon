import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Plug', tr: 'Fiş' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home', 'software'],
  words: {
    en: ['power plug', 'socket', 'plug in', 'plugin', 'connect'],
    tr: ['priz', 'elektrik fişi', 'prize tak', 'eklenti', 'bağlantı kur'],
  },
  aliases: { sfSymbols: ['powerplug'] },
};

/** Plugins, and plugging in. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [4.6, 7.6],
          [19.4, 7.6],
          [19.4, 11, 0.6],
          [15.4, 17, 1.4],
          [8.6, 17, 1.4],
          [4.6, 11, 0.6],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    lines: [
      `M8.8 7.6V${round(2 + capInset(p))}M15.2 7.6V${round(2 + capInset(p))}`,
      `M12 17V${round(22 - capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'integrations', 'connect apps', 'connect your account', 'add extension', 'disconnected',
    'connection lost', 'mains power', 'two prong plug', 'power supply', 'plug and play',
    'wall plug', 'electric appliance', 'plug', 'power plug', 'socket', 'outlet', 'electricity',
    'power', 'plug in', 'charger', 'cord', 'integration', 'unplugged', 'adapter',
  ],
  tr: [
    'elektriğe bağla', 'iki uçlu fiş', 'elektrikli', 'çekilmiş fiş', 'uygulamaları bağla',
    'hesabını bağla', 'telefonun şarjı bitti', 'şarj aleti nerede', 'elektrik gitti',
    'bağlantı kesildi', 'dış uygulama ekle', 'tak çalıştır', 'modül ekle', 'fişe tak', 'fiş',
    'elektrik fişi', 'priz', 'şarja tak', 'prize tak', 'güç kaynağı', 'elektrik', 'kablo',
    'adaptör', 'bağlı değil', 'eklenti', 'entegrasyon', 'cereyan', 'prize takılı',
    'elektrik bağlantısı',
  ],
};

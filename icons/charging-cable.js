import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Charging cable', tr: 'Şarj kablosu' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['charger', 'usb cable', 'phone charger', 'usb c'],
    tr: ['şarj aleti', 'usb kablo', 'telefon şarjı', 'type c'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(3.4, 6.4, 9.2, 8), evenRadius(p, 2))],
    solid: [path(rect(5.4, 2, 5.2, 5), evenRadius(p, 0.8))],
    lines: [`M8 14.4V15.8A5 5 0 0 0 18 15.8V${round(3 + capInset(p))}`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'charging cord', 'charge my phone', 'my battery is low', 'plug in to charge', 'got a charger',
    'fast charging', 'power adapter', 'data cable', 'sync cable', 'connector cable',
    'wire with plug', 'cord', 'lead', 'type c cable', 'usb plug', 'cable included',
    'cable in the box', 'spare cable', 'cable accessories', 'connect to computer', 'charging wire',
  ],
  tr: [
    'şarj kordonu', 'şarj ipi', 'kablo', 'fişli kablo', 'ucu olan kablo', 'telefona takılan ip',
    'pilim bitiyor', 'şarjım azaldı', 'şarj etmem lazım', 'şarja tak', 'şarj aletin var mı',
    'hızlı şarj', 'şarj adaptörü', 'priz başlığı', 'veri kablosu', 'data kablosu',
    'bağlantı kablosu', 'usb girişli', 'c tipi', 'kutudan şarj çıkıyor mu', 'kutu içeriği kablo',
    'yedek kablo', 'kablo aksesuarları', 'bilgisayara bağlama kablosu', 'dolanmış kablo',
    'şarj soketi ucu',
  ],
};

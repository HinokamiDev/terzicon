import { circle } from '#draw';

export const about = {
  name: { en: 'Temperature', tr: 'Sıcaklık' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home', 'automotive', 'health'],
  words: { en: ['heat', 'thermometer'], tr: ['ısı', 'termometre', 'ısı dağılımı'] },
  aliases: { sfSymbols: ['thermometer.medium'] },
};

export function draw(p) {
  return {
    body: [
      p.sharp
        ? 'M8.4 12.2V2H15.6V12.2A5.5 5.5 0 1 1 8.4 12.2z'
        : 'M8.4 12.2V5.6A3.6 3.6 0 0 1 15.6 5.6V12.2A5.5 5.5 0 1 1 8.4 12.2z',
    ],
    details: ['M12 7.6V16'],
    dots: [circle(12, 16.6, 1.9)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'temperature', 'thermometer', 'heat', 'degrees', 'celsius', 'fahrenheit', 'weather temperature',
    'thermal', 'how hot', 'temperature setting', 'overheating', 'warmth', 'im cold', 'its boiling',
    'do i have a fever', 'mercury glass tube', 'heat level', 'wash at what degrees', 'room warmth',
    'getting hot', 'weather today', 'freezing point', 'thermostat', 'running hot',
  ],
  tr: [
    'sıcaklık', 'termometre', 'ısı', 'derece', 'hava durumu', 'sıcak mı soğuk mu', 'ateş ölçer',
    'sıcaklık ayarı', 'ısı ölçer', 'kaç derece', 'santigrat', 'ısı dağılımı', 'motor harareti',
    'hararet', 'üşüyorum', 'çok sıcak oldu', 'ateşim var', 'kaç derece yıkanır', 'cıvalı alet',
    'hava kaç derece', 'ısınıyor', 'ısı ayarla', 'oda ısısı', 'soğukluk', 'dereceyi yükselt',
    'ateşimi ölçeceğim', 'sıcak soğuk göstergesi', 'termal', 'iklim', 'donma noktası',
  ],
};

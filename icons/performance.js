import { circle, round } from '#draw';

export const about = {
  name: { en: 'Performance', tr: 'Performans' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['speed', 'speedometer', 'gauge', 'sport mode'],
    tr: ['hız göstergesi', 'sport mod', 'hız'],
  },
  aliases: { sfSymbols: ['gauge.with.needle', 'gauge.with.dots.needle.67percent'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const r = 10 - half;
  const a = round(12 - r * 0.866);
  const b = round(12 + r * 0.866);
  const y = round(13.4 + r * 0.5);
  return {
    lines: [`M${a} ${y}A${round(r)} ${round(r)} 0 1 1 ${b} ${y}`, 'M12 13.4L16.4 8.2'],
    solid: [circle(12, 13.4, 1.9)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'performance', 'speedometer', 'speed', 'gauge', 'sport mode', 'acceleration', 'fast', 'power',
    'tachometer', 'horsepower', 'meter dial', 'top speed', 'velocity', 'zero to sixty',
    'how fast does it go', 'needle on a dial', 'torque', 'feel the power', 'quick off the line',
    'rev counter', 'max speed', 'too slow', 'page speed', 'engine output', 'put your foot down',
    'playback speed',
  ],
  tr: [
    'hız göstergesi', 'hız', 'performans', 'hızlı', 'sport mod', 'kilometre saati',
    'ibreli kadran', 'beygir gücü', 'hızlanma', 'sürat', 'güçlü motor', 'ne kadar hızlı',
    'ivmelenme', 'devir saati', 'kaç basıyor', 'sıfırdan yüze kaç saniye', 'gaza basınca uçuyor',
    'kaç beygir', 'tork', 'son sürat', 'çok yavaş kaldı', 'ibre sona dayandı', 'azami hız',
    'takometre', 'site hızı', 'tez canlı motor', 'çabuk hızlanan', 'adrenalin', 'hız ibresi',
    'kapasitesini gör', 'oynatma hızı', 'çalma hızı',
  ],
};

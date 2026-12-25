import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Smoke detector', tr: 'Duman dedektörü' },
  topic: 'Home and electronics',
  sectors: ['home', 'electronics'],
  words: {
    en: ['smoke alarm', 'fire alarm', 'smoke sensor'],
    tr: ['duman alarmı', 'yangın alarmı', 'duman sensörü'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    body: ['M4 3H20C20 8.4 17 11 12 11S4 8.4 4 3z'],
    lines: [
      `M${round(2 + c)} ${round(2 + p.weight / 2)}H${round(22 - c)}`,
      // Smoke that rises to the detector.
      ...[7, 12, 17].map(
        (x) => `M${x} ${round(22 - c)}C${x - 2} 19.8 ${x + 2} 17.4 ${x} ${round(14 + c)}`,
      ),
    ],
    dots: [circle(12, 7, 1.2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fire detector', 'early warning', 'smart home sensor', 'smoke detected', 'ceiling detector',
    'alarm on the ceiling', 'beeping on the ceiling', 'carbon monoxide', 'home safety',
    'low battery beep', 'smells like burning', 'gas alarm', 'detects smoke', 'fire warning',
    'no smoking room', 'alarm keeps beeping', 'thing beeping on the ceiling',
    'round white ceiling thing', 'burnt the toast', 'replace the battery', 'goes off when cooking',
    'fire safety system', 'co alarm', 'heat detector', 'fire drill', 'install fire alarms',
    'no smoking in hotel', 'chirping',
  ],
  tr: [
    'yangın dedektörü', 'yangın uyarısı', 'tavan sensörü', 'duman algılayıcı', 'alarm çalıyor',
    'akıllı ev sensörü', 'yangın ihbarı', 'duman algılandı', 'erken uyarı', 'tavandaki alarm',
    'yanık kokusu', 'karbonmonoksit alarmı', 'gaz alarmı', 'dumanı algılayan', 'tavanda öten cihaz',
    'ev güvenliği', 'pili bitti ötüyor', 'yangın sensörü', 'tavandaki öten şey',
    'durduk yere ötüyor', 'mutfakta yemek yanınca öten', 'yemeği yaktım alarm çaldı',
    'tavandaki yuvarlak beyaz kapak', 'sigara içince öter', 'otelde sigara içilmez', 'dedektör',
    'duman dedektörü montajı', 'yangın algılama sistemi', 'optik dedektör', 'ısı dedektörü',
    'soba zehirlenmesi', 'yangın tatbikatı', 'pilini değiştir', 'mavi ışık yanan tavan',
  ],
};

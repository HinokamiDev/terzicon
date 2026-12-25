import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Battery', tr: 'Batarya' },
  hint: { en: 'The battery itself.', tr: 'Bataryanın kendisi.' },
  topic: 'Fuel and energy',
  sectors: ['electronics', 'automotive'],
  words: { en: [], tr: ['pil', 'uzun ömür', 'batarya sağlığı'] },
  aliases: { sfSymbols: ['battery.100percent', 'battery.100'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 6, 17.4, 12), p)],
    solid: [
      path(
        [
          [20.6, 9.6, 0],
          [22, 9.6],
          [22, 14.4],
          [20.6, 14.4, 0],
        ],
        maxRadius(p, 0.9),
      ),
    ],
    details: ['M6.7 10.2V13.8M10.7 10.2V13.8M14.7 10.2V13.8'],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'battery', 'battery level', 'battery life', 'power cell', 'charge level', 'battery health',
    'battery status', 'capacity', 'accumulator', 'low battery', 'full battery', 'cell',
    'running out of power', 'how long does it last', 'percent left', 'dies too fast', 'power left',
    'stores electricity', 'battery replacement', 'aa cell', 'all day power', 'remaining range',
    'juice left', 'power pack', 'battery low', 'drained', 'low power', 'charge now',
    'dying battery', 'red battery', 'tired', 'energy low', 'power warning', 'almost dead',
  ],
  tr: [
    'batarya', 'pil', 'batarya sağlığı', 'pil ömrü', 'akü', 'şarj seviyesi', 'kalan şarj',
    'pil durumu', 'uzun pil ömrü', 'şarjım ne kadar', 'batarya kapasitesi', 'yatay pil', 'dolu pil',
    'şarjım bitiyor', 'telefonumun gücü azaldı', 'çabuk bitiyor', 'gün boyu yeter mi',
    'kaç saat dayanır', 'elektriği depolayan parça', 'yüzde kaç kaldı', 'akümülatör', 'kalem pil',
    'enerji deposu', 'dolu mu boş mu', 'menzilim ne kadar kaldı', 'pil değişimi', 'güç kaynağı',
    'şarjı çok dayanan', 'şarj yüzdesi', 'bataryam şişti', 'düşük pil', 'pil bitiyor', 'şarjım az',
    'az şarj', 'batarya zayıf', 'kırmızı pil', 'şarja tak', 'kapanmak üzere', 'enerjim kalmadı',
    'yorgunum', 'güç azaldı', 'pil uyarısı', 'düşük batarya', 'pil seviyesi düşük',
  ],
};

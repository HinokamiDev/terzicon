import { circle, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Step counter', tr: 'Adımsayar' },
  topic: 'Health',
  sectors: ['fashion', 'health'],
  words: {
    en: ['pedometer', 'daily steps', 'step tracker', 'walk and earn'],
    tr: ['adım say', 'günlük adım', 'yürü kazan', 'yürüyüş uygulaması'],
  },
};

export function draw(p) {
  const r = round(10 - p.weight / 2);
  const q = round(r * 0.7071);
  return {
    lines: [`M12 ${round(12 - r)}A${r} ${r} 0 1 1 ${round(12 - q)} ${round(12 - q)}`],
    solid: [
      ellipse(1.95, 3, -8, 9.2, 9.6),
      circle(9.8, 14.8, 1.5),
      ellipse(1.95, 3, 8, 14.8, 11.8),
      circle(14.2, 17, 1.5),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'step count', 'steps today', 'how many steps', 'ten thousand steps', 'walking tracker',
    'activity tracker', 'movement tracking', 'footsteps', 'footprints', 'steps to rewards',
    'step goal', 'step challenge', 'distance walked', 'daily activity', 'fitness walking',
    'count my steps', 'walk to win', 'steps history', 'move more',
  ],
  tr: [
    'adım sayacı', 'adımölçer', 'kaç adım attım', 'adımlarım', 'günlük hedef adım', 'on bin adım',
    'ne kadar yürüdüm', 'yürüyüş takibi', 'hareket takibi', 'yürüdükçe puan', 'adımla para kazan',
    'adım yarışması', 'adım hedefi', 'aktivite ölçer', 'yürüyüş mesafesi', 'yürüme sayacı',
    'ayak izi takibi', 'ayak izleri', 'yürüyen ayaklar', 'spor takibi', 'bugünkü hareketim',
    'sağlıklı yaşam yürüyüşü', 'yürü ödül al', 'adım geçmişi', 'yakılan kalori yürüyerek',
  ],
};

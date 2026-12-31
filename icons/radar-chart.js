import { around, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Radar chart', tr: 'Radar grafik' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['spider chart', 'web chart', 'star plot', 'skill chart'],
    tr: ['örümcek ağı grafiği', 'yıldız grafik', 'yetenek grafiği', 'ağ grafiği'],
  },
};

export function draw(p) {
  const at = (r, angle) => [round(12 + r * Math.cos(angle)), round(12.9 + r * Math.sin(angle))];
  const reach = [5.6, 3.6, 5.2, 3.4, 5];
  const angles = around(5, (angle) => angle);
  const edge = 11 - p.weight * 0.45;
  const shape = path(
    angles.map((angle, i) => at(reach[i], angle)),
    evenRadius(p, 0.5),
  );
  const web = path(
    angles.map((angle) => at(edge, angle)),
    evenRadius(p, 1.4),
  );
  const points = angles.map((angle, i) => circle(...at(reach[i], angle), p.simple ? 1.5 : 1.6));
  // The web is empty so the measured points stand out. Spokes made it look like a football.
  return { fineLines: [web, shape], solid: points };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'player stats', 'skill profile', 'strengths and weaknesses', 'compare on many axes',
    'five axis chart', 'polygon chart', 'spider graph', 'competence map', 'character stats',
    'product comparison graph', 'chart shaped like a web', 'scores in five areas', 'ability graph',
    'kiviat diagram', 'performance profile', 'team skills', 'pentagon graph', 'fifa player card',
    'speed power passing', 'personality test result', 'employee evaluation', 'taste profile',
    'hexagon stats', 'uneven shape in web', 'compare attributes', 'rpg stats',
  ],
  tr: [
    'oyuncu istatistikleri', 'güçlü ve zayıf yönler', 'beceri profili', 'yetkinlik haritası',
    'çok eksenli grafik', 'beşgen grafik', 'karakter özellikleri', 'oyuncu gücü', 'beş alanda puan',
    'örümcek grafiği', 'performans profili', 'ağ şeklinde grafik', 'yetkinlik grafiği',
    'özellik karşılaştırma grafiği', 'takımın becerileri', 'futbolcu özellikleri',
    'beş köşeli grafik', 'pes oyuncu kartı', 'fifa oyuncu özellikleri', 'hız güç şut pas',
    'ağ gibi çizgiler', 'köşeleri puanlı şekil', 'özellikleri kıyasla', 'kişilik testi sonucu',
    'çalışan değerlendirmesi', 'parfüm notaları', 'kahve tat profili', 'altıgen grafik',
    'çok yönlü karşılaştırma', 'güçlü yönlerim',
  ],
};

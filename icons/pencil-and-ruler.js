import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Pencil and ruler', tr: 'Kalem ve cetvel' },
  topic: 'Software and work',
  sectors: ['software', 'education', 'home'],
  words: {
    en: ['design tools', 'drafting tools', 'ruler and pencil'],
    tr: ['cetvel ve kalem', 'çizim takımı', 'tasarım gereçleri'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(2, 2, 8.6, 20, 0.6), evenRadius(p, 1.6)),
      path(
        [
          [14, 2, 0.8],
          [21.4, 2, 0.8],
          [21.4, 15.6, 0.2],
          [17.7, 22, 0.3],
          [14, 15.6, 0.2],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: [...(p.simple ? [8.4, 15.6] : [7, 12, 17]).map((y) => `M7 ${y}H9.6`), 'M14 6.6H21.4'],
    cutouts: [...(p.simple ? [8.4, 15.6] : [7, 12, 17]).map((y) => `M7 ${y}H12`), 'M13 6.6H22.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pen and paper work', 'design and planning', 'draw to scale', 'draft a plan', 'interior design',
    'custom design', 'design service', 'sketch and measure', 'geometry class', 'design phase',
    'made to measure', 'drafting', 'blueprint', 'craft project', 'school supplies',
    'crossed pencil ruler', 'architecture', 'measure and draw', 'stationery', 'technical drawing',
    'blueprint work', 'ui design',
  ],
  tr: [
    'çizim malzemeleri', 'plan çizmek', 'tasarım aşaması', 'ölçülü çizim', 'ölçülendirme',
    'iç mimar', 'özel tasarım', 'tasarım hizmeti', 'ölç ve çiz', 'geometri dersi', 'ölçüp biçmek',
    'ölçüye göre üretim', 'proje çizimi', 'kroki', 'okul alışverişi', 'çapraz duran kalem cetvel',
    'tasarım', 'teknik resim', 'mimar çizimi', 'okul malzemeleri', 'kırtasiye', 'ölçüp çizmek',
    'çizim yapmak', 'taslak hazırlamak', 'geometri malzemesi', 'tasarımcı', 'mimarlık',
    'arayüz tasarımı',
  ],
};

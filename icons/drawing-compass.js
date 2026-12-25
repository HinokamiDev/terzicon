import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Drawing compass', tr: 'Pergel' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['geometry', 'draw a circle', 'technical drawing', 'architecture'],
    tr: ['geometri', 'daire çiz', 'teknik çizim', 'mimarlık'],
  },
};

export function draw(p) {
  return {
    solid: [circle(12, 4.4, 2.4)],
    lines: [
      `M11 6.4L${round(5 + capInset(p) * 0.3)} ${round(22 - capInset(p))}M13 6.4L${round(19 - capInset(p) * 0.3)} ${round(22 - capInset(p))}`,
      'M4 12.6A10.4 10.4 0 0 0 20 12.6',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'compasses', 'divider tool', 'circle drawing tool', 'two legged tool', 'draw a perfect circle',
    'math set', 'school supplies', 'stationery', 'drafting tool', 'engineering drawing',
    'architect tool', 'set the radius', 'precision', 'design tools', 'needle and pencil',
    'geometry class', 'blueprint work', 'caliper legs', 'inverted v tool', 'measure and draw',
  ],
  tr: [
    'pergel takımı', 'yuvarlak çizme aleti', 'iki bacaklı çizim aleti', 'sivri uçlu kalemli alet',
    'çember çizmek', 'yarıçap ayarla', 'matematik dersi', 'geometri seti', 'okul malzemesi',
    'kırtasiye', 'mimar aleti', 'mühendislik çizimi', 'hassas ölçü', 'tasarım araçları',
    'iğneli kalem', 'tam yuvarlak nasıl çizilir', 'çizim takımı', 'teknik resim dersi',
    'ters v şeklinde alet', 'planlama ve tasarım', 'ölçekli çizim', 'açıölçer yanındaki alet',
    'daire aracı', 'proje çizimi', 'mason pergeli', 'pergelle ölçmek',
  ],
};

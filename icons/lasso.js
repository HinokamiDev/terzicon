import { capInset, circle, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Lasso', tr: 'Kement seçimi' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['lasso tool', 'freehand selection', 'rope loop'],
    tr: ['kement', 'kement aracı', 'serbest seçim'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    // The loop, the knot that holds it and the loose end of the rope.
    lines: [
      ellipse(round(10 - half), round(6.4 - half), 0, 12, 8.4),
      `M5.6 14.6C5.4 18.8 8 ${round(22 - half)} ${round(14 - capInset(p))} ${round(22 - half)}`,
    ],
    solid: [circle(5.8, 13.8, 2.5)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'select by drawing', 'free select', 'select an area', 'draw around it', 'circle to select',
    'selection tool', 'irregular selection', 'cowboy rope', 'lariat', 'loop of rope', 'noose',
    'catch with a rope', 'select part of a photo', 'hand drawn selection', 'cut out a person',
    'select multiple objects', 'marquee', 'rodeo', 'cut someone from picture', 'rope with a loop',
    'wild west', 'throw a rope', 'circle it with finger', 'photoshop select', 'trace around object',
    'wrangler', 'roundup', 'loose selection', 'rope trick',
  ],
  tr: [
    'elle seçim', 'etrafını çizerek seç', 'çizerek seç', 'seçim aracı', 'bölge seç', 'alan seç',
    'düzensiz seçim', 'ip halkası', 'kovboy ipi', 'kovboy kementi', 'halat', 'ilmek',
    'fotoğrafın bir kısmını seç', 'kişiyi seçip kes', 'çevreleyerek seç', 'birden fazla nesne seç',
    'kement at', 'serbest el seçimi', 'dekupe', 'fotoğraftan birini kesmek',
    'etrafını parmakla çevir', 'kalemle çember içine al', 'ucu halka ip', 'at yakalama ipi',
    'sığır yakalayan ip', 'halkalı ip atmak', 'laso', 'kement atan kovboy', 'vahşi batı',
    'photoshop seçme', 'arka planı ayırmak için seç', 'serbest çizimle işaretle',
    'yuvarlak içine alıp ara', 'ipten düğüm', 'tuzak ipi',
  ],
};

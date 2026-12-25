import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Presentation', tr: 'Sunum' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['slides', 'meeting', 'pitch', 'whiteboard'],
    tr: ['slayt', 'toplantı', 'eğitim sunumu', 'tahta'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3.4, 4, 0],
          [20.6, 4, 0],
          [20.6, 15.8],
          [3.4, 15.8],
        ],
        evenRadius(p, 2),
      ),
    ],
    lines: [
      `M${round(2 + capInset(p))} ${round(2 + p.weight / 2)}H${round(22 - capInset(p))}`,
      'M12 15.8V17.4',
      `M12 17.2L${round(8 + capInset(p) * 0.3)} ${round(22 - capInset(p))}M12 17.2L${round(16 - capInset(p) * 0.3)} ${round(22 - capInset(p))}`,
    ],
    details: ['M8.2 12.4V10.4M12 12.4V7.4M15.8 12.4V9'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'explain to my boss', 'talk in front of people', 'show in class', 'board on legs',
    'screen on a stand', 'lecture', 'briefing', 'workshop', 'training session',
    'company profile deck', 'speaker', 'product demo', 'presentation', 'slides', 'slideshow',
    'deck', 'whiteboard', 'projector screen', 'meeting', 'keynote talk', 'present', 'seminar',
    'pitch', 'flip chart',
  ],
  tr: [
    'patrona anlatacağım', 'sınıfta anlatmak', 'ekranda göstererek anlatma', 'ayaklı perde',
    'perdede grafik', 'müşteriye teklif anlatmak', 'ders anlatımı', 'eğitim al', 'brifing',
    'slaytları indir', 'şirket tanıtımı', 'tanıtım dosyası', 'konuşmacı', 'ürün demosu', 'atölye',
    'sunum', 'slayt', 'slayt gösterisi', 'sunum tahtası', 'projeksiyon perdesi', 'beyaz tahta',
    'toplantı', 'seminer', 'anlatım', 'sunum yap', 'konferans', 'eğitim sunumu', 'ayaklı tahta',
    'webinar',
  ],
};

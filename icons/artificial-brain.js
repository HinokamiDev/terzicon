import { circle } from '#draw';

export const about = {
  name: { en: 'Artificial brain', tr: 'Yapay beyin' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['brain circuit', 'machine learning', 'neural network', 'ai brain', 'deep learning'],
    tr: ['makine öğrenmesi', 'sinir ağı', 'dijital beyin', 'derin öğrenme'],
  },
};

export function draw(p) {
  return {
    // Left half of the brain, cut flat along the middle.
    body: [
      'M12.2 3H9.2A3.7 3.7 0 0 0 5.6 5.8A3.9 3.9 0 0 0 2.8 11.2A4.1 4.1 0 0 0 4.4 17A4.3 4.3 0 0 0 8.6 21H12.2A0.8 0.8 0 0 0 13 20.2V3.8A0.8 0.8 0 0 0 12.2 3z',
    ],
    details: p.simple ? [] : ['M9.2 8.6C9.2 10.2 8 11 6.4 11', 'M9 16C9 14.8 8.2 14.2 7 14.2'],
    lines: ['M12 7.8H15.6L18 5.4', 'M12 12H19', 'M12 16.2H15.6L18 18.6'],
    solid: [circle(18.7, 4.7, 2), circle(20, 12, 2), circle(18.7, 19.3, 2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'brain circuit', 'circuit brain', 'machine learning', 'neural network', 'deep learning',
    'ai model', 'train a model', 'language model', 'thinking machine', 'digital brain',
    'half brain half circuit', 'brain with circuits', 'cognitive computing', 'smart algorithm',
    'reasoning model', 'computer that thinks', 'cybernetic brain', 'machine intelligence',
    'data science', 'ai research', 'how the ai thinks', 'how do computers learn',
    'can machines think', 'brain made of wires', 'llm', 'ai solutions', 'ai course', 'agi',
    'neural net', 'self learning system', 'wired brain', 'deep thinking mode',
  ],
  tr: [
    'makine öğrenmesi', 'sinir ağı', 'derin öğrenme', 'yapay zekâ modeli', 'model eğitme',
    'dil modeli', 'düşünen makine', 'dijital beyin', 'yarısı beyin yarısı devre', 'devreli beyin',
    'akıllı algoritma', 'bilgisayar beyni', 'elektronik beyin', 'veri bilimi',
    'yapay zekâ nasıl düşünüyor', 'akıl yürütme', 'robotun beyni', 'öğrenen yazılım',
    'beyin ve çip', 'bilgisayar nasıl öğreniyor', 'makineler düşünür mü',
    'içinde devreler olan kafa', 'çipli beyin', 'ay ay', 'ey ay', 'yapay sinir ağları',
    'kendi kendine öğrenen', 'yapay zekâ eğitimi', 'yapay zekâ çözümlerimiz', 'algoritma kursu',
    'bilişsel', 'insan beynini taklit eden', 'akıllı sistemler',
  ],
};

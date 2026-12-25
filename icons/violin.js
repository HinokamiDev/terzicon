import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Violin', tr: 'Keman' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['fiddle', 'string instrument', 'classical music'],
    tr: ['yaylı çalgı', 'keman yayı', 'klasik müzik'],
  },
};

/** Pointed waist and a bow at its side; the guitar is round and has no bow. */
export function draw(p) {
  const c = capInset(p);
  return {
    body: [
      'M8.4 7.8C11.2 7.8 13.4 9.2 13.4 11.6L14 13C12.4 13.4 12.4 15.6 14.2 16L14.6 17.8C14.6 20.6 12 22 8.4 22C4.8 22 2.2 20.6 2.2 17.8L2.6 16C4.4 15.6 4.4 13.4 2.8 13L3.4 11.6C3.4 9.2 5.6 7.8 8.4 7.8z',
    ],
    lines: ['M8.4 12.6V4', `M20.4 ${round(2 + c)}V${round(22 - c)}`],
    solid: [
      path(rect(6.4, 2, 4, 3.2), evenRadius(p, 1.4)),
      path(rect(17.4, 16, 2.8, 3.6), evenRadius(p, 0.6)),
    ],
    details: p.simple ? ['M8.4 12V18'] : ['M6.4 15.8V17.6M10.4 15.8V17.6'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'violin', 'fiddle', 'string instrument', 'bow instrument', 'classical music', 'orchestra',
    'violinist', 'violin lessons', 'viola', 'symphony', 'play violin', 'strings section',
    'violin bow', 'concert hall', 'philharmonic', 'string quartet', 'cello', 'chamber music',
    'held under the chin', 'learn the violin', 'broken string', 'rosin', 'stradivarius',
    'wedding string music', 'music school', 'four strings and a bow', 'fiddler', 'violin teacher',
    'chin rest', 'wooden string instrument',
  ],
  tr: [
    'keman', 'yaylı çalgı', 'keman yayı', 'klasik müzik', 'orkestra kemanı', 'keman çalmak',
    'keman dersi', 'viyola', 'konservatuvar', 'duygusal fon müziği', 'yaylılar', 'kemancı',
    'müzik aleti keman', 'senfoni', 'keman kursu', 'filarmoni', 'oda müziği', 'konser salonu',
    'çello', 'çenenin altına konan çalgı', 'gıy gıy çalan', 'kemane', 'yay ve dört tel', 'reçine',
    'keman teli koptu', 'kemençe', 'düğünde çalan yaylılar', 'müzik okulu',
    'keman öğrenmek istiyorum', 'akort burgusu', 'vayolin', 'romantik akşam müziği',
    'çocuğuma keman hocası', 'telli ahşap çalgı',
  ],
};

import { capInset, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Trombone', tr: 'Trombon' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['brass instrument', 'slide trombone', 'horn section'],
    tr: ['sürgülü çalgı', 'bakır üflemeli', 'nefesli çalgı'],
  },
};

/** The long slide reaches far past the bell; that is what the trumpet does not have. */
export function draw(p) {
  const half = p.weight / 2;
  const c = capInset(p);
  const lean = (data) => rotatePath(data, -45);
  return {
    lines: [
      'M9 5.8L6.7 5.8A3.6 3.6 0 0 0 6.7 13L18.8 13A2.3 2.3 0 0 1 18.8 17.6L6.6 17.6',
      'M10.6 13L10.6 17.6',
      `M5.6 ${round(15.3 + c)}L5.6 ${round(19.9 - c)}`,
    ].map(lean),
    solid: [
      lean(
        `M7.6 ${round(5.8 - half)}C11.2 ${round(5.8 - half)} 12.8 3.8 13.6 1.2L15.6 1.2L15.6 10.4L13.6 10.4C12.8 7.8 11.2 ${round(5.8 + half)} 7.6 ${round(5.8 + half)}z`,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'trombone', 'brass', 'slide trombone', 'brass band', 'horn section', 'sad trombone',
    'bass trombone', 'trombonist', 'sliding horn', 'fail sound', 'ska band', 'big band',
    'play trombone', 'long brass horn', 'moving slide instrument', 'wah wah wah', 'you lose sound',
    'long sliding tube', 'marching band brass', 'u shaped slide', 'slide in and out',
    'shiny brass tube', 'pull and push horn', 'jazz slide',
  ],
  tr: [
    'trombon', 'bakır üflemeli', 'sürgülü çalgı', 'caz topluluğu', 'hüzünlü ses', 'trombon çalmak',
    'kayar borulu çalgı', 'bando takımı', 'trombon dersi', 'trombon sanatçısı', 'uzun boru çalgı',
    'pirinç nefesli', 'ileri geri çekilen boru', 'büyük caz orkestrası', 'kolu ileri geri çalınan',
    'uzatılıp kısalan boru', 'sürgüsü olan çalgı', 'u şeklinde kayan boru', 'bandoda uzun olan',
    'wah wah wah sesi', 'kaybettin sesi', 'altın renkli uzun boru', 'mızıka takımı',
    'sürgülü üflemeli', 'okul bandosu', 'tromboncu', 'başarısız oldun sesi',
    'kolu kayan bando çalgısı',
  ],
};

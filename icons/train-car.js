import { capInset, circle, evenRadius, ground, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Train car', tr: 'Vagon' },
  topic: 'Travel',
  sectors: ['travel', 'logistics'],
  words: {
    en: ['railway carriage', 'railcar', 'wagon', 'coach'],
    tr: ['tren vagonu', 'yolcu vagonu', 'yemekli vagon'],
  },
};

/** One car on its rail, with a coupler at both ends and wheels in pairs. */
export function draw(p) {
  const c = capInset(p);
  const wide = p.simple ? 2 : 2.4;
  return {
    body: [
      path(
        [
          [3.6, 3],
          [20.4, 3],
          [20.4, 15.4, 0.4],
          [3.6, 15.4, 0.4],
        ],
        evenRadius(p, 2.6),
      ),
    ],
    dots: [8.2, 12, 15.8].map((x) => path(rect(x - wide / 2, 6.6, wide, 3.8), noRadius(p))),
    lines: [`M${round(1.6 + c)} 13.6H4M20 13.6H${round(22.4 - c)}`, ground(p)],
    solid: [6, 9.8, 14.2, 18].map((x) => circle(x, 16.6, p.simple ? 1.4 : 1.6)),
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'train car', 'railway carriage', 'railcar', 'rail car', 'passenger car', 'train wagon',
    'carriage', 'sleeping car', 'dining car', 'coach number', 'carriage number', 'which carriage',
    'choose a carriage', 'quiet car', 'rolling stock', 'train coach', 'first class carriage',
    'wagon', 'part of a train', 'pulled by locomotive', 'seat on a train', 'train compartment',
    'economy coach', 'windowed wagon on rails', 'one piece of train', 'railroad wagon',
    'orient express', 'car number on ticket',
  ],
  tr: [
    'vagon', 'tren vagonu', 'yolcu vagonu', 'yemekli vagon', 'yataklı vagon', 'vagon seç',
    'vagon numarası', 'kaçıncı vagon', 'pulman vagon', 'kuşetli vagon', 'sessiz vagon', 'tek vagon',
    'vagon değiştir', 'vagon planı', 'trenin arka vagonu', 'birinci sınıf vagon', 'demiryolu aracı',
    'trenin bir parçası', 'trenin bölümü', 'vagonda koltuk seç', 'tcdd bilet', 'yht vagonu',
    'kaç numaralı vagon', 'trene bağlanan', 'raylarda giden kutu', 'pencereli tren parçası',
    'business vagon', 'ekonomi vagon', 'doğu ekspresi', 'lokomotifin arkasındaki', 'vagonlar',
  ],
};

import { capInset, evenRadius, noRadius, path, rect, rotatePoints, round } from '#draw';

export const about = {
  name: { en: 'Slice', tr: 'Dilimle' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['slice tool', 'craft knife', 'utility knife'],
    tr: ['dilimleme aracı', 'maket bıçağı', 'falçata'],
  },
};

export function draw(p) {
  const y = round(21.4 - p.weight / 2);
  const dash = (from, to) => `M${round(from + capInset(p))} ${y}H${round(to - capInset(p))}`;
  const place = (points) => rotatePoints(points, 45).map(([x, y, corner]) => [x - 1, y, corner]);
  return {
    // A craft knife with its blade out, and the line it cuts along.
    body: [path(place(rect(8.2, 0.2, 7.6, 13.4)), evenRadius(p, 1.8))],
    solid: [
      path(
        place([
          [9.6, 13],
          [14.4, 13],
          [14.4, 23.6],
          [9.6, 18.8],
        ]),
        noRadius(p),
      ),
    ],
    lines: [dash(9.6, 14) + dash(16.2, 20.6)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cut into pieces', 'slice image', 'cut along the line', 'box cutter', 'knife tool', 'cutter',
    'cut a design', 'export a slice', 'dashed cut line', 'cut out', 'scalpel', 'split the image',
    'web slices', 'paper cutter', 'precise cut', 'open the box', 'cant open this parcel',
    'stanley knife', 'snap off blade', 'sliding blade knife', 'cut coupon here',
    'cut up the picture', 'model making', 'chop artwork into parts', 'perforated line',
    'blade on dashes', 'trim with a knife',
  ],
  tr: [
    'dilimle', 'görseli dilimle', 'bıçak aracı', 'çizgiden kes', 'kesik çizgiden kes',
    'kesim çizgisi', 'kesici', 'tasarımı parçala', 'görseli böl', 'dilimlere ayır',
    'karton kesme bıçağı', 'kretuar', 'koli açma bıçağı', 'buradan kes', 'kesip çıkar', 'bistüri',
    'keskin uç', 'kargo kutusunu açamıyorum', 'resmi parçalara ayırmak', 'ucu kırılan bıçak',
    'sürgülü bıçak', 'karton kesen alet', 'kedi çizgisi gibi kesik', 'katır bıçağı', 'neşter',
    'kağıt bıçağı', 'kuponu buradan kesin', 'maket yapımı', 'slays', 'afişi parça parça bas',
    'kenarını kırpıp ayır',
  ],
};

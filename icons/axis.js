import { line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Axis', tr: 'Eksen' },
  topic: 'School and science',
  sectors: ['software', 'education'],
  words: {
    en: ['xyz axes', 'coordinate system', '3d axes'],
    tr: ['koordinat sistemi', 'xyz eksenleri', 'üç boyutlu eksen'],
  },
};

export function draw(p) {
  const near = round(2 + tipInset(p));
  const far = round(22 - tipInset(p));
  const c = round(2 + p.weight / 2);
  const head = 2.7;
  return {
    // Three arms of about the same length; the short diagonal one comes toward you.
    lines: [
      `M10 ${round(near + 0.4)}V14H${round(far - 0.4)}M10 14L${round(c + 0.3)} ${round(23.7 - c)}`,
      line(
        [
          [10 - head, near + head],
          [10, near],
          [10 + head, near + head],
        ],
        noRadius(p),
      ),
      line(
        [
          [far - head, 14 - head],
          [far, 14],
          [far - head, 14 + head],
        ],
        noRadius(p),
      ),
      line(
        [
          [c, 24 - c - 3.8],
          [c, 24 - c],
          [c + 3.8, 24 - c],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'x y z', 'x axis', 'y axis', 'z axis', 'coordinates', 'three arrows from one point',
    'three directions', 'origin point', '3d space', 'move in 3d', 'gizmo', 'transform handles',
    'three dimensions', 'cartesian', 'width height depth', 'local axis', 'world axis',
    'analytic geometry', 'lines from a corner', 'math graph lines', 'blender red green blue arrows',
    'pivot', 'cnc machine directions', 'cad drawing', 'depth direction', 'six degrees of freedom',
    'orientation', 'vertical and horizontal lines', 'isometric corner', 'move along x',
  ],
  tr: [
    'x ekseni', 'y ekseni', 'z ekseni', 'koordinatlar', 'üç ok', 'bir noktadan çıkan üç ok',
    'üç yön', 'başlangıç noktası', 'orijin', 'üç boyutlu uzay', '3 boyut', 'en boy yükseklik',
    'eksen takımı', 'kartezyen', 'analitik geometri', 'nesneyi eksende taşı', 'koordinat düzlemi',
    'uzayda yön', 'eksenleri göster', 'matematikte grafik çizerken kullanılan',
    'köşeden üç yana giden çizgiler', 'nesneyi yukarı aşağı oynat', 'blenderdaki üç renkli ok',
    'eksenel', 'mihver', 'vektörel yön', 'dönme merkezi', 'derinlik boyutu', 'cnc eksenleri',
    'üç eksenli', 'yatay ve dikey', 'cad çizimi', 'uzay geometrisi', 'hangi yöne bakıyor',
  ],
};

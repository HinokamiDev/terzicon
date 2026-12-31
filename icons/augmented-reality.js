import { evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Augmented reality', tr: 'Artırılmış gerçeklik' },
  topic: 'Software and work',
  sectors: ['software', 'electronics', 'home'],
  words: { en: ['ar', 'ar view', 'mixed reality'], tr: ['ar', 'ar görünümü', 'sanal yerleştirme'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = 2 + half;
  const b = 22 - half;
  const soft = evenRadius(p, 1.8);
  return {
    // A solid thing that stands in the view of the camera.
    lines: [
      line(
        [
          [a, 6.6],
          [a, a],
          [6.6, a],
        ],
        soft,
      ),
      line(
        [
          [17.4, a],
          [b, a],
          [b, 6.6],
        ],
        soft,
      ),
      line(
        [
          [b, 17.4],
          [b, b],
          [17.4, b],
        ],
        soft,
      ),
      line(
        [
          [6.6, b],
          [a, b],
          [a, 17.4],
        ],
        soft,
      ),
    ],
    body: [
      path(
        [
          [12, 5, 0.4],
          [18.2, 8.4, 0.4],
          [18.2, 15.6, 0.4],
          [12, 19, 0.4],
          [5.8, 15.6, 0.4],
          [5.8, 8.4, 0.4],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: ['M5.8 8.4L12 11.8L18.2 8.4M12 11.8V19'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'view in your room', 'see it at home', 'place in my room', '3d object in camera',
    'try it at home', 'virtual try on', 'view in 3d space', 'cube in a frame', 'scan an object',
    '3d scan', 'point your camera', 'see furniture in place', 'virtual object', 'ar experience',
    'immersive view', 'preview in real size', 'spatial view', 'see in your room',
    'view in your space', 'cube inside a viewfinder', 'place furniture with camera',
    'try before you buy', '3d object through camera', 'camera overlay', 'corner brackets and cube',
    'smart glasses view',
  ],
  tr: [
    'odanda gör', 'evinde gör', 'odama yerleştir', 'kamerayla dene', 'evimde nasıl durur',
    'mobilyayı yerinde gör', 'sanal deneme', 'kamerayı tut gör', 'üç boyutlu tarama',
    'çerçeve içinde küp', 'gerçek boyutunda gör', 'kamerada 3d', 'sanal nesne', 'evde dene',
    'ar deneyimi', 'nesneyi tara', 'üç boyutlu yerleştir', 'telefonla odada görmek',
    'mobilyayı evinde dene', 'koltuğu odana yerleştir', 'kamerada üç boyutlu nesne',
    'köşeli çerçeve içinde küp', 'ürünü evinde gör', 'gerçek dünyaya eklenen nesne',
    'gözlüğü yüzünde dene', 'kamerayla ürüne bakmak', 'kendi alanında görüntüle',
    '3 boyutlu önizleme', 'karma gerçeklik', 'kamerayla oynanan oyun',
  ],
};

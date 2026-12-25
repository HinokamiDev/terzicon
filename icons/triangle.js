import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Triangle', tr: 'Üçgen' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['three sided shape', 'equilateral triangle', 'trigon'],
    tr: ['üç kenarlı şekil', 'eşkenar üçgen', 'müselles'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 2.6);
  const r = soft.radius;
  return {
    // Rounding shortens the tips, so the points move out by as much. The center of mass sits low,
    // that is why the box does too little to the bottom.
    body: [
      path(
        [
          [12, 3 - r],
          [22 + r * 0.6, 20.3],
          [2 - r * 0.6, 20.3],
        ],
        soft,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'triangle shape', 'triangle outline', 'shape with three sides', 'three corners', 'three angles',
    'geometry shape', 'draw a triangle', 'triangle tool', 'isosceles triangle',
    'right angled triangle', 'triangular', 'pointy shape', 'basic shape', 'polygon with 3 sides',
    'trigonometry', 'delta shape', 'three points joined', 'shape like a roof',
    'like a slice of pizza', 'tent shape', 'side view of pyramid', 'hypotenuse', 'pythagoras',
    'half base times height', '180 degrees', 'set square', 'pointed on top', 'scalene',
    'warning sign shape',
  ],
  tr: [
    'üçgen şekli', 'üç köşeli şekil', 'üç köşe', 'üç açılı', 'ikizkenar üçgen', 'dik üçgen',
    'çeşitkenar üçgen', 'üçgen çiz', 'üçgen aracı', 'geometri şekli', 'temel şekiller',
    'üçgenin alanı', 'üçgenin iç açıları', 'üçgen çerçeve', 'sivri tepeli şekil', 'üçgen biçiminde',
    'trigonometri', 'üç kenarı olan', 'içi boş üçgen', 'çatı gibi', 'çadır şekli',
    'peynir dilimi gibi', 'piramidin yandan görünüşü', 'trafik ikaz levhası şekli', 'triyangl',
    'üç çizgi birleşmiş', 'üç çubukla yapılan', 'hipotenüs', 'pisagor', 'taban çarpı yükseklik',
    'iç açıları 180', 'a b c köşeleri', 'gönye', 'delta', 'muska',
  ],
};

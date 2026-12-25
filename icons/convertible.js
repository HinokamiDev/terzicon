import { capInset, circle, evenRadius, path, round, wheels } from '#draw';

export const about = {
  name: { en: 'Convertible', tr: 'Üstü açık araba' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['cabriolet', 'roadster', 'open top car', 'soft top'],
    tr: ['kabriyole', 'cabrio', 'üstü açılan araba'],
  },
};

export function draw(p) {
  const wheel = wheels(
    p,
    [
      [6.8, 18.2],
      [17.2, 18.2],
    ],
    2.8,
  );
  return {
    body: [
      path(
        [
          [2, 10.6],
          [15.6, 10.6, 0.4],
          [20.4, 11.8],
          [22, 14],
          [22, 18.4],
          [2, 18.4],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    // One unit of air closes at 16 px.
    gap: [circle(6.8, 18, 4), circle(17.2, 18, 4)],
    // Windshield and head of the seat; the roof between them is missing.
    solid: [
      path(
        [
          [6, 6.6],
          [8.6, 6.2],
          [9.6, 11, 0],
          [7, 11, 0],
        ],
        evenRadius(p, 1),
      ),
    ],
    lines: [
      ...wheel.lines,
      `M16.4 11.4L${round(12 + capInset(p) * 0.6)} ${round(4.8 + capInset(p) * 0.8)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'drop top', 'top down', 'no roof', 'car without a roof', 'summer car', 'two seater',
    'wind in your hair', 'folding roof', 'sports car', 'convertible rental', 'sunny day drive',
    'coastal drive', 'roof down', 'car with open roof', 'wedding car', 'retractable roof',
    'roof wont close', 'ragtop', 'spider car', 'honeymoon car', 'movie star car', 'rent a cabrio',
    'car for summer holidays', 'beach road trip car', 'canvas roof', 'put the top down',
    'cruising along the coast', 'open air driving',
  ],
  tr: [
    'tavansız araba', 'tavanı açılan araç', 'üstü açık', 'açık tavanlı otomobil',
    'iki kişilik spor araba', 'yazlık araba', 'katlanır tavan', 'bez tavanlı araba',
    'cabrio kiralama', 'kabriyole modeller', 'tavanı aç gidelim', 'sahilde araba keyfi',
    'saçların uçuştuğu araba', 'gelin arabası', 'spor araba', 'güneşli günde sürüş',
    'tepesi açılan araba', 'tentesi olan otomobil', 'kabrio', 'kabriolet', 'tavanı kapanmıyor',
    'rüzgârı saçında hissetmek', 'film yıldızı arabası', 'bodrum tatil arabası', 'spayder',
    'balayı arabası kirala', 'tavan mekanizması', 'yaz için kiralık araba', 'hava atılacak araba',
    'açılır kapanır tavan',
  ],
};

import { capInset, evenRadius, path, round, wheels } from '#draw';

export const about = {
  name: { en: 'Tow truck', tr: 'Çekici' },
  label: { en: 'Roadside assistance', tr: 'Yol yardımı' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: { en: ['roadside assistance'], tr: ['yol yardımı', 'yol yardım', 'kurtarıcı'] },
};

export function draw(p) {
  const wheel = wheels(
    p,
    [
      [6.4, 18.8],
      [16.8, 18.8],
    ],
    3.2,
  );
  return {
    body: [
      path(
        [
          [12.4, 7],
          [17.6, 7],
          [22, 12.4],
          [22, 18.4, 0.6],
          [12.4, 18.4, 0],
        ],
        evenRadius(p, 2),
      ),
    ],
    gap: wheel.gap,
    lines: [
      ...wheel.lines,
      `M${round(2 + capInset(p))} 14.4H12.6`,
      // The boom, the cable and the hook on it.
      'M13 9.4L4.2 3.6',
      'M4.8 4V7.6A1.5 1.5 0 1 1 3.3 9.1',
    ],
  };
}

export const options = { accent: 'rest', maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tow truck', 'roadside assistance', 'towing', 'breakdown service', 'recovery truck', 'wrecker',
    'broke down', 'tow my car', 'breakdown cover', 'road rescue', 'emergency assistance',
    'stranded', 'car died on the road', 'come pick up my car', 'carries cars on its back',
    'jump start', 'dead battery help', 'highway help', 'flatbed', 'send help', 'haul away',
    'car was impounded', 'pulled off the road', 'take it to the garage',
  ],
  tr: [
    'çekici', 'yol yardımı', 'kurtarıcı', 'yolda kaldım', 'araç kurtarma', 'oto çekici',
    'arabamı çektirmek istiyorum', 'yol yardım hattı', 'kaza yardımı', 'yolda arıza',
    'çekici kamyon', 'aracım çalışmıyor', 'acil yol desteği', 'kurtarma aracı',
    'araba yolda bozuldu', 'arabam çalışmadı gelin alın', 'yolda kaza yaptım', 'hurdaya götür',
    'arabayı sırtında taşıyan', 'otobanda kaldım', 'yedi yirmi dört yol desteği', 'imdat',
    'vinçli kamyon', 'arabam bağlandı', 'otoparka çektiler', 'en yakın servise taşı', 'akü bitti',
    'takviye', 'römorkla çek', 'yardım gönderin',
  ],
};

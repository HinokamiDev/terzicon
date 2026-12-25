import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Parking meter', tr: 'Parkmetre' },
  topic: 'Stores and places',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['parking fee', 'paid parking', 'pay and display', 'parking time'],
    tr: ['parkomat', 'park ücreti', 'park süresi', 'ücretli park'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4.4, 2, { radius: 7.4 }],
          [19.6, 2, { radius: 7.4 }],
          [18.2, 16],
          [5.8, 16],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    details: ['M4 9.2H20', ...(p.simple ? [] : ['M12 9.2L14.2 6.2'])],
    // The slot for coins.
    dots: [path(rect(10.4, 11.6, 3.2, 1.7, 0), p)],
    // No foot: with one it looks like something on a desk.
    lines: [`M12 16V${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 2.1, inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'parking payment', 'meter', 'pay station', 'coin meter', 'street parking', 'park and pay',
    'feed the meter', 'meter expired', 'hourly parking', 'pay for parking', 'parking costs',
    'coins for parking', 'how long can i park', 'extend parking', 'meter maid', 'on street parking',
    'got a parking ticket', 'no change for the meter', 'my time is running out',
    'coin machine on the sidewalk', 'pole where you pay parking', 'parkometer',
    'ticket machine for parking', 'buy more parking time', 'parking rates', 'metered spot',
    'parking attendant', 'kerbside parking',
  ],
  tr: [
    'park sayacı', 'otopark ücreti', 'park ödemesi', 'sokak parkı', 'bozuk para ile park',
    'arabamı park ettim', 'park cezası', 'park saati', 'saatlik park', 'süre doldu',
    'park ücreti öde', 'yol kenarı park', 'kaç saat park edebilirim', 'süreyi uzat', 'park fişi',
    'otopark tarifesi', 'jetonla park', 'belediye parkı', 'arabaya ceza yazmışlar',
    'bozuk param yok', 'park vaktim bitmek üzere', 'kaldırımdaki paralı direk',
    'para atılan park makinesi', 'park otomatı', 'parkmetreye para at', 'değnekçi',
    'park görevlisi', 'otopark ücret tarifesi', 'park süresini uzat', 'ön cama konan fiş',
    'cadde üstü ücretli yer', 'park borcu sorgula', 'parking metre',
  ],
};

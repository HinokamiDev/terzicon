import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Sunset', tr: 'Gün batımı' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['sunrise', 'evening', 'morning', 'horizon'],
    tr: ['gün doğumu', 'akşamüstü', 'sabah', 'ufuk'],
  },
  aliases: { sfSymbols: ['sunset'] },
};

export function draw(p) {
  return {
    body: ['M6 15.4A6 6 0 0 1 18 15.4z'],
    lines: [
      `M${round(2 + capInset(p))} 17.6H${round(22 - capInset(p))}M${round(6 + capInset(p))} 21H${round(18 - capInset(p))}`,
      `M12 6.6V${round(3 + capInset(p))}M4.2 7.6L5.9 9.3M19.8 7.6L18.1 9.3`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'half sun', 'dawn', 'daybreak', 'sun going down', 'sun on the horizon', 'when does the sun set',
    'romantic view', 'early morning', 'sun over the sea', 'evening tour', 'crack of dawn',
    'first light', 'sunset', 'dusk', 'evening', 'twilight', 'nightfall', 'sundown', 'city skyline',
    'golden hour', 'end of day', 'horizon', 'cityscape', 'evening sky', 'sunrise', 'morning',
    'sun up', 'early hours', 'new day', 'good morning', 'wake up', 'sunrise time',
  ],
  tr: [
    'güneş battı', 'güneş doğdu', 'gün ağarıyor', 'gün aydın', 'tan vakti', 'seher', 'iftar saati',
    'sahur vakti', 'ufukta yarım güneş', 'denizde batan güneş', 'güneş kaçta batıyor', 'akşam turu',
    'romantik manzara', 'sabah erken', 'tatil manzarası', 'gün batımı', 'güneş batıyor', 'akşam',
    'akşamüstü', 'alacakaranlık', 'şehir manzarası', 'binaların arkasında güneş', 'turuncu gökyüzü',
    'gün sonu', 'akşam saatleri', 'manzara', 'gurup vakti', 'şehirde akşam', 'akşam teması',
    'gün doğumu', 'şafak', 'güneş doğuyor', 'sabah', 'sabahleyin', 'güneş doğuşu', 'erken saat',
    'yeni gün', 'sabah güneşi', 'ufuk', 'güne başlamak', 'günaydın', 'gündoğumu saati',
    'uyanma vakti',
  ],
};

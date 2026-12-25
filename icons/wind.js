import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Wind', tr: 'Rüzgâr' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['windy', 'breeze', 'air flow', 'storm'],
    tr: ['rüzgarlı hava', 'esinti', 'fırtına', 'hava akımı'],
  },
  aliases: { sfSymbols: ['wind'] },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2 + capInset(p))} 9H12.4A3 3 0 1 0 9.6 4.9`,
      `M${round(2 + capInset(p))} 13H17.6A3.4 3.4 0 1 0 14.4 8.6`,
      `M${round(4.6 + capInset(p))} 16.8H13A2.3 2.3 0 1 1 10.9 19.9`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'is it windy today', 'blowing hard', 'air blowing', 'curly lines', 'fan speed', 'blow dry',
    'wind power', 'sailing weather', 'chilly wind', 'ventilation', 'wind', 'windy', 'breeze',
    'gust', 'air flow', 'gale', 'wind speed', 'weather wind', 'draft', 'blowing air', 'airflow',
    'windy weather',
  ],
  tr: [
    'dışarısı çok esiyor', 'saçım uçuştu', 'üşüten hava', 'yelken için hava', 'feribot iptal mi',
    'kuvvetli esiyor', 'meltem', 'karayel', 'imbat', 'püfür püfür', 'serinletme ayarı', 'fan hızı',
    'klima üflemesi', 'uçuşan çizgiler', 'rüzgar enerjisi', 'rüzgar', 'rüzgarlı', 'esinti', 'yel',
    'hava akımı', 'fırtına rüzgarı', 'poyraz', 'lodos', 'rüzgar hızı', 'hava durumu rüzgar',
    'üfleyen hava', 'havalandırma akışı', 'serin esiyor', 'kıvrık çizgiler',
  ],
};

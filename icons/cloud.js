import { cloud } from '#draw';

export const about = {
  name: { en: 'Cloud', tr: 'Bulut' },
  topic: 'Weather and nature',
  sectors: ['core'],
  words: {
    en: ['cloud storage', 'cloudy', 'weather'],
    tr: ['bulutlu hava', 'bulut depolama', 'hava durumu'],
  },
  aliases: { sfSymbols: ['cloud', 'icloud'] },
};

export function draw() {
  return {
    body: [cloud(12, 11.5, 0.93)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fluffy white thing', 'no sun today', 'grey sky', 'gloomy', 'out of storage', 'phone is full',
    'access from anywhere', 'online drive', 'remote storage', 'weather forecast', 'web hosting',
    'files online', 'cloud', 'cloud storage', 'cloudy', 'overcast', 'sky', 'weather',
    'online storage', 'sync', 'backup to cloud', 'server', 'hosting', 'cloud computing', 'saas',
  ],
  tr: [
    'yağmur yağacak gibi', 'güneş yok bugün', 'pamuk gibi şekil', 'gökteki beyaz şey',
    'hava kapalı', 'telefonumda yer kalmadı', 'internetteki depom', 'uzaktan ulaş', 'hava tahmini',
    'puslu', 'kasvetli', 'sunucu hizmeti', 'çevrimiçi alan', 'internette sakla', 'bulut',
    'bulut depolama', 'bulutta sakla', 'gökyüzü', 'hava durumu', 'bulutlu hava', 'kapalı hava',
    'parçalı beyaz şekil', 'çevrimiçi depolama', 'dosyalarım buluta', 'buluta yedekle', 'eşitleme',
    'senkronizasyon', 'sunucu', 'her yerden eriş', 'bulut hizmetleri',
  ],
};

import { cloud } from '#draw';

export const about = {
  name: { en: 'Cloud download', tr: 'Buluttan indir' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['download from cloud', 'restore backup'],
    tr: ['buluttan al', 'yedeği geri yükle'],
  },
  aliases: { sfSymbols: ['icloud.and.arrow.down'] },
};

export function draw() {
  return {
    body: [cloud(12, 11.5, 0.93)],
    details: ['M12 9.4V15', 'M9.3 13L12 15.7L14.7 13'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'got a new phone', 'get my photos back', 'restore my data', 'recover from backup',
    'cloud with down arrow', 'download my files', 'save to device', 'copy to this device',
    'use without internet', 'pull from cloud', 'download from drive', 'import from cloud',
    'cloud download', 'download from cloud', 'restore backup', 'sync', 'save offline',
    'cloud storage', 'fetch', 'retrieve', 'backup', 'pull data', 'offline copy', 'get from server',
  ],
  tr: [
    'telefonum değişti eskileri isterim', 'silinen fotoğraflarım geri gelsin',
    'yedeğimi geri getir', 'yedeği yükle', 'internetteki dosyamı al', 'telefonuma indir',
    'bilgisayarıma çek', 'sakladığımı geri al', 'yeni telefona aktar', 'internetsiz de açılsın',
    'bulutumdaki dosyayı aç', 'sunucudan çek', 'kaydettiğimi indir', 'yedekten dön',
    'buluttan indir', 'bulut indirme', 'yedeği geri yükle', 'buluttan al', 'aşağı oklu bulut',
    'senkronize et', 'yedekten indir', 'dosyayı cihaza al', 'çevrimdışı kullan', 'bulut depolama',
    'sunucudan indir', 'eşitle', 'bulut yedek', 'indirilebilir', 'verilerimi geri getir',
  ],
};

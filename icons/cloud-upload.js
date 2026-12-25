import { cloud } from '#draw';

export const about = {
  name: { en: 'Cloud upload', tr: 'Buluta yükle' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['back up', 'upload to cloud', 'save to cloud'],
    tr: ['yedekle', 'buluta gönder', 'buluta kaydet'],
  },
  aliases: { sfSymbols: ['icloud.and.arrow.up'] },
};

export function draw() {
  return {
    body: [cloud(12, 11.5, 0.93)],
    details: ['M12 16.6V11', 'M9.3 13L12 10.3L14.7 13'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dont lose my photos', 'backup now', 'auto backup', 'free up phone space',
    'cloud with up arrow', 'send to server', 'upload files online', 'upload to drive',
    'keep my files safe', 'push to cloud', 'move to cloud', 'archive online', 'cloud upload',
    'upload to cloud', 'cloud backup', 'back up', 'sync to cloud', 'save to cloud', 'cloud storage',
    'publish online', 'deploy', 'cloud with arrow', 'store online', 'cloud sync',
  ],
  tr: [
    'telefonum bozulursa gitmesin', 'resimlerim silinmesin', 'dosyalarım kaybolmasın',
    'yukarı oklu bulut', 'telefonda yer aç', 'internete yükle', 'siteye yükle', 'sunucuya gönder',
    'yedekleme başlat', 'otomatik yedekle', 'şimdi yedekle', 'karşıya yükle',
    'verilerimi güvene al', 'bilgisayardan internete at', 'depoya aktar', 'buluta yükle',
    'bulut yükleme', 'buluta yedekle', 'yedek al', 'buluta kaydet', 'bulut depolama', 'eşitle',
    'senkronize et', 'oklu bulut', 'dosyamı buluta at', 'internete yedek', 'çevrimiçi sakla',
    'yayınla', 'fotoğraflarımı yedekle',
  ],
};

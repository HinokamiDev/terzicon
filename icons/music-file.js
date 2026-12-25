import { ellipse, path } from '#draw';

export const about = {
  name: { en: 'Music file', tr: 'Müzik dosyası' },
  topic: 'Time and documents',
  sectors: ['software', 'electronics'],
  words: {
    en: ['audio file', 'sound file', 'song file', 'mp3'],
    tr: ['ses dosyası', 'şarkı dosyası', 'müzik parçası', 'mp3'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [14.6, 2, 0.3],
          [20, 7.4, 0.3],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    dots: [ellipse(2.5, 2, -18, 10.2, 16.2)],
    details: ['M11.8 15.4V8.6C11.8 10.8 15.2 10.6 15.2 13.6'],
  };
}

export const options = { maxWeight: 2.1, inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'music file', 'track', 'audio document', 'audio attachment', 'wav', 'recording', 'media file',
    'music sheet', 'page with a note', 'upload a song', 'download the track', 'ringtone file',
    'sheet music', 'beat file', 'attach audio', 'send my demo', 'song wont open',
    'royalty free track', 'm4a', 'flac', 'backing track', 'upload your music', 'midi file',
    'instrumental', 'email a song', 'podcast episode file', 'score document',
  ],
  tr: [
    'müzik dosyası', 'notalı belge', 'parça yükle', 'audio dosya', 'beste', 'melodi dosyası',
    'müzik indir', 'ses eki', 'kayıtlı şarkı', 'notalı sayfa', 'nota kağıdı', 'şarkı yükle',
    'ses ekle', 'zil sesi dosyası', 'wav', 'şarkıyı atamıyorum mail ile', 'telefondaki şarkılar',
    'demo kaydımı gönder', 'parça gönder', 'ses kaydı belgesi', 'şarkının dosyası lazım',
    'müzik arşivi', 'bestemi yükle', 'empeüç', 'çalmayan şarkı dosyası', 'telifsiz müzik indir',
    'arka plan müziği dosyası', 'plak şirketine demo', 'enstrümantal altyapı',
  ],
};

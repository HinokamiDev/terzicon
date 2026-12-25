import { path, rect } from '#draw';

export const about = {
  name: { en: 'Subtitles', tr: 'Altyazı' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['captions', 'closed captions', 'cc'],
    tr: ['alt yazı', 'konuşma yazısı', 'işitme engelliler için yazı'],
  },
  aliases: { sfSymbols: ['captions.bubble'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 4, 20, 16), p)],
    details: p.simple
      ? ['M6 14.6H12M15.4 14.6H18']
      : ['M6 11.4H10.4M13.6 11.4H18', 'M6 15.6H13.4M16.6 15.6H18'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'subtitle', 'captioning', 'turn on captions', 'turn off subtitles', 'text at bottom of screen',
    'hard of hearing', 'deaf', 'watch without sound', 'on screen text', 'transcript',
    'spoken words as text', 'i cant hear it', 'translated text', 'foreign film',
    'subtitle language', 'accessible video', 'auto captions', 'read what they say', 'video text',
    'sub',
  ],
  tr: [
    'altyazılı izle', 'altyazıyı aç', 'altyazıyı kapat', 'türkçe altyazı',
    'konuşulanı yazıyla göster', 'sesi yazıya dök', 'ekranın altındaki yazı',
    'filmin altında yazan yazı', 'dublaj değil altyazı', 'duyma engelli', 'işitme desteği',
    'sessiz izle', 'ne dediğini anlamadım', 'sesini açamıyorum', 'yabancı film izliyorum',
    'konuşmaları oku', 'video dili', 'altyazı dili seç', 'altyazı seçenekleri',
    'erişilebilir video', 'çeviri yazısı', 'kutu içinde iki satır', 'videoda yazı çıksın',
    'konuşma metni', 'otomatik altyazı',
  ],
};

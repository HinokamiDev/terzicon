import { path, rect } from '#draw';

export const about = {
  name: { en: 'Mobile phone', tr: 'Cep telefonu' },
  hint: { en: 'The phone as a device.', tr: 'Cihaz olarak telefon.' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['mobile', 'smartphone', 'phone app'],
    tr: ['mobil', 'mobil uygulama', 'akıllı telefon'],
  },
  aliases: { sfSymbols: ['iphone', 'smartphone'], lucide: ['device-mobile'] },
};

export function draw(p) {
  return {
    body: [path(rect(5.8, 2, 12.4, 20), p)],
    details: ['M10.6 17.9H13.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mobile phone', 'smartphone', 'phone', 'cellphone', 'mobile', 'cell phone', 'mobile app',
    'device', 'handset', 'my phone', 'mobile number', 'touchscreen phone', 'pocket device',
    'buy a new phone', 'view on mobile', 'sim card gadget', 'handheld', 'text my phone',
    'my device', 'phone deals', 'fits in your pocket', 'mobile version', 'app on your phone',
    'cellular',
  ],
  tr: [
    'cep telefonu', 'telefon', 'akıllı telefon', 'mobil', 'mobil uygulama', 'telefonum', 'cihaz',
    'dokunmatik telefon', 'cep', 'telefon numarası cep', 'telefondan bak', 'mobil cihaz',
    'telefon modelleri', 'dikdörtgen telefon', 'elimden düşmeyen cihaz', 'avuç içi cihaz',
    'cebimdeki alet', 'yeni telefon alacağım', 'ahize', 'gsm', 'telefon al', 'ekranına dokunulan',
    'tablet küçüğü', 'mobil sürüm', 'telefonuma gönder', 'sim kartlı cihaz', 'cebe sığan ekran',
    'telefon kampanyaları',
  ],
};

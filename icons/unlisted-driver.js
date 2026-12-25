import { drawBeside } from './driver.js';

export const about = {
  name: { en: 'Unlisted driver', tr: 'Kayıtlı olmayan sürücü' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['unauthorized driver', 'unregistered driver', 'driver not allowed'],
    tr: ['izinsiz sürücü', 'yetkisiz sürücü', 'sözleşmede olmayan sürücü'],
  },
};

export const draw = (p) =>
  drawBeside(p, p.roundCaps ? 'M16.6 4L21 8.4M21 4L16.6 8.4' : 'M16.2 3.8L21 8.6M21 3.8L16.2 8.6');

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'someone else was driving', 'not in the contract', 'driver not insured',
    'you cannot drive this', 'remove a driver', 'driver rejected', 'no permission to drive',
    'not covered driver', 'banned from driving', 'driver without a name in the contract',
  ],
  tr: [
    'başkasına verme', 'sözleşmede adı yok', 'arabayı başkası kullandı', 'kasko dışı sürücü',
    'arabayı emanet verme', 'sürücü sil', 'kullanması yasak', 'adı yazılmamış kişi', 'yetkisi yok',
    'sürücü reddedildi', 'sigortasız sürücü',
  ],
};

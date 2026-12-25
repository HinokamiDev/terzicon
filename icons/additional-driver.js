import { drawBeside } from './driver.js';

export const about = {
  name: { en: 'Additional driver', tr: 'Ek sürücü' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['extra driver', 'second driver', 'add a driver'],
    tr: ['ikinci sürücü', 'sürücü ekle', 'ilave sürücü'],
  },
};

export const draw = (p) =>
  drawBeside(p, p.roundCaps ? 'M18.6 3.4V9M15.8 6.2H21' : 'M18.6 2.8V9.6M15.2 6.2H22');

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'my wife will drive too', 'share the driving', 'another person drives', 'two drivers',
    'free additional driver', 'co driver', 'add my husband', 'driver and plus', 'named driver',
    'register another driver', 'who else can drive', 'friend drives too',
  ],
  tr: [
    'eşim de kullanacak', 'başkası da kullanabilir mi', 'arkadaşım da sürsün',
    'iki kişi kullanacağız', 'ek şoför', 'sözleşmeye sürücü yazdır', 'dönüşümlü kullanmak',
    'ortak sürücü', 'ücretsiz ek sürücü', 'kardeşim de sürecek', 'yedek sürücü',
    'ailem de kullansın',
  ],
};

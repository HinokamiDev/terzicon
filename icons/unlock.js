import { round } from '#draw';
import { draw as drawLock } from './lock.js';

export const about = {
  name: { en: 'Unlock', tr: 'Kilit açık' },
  label: { en: 'Unlocked', tr: 'Kilit açık' },
  topic: 'Account and security',
  sectors: ['core'],
  words: { en: ['keyless entry', 'unlocked'], tr: ['kilidi aç', 'anahtarsız giriş'] },
  aliases: { sfSymbols: ['lock.open'] },
};

export function draw(p) {
  const a = drawLock(p);
  const half = p.weight / 2;
  const x = round(7.25 + half);
  const r = round(4.75 - half);
  return {
    ...a,
    lines: [
      `M${x} 10.4V${round(2 + half + +r)}A${r} ${r} 0 0 1 ${round(12 + r * 0.92)} ${round(2 + half + r * 0.62)}`,
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'unlock', 'unlocked', 'open lock', 'open padlock', 'keyless entry', 'unlock doors',
    'remove lock', 'access granted', 'unsecured', 'keyless', 'unlock content', 'not locked',
    'locked out', 'free to access', 'anyone can see it', 'open the car remotely', 'get full access',
    'no password needed', 'release', 'undo the lock', 'now available to you', 'phone as key',
    'open up', 'permission given',
  ],
  tr: [
    'kilit açık', 'kilidi aç', 'açık kilit', 'anahtarsız giriş', 'kilit açma', 'şifre kaldır',
    'erişime aç', 'açık asma kilit', 'kapıları aç', 'anahtarsız çalıştırma', 'engeli kaldır',
    'kilitli değil', 'üyelere özel içeriği aç', 'kilidi kaldır', 'içeri giremiyorum aç',
    'kapıda kaldım', 'artık herkes görebilir', 'şifresiz', 'serbest', 'kilidi çöz', 'sandık açıldı',
    'arabayı uzaktan aç', 'açılmış asma kilit', 'izin verildi', 'cebimde anahtarla açılsın',
    'çilingir', 'kapalı içeriği aç', 'kısıtlama kalktı', 'telefonla kapı aç', 'kancası açık kilit',
  ],
};

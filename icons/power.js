import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Power', tr: 'Güç' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'software'],
  words: {
    en: ['shut down', 'turn off device', 'power button', 'on button'],
    tr: ['kapatma düğmesi', 'bilgisayarı kapat', 'açma düğmesi', 'cihazı kapat'],
  },
  aliases: { sfSymbols: ['power'] },
};

export function draw(p) {
  return {
    lines: [`M12 ${round(2 + capInset(p))}V11.4`, 'M17.6 6.4A8.4 8.4 0 1 1 6.4 6.4'],
  };
}

export const options = { accent: 'lines 0' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turn on device', 'power off', 'power on', 'switch off computer', 'circle with a line',
    'standby', 'sleep mode', 'restart', 'reboot', 'start machine', 'boot up', 'shutdown',
    'off button', 'wont turn on', 'device off', 'turn off tv', 'remote red button', 'energy',
    'quit system',
  ],
  tr: [
    'aç', 'başlat düğmesi', 'güç düğmesi', 'güç tuşu', 'sistemi kapat', 'yeniden başlat',
    'uyku modu', 'bekleme modu', 'cihazı aç', 'çalıştır', 'daire içinde çizgi',
    'halka ve dik çizgi', 'makineyi durdur', 'televizyonu kapat', 'telefon açılmıyor',
    'bilgisayar açılmıyor', 'fişten çekmeden kapat', 'enerji', 'elektrik', 'start up',
    'cihaz kapalı', 'tamamen kapansın', 'sistemi başlat', 'kumandadaki kırmızı düğme',
    'programı sonlandır',
  ],
};

export const about = {
  name: { en: 'Tooth', tr: 'Diş' },
  topic: 'Health',
  sectors: ['cosmetics', 'health'],
  words: {
    en: ['dentist', 'dental care', 'oral care', 'teeth'],
    tr: ['diş hekimi', 'dişçi', 'ağız bakımı', 'diş sağlığı'],
  },
};

export function draw() {
  return {
    body: [
      'M7.4 2.4C4 2.4 2.4 5 2.8 8.2C3.1 10.6 4.4 11.8 4.8 14.4C5.2 17.6 5.4 21.8 7.8 21.8C10.4 21.8 9.4 15.4 12 15.4S13.6 21.8 16.2 21.8C18.6 21.8 18.8 17.6 19.2 14.4C19.6 11.8 20.9 10.6 21.2 8.2C21.6 5 20 2.4 16.6 2.4C14.6 2.4 13.6 3.6 12 3.6S9.4 2.4 7.4 2.4z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'broke my tooth', 'need a filling', 'root canal', 'pull a tooth', 'braces', 'wisdom tooth',
    'white thing in mouth', 'toothbrush', 'toothpaste', 'smile design', 'implants', 'gum disease',
    'tooth', 'teeth', 'molar', 'dentist', 'dental', 'toothache', 'oral health', 'dental clinic',
    'whitening', 'orthodontics', 'cavity',
  ],
  tr: [
    'dişim kırıldı', 'dişim çürüdü', 'yüzüm şişti', 'dolgu yaptıracağım', 'kanal tedavisi',
    'diş çektirmek', 'diş beyazlatma', 'tel taktırmak', 'ağızdaki beyaz şey', 'yirmilik diş',
    'süt dişi', 'diş fırçası', 'diş macunu', 'gülüş tasarımı', 'diş taşı', 'diş', 'azı dişi',
    'diş hekimi', 'dişçi', 'diş ağrısı', 'dişim ağrıyor', 'ağız sağlığı', 'diş kliniği',
    'diş temizliği', 'beyaz diş', 'implant', 'diş bakımı', 'ortodonti', 'çürük',
  ],
};

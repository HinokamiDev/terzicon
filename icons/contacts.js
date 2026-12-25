import { capInset, circle, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Contacts', tr: 'Rehber' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['address book', 'phone book', 'saved contacts'],
    tr: ['telefon rehberi', 'adres defteri', 'kayıtlı kişiler'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4.4, 2, 16.6, 20), p)],
    dots: [circle(12.7, 9.2, 2.5), 'M8.2 17.2C8.2 14.6 10.2 13.2 12.7 13.2S17.2 14.6 17.2 17.2z'],
    lines: p.simple
      ? [`M${round(2 + capInset(p))} 8H5M${round(2 + capInset(p))} 16H5`]
      : [
          `M${round(2 + capInset(p))} 7H5M${round(2 + capInset(p))} 12H5M${round(2 + capInset(p))} 17H5`,
        ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'contact list', 'contact book', 'phonebook', 'my contacts', 'add contact', 'save number',
    'whats their number', 'directory', 'staff directory', 'employee directory', 'customer list',
    'find a person', 'people i know', 'book with a person', 'recipients', 'choose recipient',
    'phone numbers', 'friends list', 'contact details', 'member directory',
  ],
  tr: [
    'kişi listesi', 'kişilerim', 'telefon numaraları', 'numara bul', 'telefon defteri',
    'kayıtlı numaralar', 'tanıdıklarım', 'arkadaş listem', 'kişi ekle', 'numarasını kaydet',
    'numarası neydi', 'çalışan rehberi', 'dahili numaralar', 'personel listesi', 'müşteri listesi',
    'fihrist', 'içinde insan olan defter', 'kapağında kişi olan defter', 'kimin telefonu bu',
    'doktor listesi', 'kişi bilgileri', 'alıcı seç', 'kayıtlı alıcılar', 'iletişim listesi',
    'kime göndereceğim', 'üye rehberi',
  ],
};

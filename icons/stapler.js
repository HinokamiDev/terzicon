import { ground } from '#draw';

export const about = {
  name: { en: 'Stapler', tr: 'Zımba' },
  topic: 'School and science',
  sectors: ['education', 'home'],
  words: {
    en: ['staple', 'paper stapler', 'staple gun', 'office stapler'],
    tr: ['zımba makinesi', 'tel zımba', 'ofis zımbası'],
  },
};

export function draw(p) {
  return {
    // The arm stands open over the anvil.
    body: ['M2 14.4C2 11.4 3.6 10 6 9L16.6 4.4C19.4 3.2 22 4.8 22 7.6V10.4L6.4 16.6H2z'],
    lines: [ground(p, 2, 22, 21.6)],
    solid: ['M2 15.6H7L8.4 20.8H2z', 'M17 18.2H21V20.8H17z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'staple papers together', 'staples', 'attach pages', 'office supplies', 'desk supplies',
    'stationery', 'bind papers', 'join sheets', 'fasten paper', 'out of staples', 'paper fastener',
    'school supplies', 'stapled pages', 'desk tool', 'press to staple', 'hold pages together',
    'stapler refill', 'join papers together', 'fasten pages', 'press down on paper',
    'attach sheets', 'metal clips paper', 'bind documents', 'clip pages with metal',
    'press down to fasten', 'puts metal in paper',
  ],
  tr: [
    'zımbala', 'zımba teli', 'kağıtları birleştir', 'kağıtları tuttur', 'kırtasiye',
    'ofis malzemeleri', 'okul malzemeleri', 'sayfaları zımbala', 'zımba teli bitti',
    'masa üstü gereçler', 'evrakı zımbala', 'tel dikiş', 'zımbalı kağıt', 'ödevi zımbala',
    'kağıt tutturucu', 'büro malzemesi', 'kağıtları birleştiren', 'kağıtları tutturmak',
    'tel basan', 'ofis malzemesi', 'kağıtları birbirine bağlamak', 'üstüne basılan',
    'masa üstü ofis eşyası', 'tel teli', 'delgeç yanındaki', 'sayfaları tutturan',
    'evrakları iliştirmek', 'zımbalamak', 'zımbalanan',
  ],
};

import { evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Clipboard', tr: 'Pano' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['paste', 'survey', 'copied to clipboard', 'notes board'],
    tr: ['yapıştır', 'panoya kopyala', 'klipsli dosya', 'anket'],
  },
  aliases: { sfSymbols: ['clipboard', 'doc.on.clipboard'] },
};

export function draw(p) {
  return {
    body: [path(rect(4, 3.6, 16, 18.4), p)],
    gap: [path(rect(7, 0.6, 10, 7.6), noRadius(p))],
    solid: [path(rect(8.4, 2, 7.2, 4.6), evenRadius(p, 1.2))],
    details: ['M8 12H16M8 16.4H13'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'where did my copy go', 'put what i copied', 'paste code', 'paste coupon', 'board with a clip',
    'holds papers on a board', 'fill in the form', 'inspection form', 'patient chart',
    'take our survey', 'questionnaire', 'copied', 'clipboard', 'paste', 'paste here',
    'copy to clipboard', 'pasteboard', 'writing board', 'notepad with clip', 'clip board',
    'copied text', 'task sheet', 'clipboard history', 'paste from clipboard', 'take notes',
  ],
  tr: [
    'kopyaladığım nereye gitti', 'kopyaladığımı koy', 'kodu yapıştır', 'kuponu yapıştır',
    'metni kopyaladım', 'üstünde mandal olan kağıt', 'altlıklı kağıt tutacağı', 'hasta dosyası',
    'form doldur', 'denetim formu', 'sayım listesi', 'anketi doldur', 'görüşünüzü alalım',
    'rapor kağıdı', 'yapılacaklar kağıdı', 'pano', 'klipsli pano', 'yazı altlığı', 'not panosu',
    'panoya kopyala', 'yapıştır', 'kopyaladığım metin', 'görev kağıdı', 'not al', 'mandallı tahta',
    'pano geçmişi', 'panodan yapıştır', 'doktorun elindeki tahta', 'liste tutmak istiyorum',
    'kopyalananlar',
  ],
};

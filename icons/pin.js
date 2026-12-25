import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Pin', tr: 'Sabitle' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['pin to top', 'pushpin', 'keep on top'],
    tr: ['raptiye', 'başa tuttur', 'üstte tut', 'iğnele'],
  },
  aliases: { sfSymbols: ['pin'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7.4, 2],
          [16.6, 2],
          [15.4, 8.8, 0.4],
          [19, 13],
          [19, 15.4],
          [5, 15.4],
          [5, 13],
          [8.6, 8.8, 0.4],
        ],
        evenRadius(p, 1.3),
      ),
    ],
    lines: [`M12 15.4V${round(22 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'always at the top', 'dont lose this', 'holds paper on wall', 'cork board pin', 'pin this chat',
    'pin post', 'sticky', 'keep it visible', 'quick access', 'fix in place', 'pin it',
    'dont let it scroll away', 'pushpin', 'thumbtack', 'drawing pin', 'pin to top', 'pinned',
    'pin message', 'tack', 'bulletin board', 'attach note', 'keep on top', 'stick pin',
    'remember this',
  ],
  tr: [
    'en üstte kalsın', 'kaybolmasın hep görünsün', 'yukarıda dursun', 'duvara kağıt tutturan',
    'mantar panoya takılan', 'çivi gibi iğne', 'sohbeti sabitle', 'gönderiyi sabitle',
    'hep önde olsun', 'aşağı kaymasın', 'çabuk ulaşayım', 'buraya tuttur', 'öne al',
    'favorileri üste al', 'ana ekrana tuttur', 'raptiye', 'pano iğnesi', 'toplu iğne', 'sabitle',
    'başa tuttur', 'iğnele', 'sabitlenen mesaj', 'panoya as', 'duyuru panosu', 'notu tuttur',
    'kırmızı başlı iğne', 'unutma', 'önemli not', 'pin', 'üstte tut',
  ],
};

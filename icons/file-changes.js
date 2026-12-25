import { path } from '#draw';

export const about = {
  name: { en: 'File changes', tr: 'Dosya farkı' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['file diff', 'diff', 'compare changes', 'revisions'],
    tr: ['değişiklikler', 'fark görünümü', 'düzeltmeler', 'revizyon'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [14.6, 2, 0.3],
          [20, 7.4, 0.3],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    details: ['M12 7.2V12.8M9.2 10H14.8M9.2 17H14.8'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'what changed in the file', 'plus and minus on page', 'added and removed lines', 'lines added',
    'lines deleted', 'show changes', 'review changes', 'compare two versions', 'version difference',
    'edited file', 'modified file', 'see my edits', 'change log', 'code review',
    'uncommitted changes', 'redline', 'track changes', 'who edited this', 'git diff',
    'red and green lines', 'what is different now', 'someone touched my file',
    'old versus new document', 'amended contract', 'additions and deletions', 'patch file',
    'compare drafts', 'line by line differences', 'document was altered',
  ],
  tr: [
    'dosyada ne değişti', 'değişiklikleri göster', 'eklenen ve silinen satırlar',
    'eklenen satırlar', 'silinen satırlar', 'artı eksi olan sayfa', 'iki sürümü karşılaştır',
    'sürüm farkı', 'düzenlenen dosya', 'değişiklikleri incele', 'kod inceleme',
    'neyi değiştirmişim', 'önceki haliyle karşılaştır', 'değiştirilen dosyalar',
    'değişiklik takibi', 'düzeltme kaydı', 'kim neyi değiştirmiş', 'belgenin eski hali yenisi',
    'sözleşmede ne değişmiş', 'güncellenen satırlar', 'kırmızı yeşil satırlar',
    'son düzenlemeden beri ne oldu', 'değişikliği onaylamadan bak', 'eklemeler ve çıkarmalar',
    'dosyama birisi dokunmuş', 'redaksiyon izleri', 'farkları göster', 'taslağın son hali farklı',
    'commit öncesi kontrol',
  ],
};

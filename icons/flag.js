import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Flag', tr: 'Bayrak' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['report', 'mark', 'milestone', 'country'],
    tr: ['işaretle', 'bildir', 'şikâyet et', 'kilometre taşı', 'ülke'],
  },
  aliases: { sfSymbols: ['flag'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 3, 0],
          [20.8, 3],
          [17.2, 9, 0.4],
          [20.8, 15],
          [4, 15, 0],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [`M${round(4 + p.weight / 2)} ${round(2 + capInset(p))}V${round(22 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: ['turkey', 'country', 
    'this is inappropriate', 'this looks fake', 'report this', 'report comment', 'cloth on a pole',
    'choose country', 'language select', 'mark as important', 'follow up', 'finish line',
    'tell a moderator', 'goal reached', 'flag', 'banner', 'report', 'mark', 'milestone', 'goal',
    'country', 'flag content', 'priority', 'flagpole', 'report abuse', 'checkpoint',
  ],
  tr: ['türkiye', 'türk bayrağı', 'ülke', 
    'bu yorum uygunsuz', 'bu ilan sahte', 'kötü içeriği haber ver', 'yöneticiye ilet',
    'direğe asılan kumaş', 'sancak', 'al bayrak', 'dil seçimi', 'ülke seç', 'hangi ülke',
    'buraya kadar geldim', 'önemli olarak işaretle', 'takip için işaretle', 'yarış bitişi',
    'bitiş çizgisi', 'bayrak', 'flama', 'işaretle', 'şikayet et', 'bildir', 'hedef noktası',
    'kilometre taşı', 'ülke', 'bitiş', 'direkte bayrak', 'öncelik ver', 'dalgalanan bayrak',
    'uygunsuz içerik bildir', 'sonra bak', 'aşamaya ulaşıldı',
  ],
};

import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Bug', tr: 'Yazılım hatası' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['report a bug', 'debug', 'insect', 'issue'],
    tr: ['böcek', 'hata bildir', 'sorun bildir', 'hata ayıkla'],
  },
  aliases: { sfSymbols: ['ladybug'] },
};

export function draw(p) {
  return {
    body: ['M12 6.4C15.4 6.4 17.4 9 17.4 13.4S15.2 21.6 12 21.6S6.6 17.8 6.6 13.4S8.6 6.4 12 6.4z'],
    details: ['M12 11V21.6'],
    lines: [
      'M9 6.6C9 4.6 10.2 3.6 12 3.6S15 4.6 15 6.6',
      `M7 10.6L${round(3 + capInset(p) * 0.7)} 8.4M17 10.6L${round(21 - capInset(p) * 0.7)} 8.4M6.6 14.4H${round(2.4 + capInset(p))}M17.4 14.4H${round(21.6 - capInset(p))}M7.4 18L${round(3.6 + capInset(p) * 0.7)} 20.4M16.6 18L${round(20.4 - capInset(p) * 0.7)} 20.4`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'site has an error', 'page wont load', 'app freezes', 'button doesnt work',
    'not working properly', 'six legs', 'beetle', 'ladybug', 'pest control', 'tell us whats broken',
    'technical problem', 'fix the code', 'bug', 'debug', 'report a bug', 'software bug', 'issue',
    'caterpillar', 'insect', 'defect', 'glitch', 'issue tracker', 'debugger', 'something is broken',
    'crash report',
  ],
  tr: [
    'site hata veriyor', 'sayfa açılmıyor', 'uygulama donuyor', 'düğme çalışmıyor', 'ekran dondu',
    'böyle olmaması lazım', 'yanlış çalışan yer', 'altı bacaklı', 'haşere', 'ilaçlama',
    'uğur böceği', 'teknik sorun bildir', 'hatayı bize yazın', 'yazılım arızası',
    'sivrisinek hamamböceği', 'hata ayıklama', 'böcek', 'tırtıl', 'yazılım hatası', 'hata bildir',
    'bozuk çalışıyor', 'program hatası', 'sorun kaydı', 'kurtçuk', 'yeşil tırtıl',
    'uygulama çöküyor', 'geliştirici hata', 'test hatası', 'arıza bildirimi',
  ],
};

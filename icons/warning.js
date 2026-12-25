import { dot, path } from '#draw';

export const about = {
  name: { en: 'Warning', tr: 'Uyarı' },
  hint: {
    en: 'Something needs attention, but work can go on.',
    tr: 'Dikkat isteyen bir durum var, işlem sürebilir.',
  },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['error', 'alert triangle', 'danger'], tr: ['dikkat', 'tehlike', 'ünlem', 'hata'] },
  aliases: {
    sfSymbols: ['exclamationmark.triangle'],
    lucide: ['triangle-exclamation-point', 'triangle-alert', 'alert-triangle'],
  },
};

export function draw(p) {
  return {
    body: [
      ((d) =>
        path(
          [
            [12, d > 0.5 ? 1 : 2],
            [21.6 + d, 21.4],
            [2.4 - d, 21.4],
          ],
          { ...p, radius: p.radius * 0.75 + 0.4 },
        ))(p.radius > 2.5 ? 1.9 : p.radius > 1.5 ? 0.9 : 0),
    ],
    details: ['M12 9V14'],
    dots: [dot(p, 12, 17.6)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'warning', 'caution', 'alert', 'attention', 'exclamation mark', 'warning triangle', 'danger',
    'be careful', 'alert triangle', 'heads up', 'exclamation triangle', 'important notice',
    'something looks off', 'watch out', 'be aware', 'proceed with care', 'read before you continue',
    'potential problem', 'needs your attention', 'hazard sign', 'yellow road sign', 'risk ahead',
    'beware', 'look out',
  ],
  tr: [
    'uyarı', 'dikkat', 'ünlem', 'üçgen ünlem', 'ünlem işareti', 'ikaz', 'uyarı işareti',
    'dikkat et', 'bir sorun var', 'tehlike', 'sarı üçgen', 'riskli', 'önemli not', 'emin misin',
    'uyarı mesajı', 'aman dikkat', 'gözden kaçırma', 'bir terslik var', 'önce şunu oku',
    'dikkat edilmesi gerekenler', 'tedbirli ol', 'yanlış giden bir şey', 'son ikaz', 'uyaralım',
    'sakıncalı olabilir', 'içinde ünlem olan üçgen', 'yoldaki üçgen tabela', 'devam etmeden bak',
    'kontrol etmen gerek', 'tehlikeli olabilir', 'sıkıntı çıkabilir',
  ],
};

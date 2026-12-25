import { round } from '#draw';

export const about = {
  name: { en: 'Progress', tr: 'İlerleme' },
  topic: 'Status and actions',
  sectors: ['software', 'education'],
  words: {
    en: ['progress ring', 'in progress', 'percent complete', 'completion'],
    tr: ['ilerleme halkası', 'yüzde olarak ilerleme', 'tamamlanma yüzdesi'],
  },
};

export function draw(p) {
  const wide = Math.max(2.8, p.weight * 1.6);
  const middle = 10 - wide / 2;
  const inner = round(10 - wide);
  const cap = round(wide / 2);
  const at = (r, degrees) =>
    `${round(12 + r * Math.sin((degrees * Math.PI) / 180))} ${round(12 - r * Math.cos((degrees * Math.PI) / 180))}`;
  const end = p.roundCaps ? `A${cap} ${cap} 0 0 1 ` : 'L';
  // Air between the band and the track, as an angle.
  const air = ((p.roundCaps ? cap + p.weight * 0.33 + 1.3 : 1.5) / middle) * 57.3;
  return {
    fineLines: [
      `M${at(middle, 225 + air)}A${round(middle)} ${round(middle)} 0 0 1 ${at(middle, 360 - air)}`,
    ],
    solid: [
      `M${at(10, 0)}A10 10 0 1 1 ${at(10, 225)}${end}${at(inner, 225)}A${inner} ${inner} 0 1 0 ${at(inner, 0)}${end}${at(10, 0)}z`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'progress', 'in progress', 'progress status', 'pending', 'partial', 'percentage', 'completion',
    'ongoing', 'stage', 'how far', 'progress ring', 'work in progress', 'half done',
    'sixty percent', 'daily goal ring', 'course progress', 'partly filled circle',
    'not finished yet', 'almost there', 'how much is left', 'continue where i left',
    'ring filling up', 'circle chart partly full', 'profile completeness', 'status report',
    'goal progress', 'percent ring', 'milestone reached', 'how is it going',
  ],
  tr: [
    'ilerleme', 'ilerleme durumu', 'devam ediyor', 'yüzde kaç', 'tamamlanma oranı', 'işlemde',
    'beklemede', 'sürüyor', 'ne kadar kaldı', 'kısmen tamamlandı', 'aşama', 'süreç', 'hazırlanıyor',
    'durum', 'yarısı bitti', 'bitmesine az kaldı', 'yarım kalan iş', 'hedefin ne kadarı',
    'kursun kaçta kaçı', 'bir kısmı dolu halka', 'günlük hedef', 'daha bitmedi',
    'nereye kadar geldim', 'az kaldı bitiyor', 'kaldığım yerden devam', 'yüzde yetmişteyim',
    'yarım çember', 'dolmakta olan halka', 'yuvarlak doluluk göstergesi', 'progres',
    'profil doluluğu', 'ne aşamada', 'iş ne durumda', 'ilerleme raporu', 'katedilen yol',
    'halkayı tamamla', 'merhale',
  ],
};

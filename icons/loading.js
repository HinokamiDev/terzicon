import { ray, round } from '#draw';

export const about = {
  name: { en: 'Loading', tr: 'Yükleniyor' },
  hint: { en: 'Work is in progress, please wait.', tr: 'İşlem sürüyor, bekleniyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['spinner', 'please wait'], tr: ['bekleyin', 'yükleme halkası'] },
};

export function draw(p) {
  if (p.contrast)
    return {
      solid: [...Array(8)].map((_, i) => ray(12, 12, i * 45, 5.2, 9.8, p.weight * 0.8)),
    };
  const a = p.roundCaps ? 9.8 - p.weight / 2 : 9.8;
  return {
    lines: [...Array(8)].map((_, i) => {
      const t = (i * Math.PI) / 4;
      const c = Math.cos(t);
      const q = Math.sin(t);
      return `M${round(12 + 5.2 * c)} ${round(12 + 5.2 * q)}L${round(12 + a * c)} ${round(12 + a * q)}`;
    }),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'loading', 'spinner', 'please wait', 'loader', 'in progress', 'processing', 'buffering',
    'spinning circle', 'loading wheel', 'throbber', 'working on it', 'busy indicator',
    'pending request', 'why is it slow', 'is it stuck', 'almost there', 'hang on',
    'going round and round', 'just a moment', 'taking forever', 'fetching results',
    'wheel of waiting', 'hold tight', 'getting things ready', 'still not open',
  ],
  tr: [
    'yükleniyor', 'bekleyin', 'lütfen bekleyin', 'yükleme halkası', 'dönen halka', 'dönen çember',
    'işlem sürüyor', 'yükleme', 'hazırlanıyor', 'işleniyor', 'sayfa açılıyor', 'donup kaldı mı',
    'dönen daire', 'biraz bekle', 'bekleme göstergesi', 'neden açılmıyor', 'ne kadar sürecek',
    'takıldı mı', 'dönüp duruyor', 'sabırla bekle', 'az kaldı', 'internetim yavaş mı',
    'ödemeniz alınıyor', 'dönüp duran şey', 'sayfa gelmedi hala', 'bir dakika lütfen',
    'sonuçlar getiriliyor', 'fırıldak', 'açılmasını bekliyorum', 'hazır olunca göster',
    'kesik çizgili halka',
  ],
};

import { capInset, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Ad', tr: 'Reklam alanı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['advertisement', 'sponsored', 'ads', 'commercial'],
    tr: ['ilan', 'sponsorlu', 'reklam alanı', 'tanıtım'],
  },
};

export function draw(p) {
  const c = capInset(p) * 0.6;
  const h = p.weight / 2;
  return {
    body: [path(rect(2, 3.4, 20, 17.2), p)],
    details: [
      line(
        [
          [5.4 + c, 16 - c],
          [8.5, 8 + c],
          [11.6 - c, 16 - c],
        ],
        evenRadius(p, 0.4),
      ),
      'M6.8 13.6H10.2',
      `M${round(13.4 + h)} ${round(8 + h * 0.8)}H14.8A3 3 0 0 1 14.8 ${round(16 - h * 0.8)}H${round(13.4 + h)}z`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ad', 'advert', 'sponsored content', 'paid content', 'ad banner', 'banner ad', 'promoted post',
    'remove ads', 'no ads', 'ad free', 'advertise with us', 'ad space', 'video ad', 'ad campaign',
    'why this ad', 'ad settings', 'paid partnership', 'annoying ads', 'ad blocker',
    'get rid of ads', 'place an ad', 'letters a and d', 'become a sponsor', 'classifieds',
    'skip this ad', 'ad agency', 'reach more customers', 'ppc', 'ad revenue',
  ],
  tr: [
    'reklamlar', 'sponsorlu içerik', 'reklamları kaldır', 'reklamsız', 'reklam ver',
    'ücretli tanıtım', 'reklam bandı', 'banner', 'öne çıkarılan gönderi', 'reklam kampanyası',
    'bu reklamı neden görüyorum', 'reklam ayarları', 'video reklamı', 'ticari iş birliği',
    'reklam panosu', 'reklamı geç', 'reklam yayınla', 'her yerde karşıma çıkıyor',
    'reklam çıkmasın', 'reklam engelleyici', 'adblock', 'google reklamı', 'reklam verin', 'mecra',
    'ilan ver', 'reklam yeri kiralama', 'köşesinde ad yazan', 'reklamı kapat',
    'neden bana gösteriyorsun', 'reklam geliri', 'adsense', 'reklam ajansı', 'sponsor ol',
  ],
};

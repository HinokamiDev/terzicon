import { circle, line, noRadius } from '#draw';

export const about = {
  name: { en: 'Accessibility', tr: 'Erişilebilirlik' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: [], tr: ['engelli', 'engelsiz iletişim'] },
  aliases: { sfSymbols: ['accessibility', 'figure'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    dots: [circle(12, 6.9, 1.7)],
    details: [
      'M7 10.6H17M12 10.6V13.6',
      line(
        [
          [9.2, 18],
          [12, 13.4],
          [14.8, 18],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'accessibility', 'accessible', 'disability', 'wheelchair', 'a11y', 'disabled access',
    'universal access', 'accessibility options', 'inclusive', 'handicap', 'assistive',
    'special needs', 'screen reader', 'larger text', 'is there a ramp', 'high contrast',
    'step free entrance', 'person with arms out', 'easy to use for everyone', 'sign language',
    'hard of hearing', 'low vision', 'elevator access', 'person in circle',
  ],
  tr: [
    'erişilebilirlik', 'engelli', 'engelsiz', 'tekerlekli sandalye', 'engelli erişimi',
    'engelsiz iletişim', 'herkes için erişim', 'kolları açık insan', 'erişim ayarları',
    'özel ihtiyaç', 'engelli girişi', 'görme engelli desteği', 'işitme engelli desteği',
    'kapsayıcı tasarım', 'yazıları göremiyorum büyüt', 'rampa var mı', 'asansör var mı',
    'yürüyemiyorum', 'ekran okuyucu', 'engelli dostu', 'yaşlılar için kolay kullanım',
    'yüksek kontrast', 'daire içinde insan', 'işaret dili', 'malul', 'bana uygun hale getir',
    'klavyeyle gezinme', 'sakat arkadaşım gelebilir mi', 'erişim kolaylığı', 'eşit kullanım',
  ],
};

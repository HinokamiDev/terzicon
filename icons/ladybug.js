import { capInset, circle, mirrorPath, round } from '#draw';

export const about = {
  name: { en: 'Ladybug', tr: 'Uğur böceği' },
  topic: 'Weather and nature',
  sectors: ['baby', 'home', 'books'],
  words: {
    en: ['ladybird', 'beetle', 'lucky bug', 'spotted beetle'],
    tr: ['uç uç böceği', 'uğur', 'benekli böcek', 'gelin böceği'],
  },
};

/** Round spotted shell; the head is dark. */
export function draw(p) {
  const c = capInset(p) * 0.7;
  const legs = [
    `M5.4 10L${round(2.2 + c)} 8.2`,
    `M4.6 14.4H${round(1.8 + capInset(p))}`,
    `M5.8 18.4L${round(2.8 + c)} 20.6`,
  ];
  return {
    body: [circle(12, 14, 8)],
    solid: ['M6.6 8.2C7 5.4 9.2 4 12 4C14.8 4 17 5.4 17.4 8.2C14 5.6 10 5.6 6.6 8.2z'],
    lines: [
      ...legs,
      ...legs.map(mirrorPath),
      `M9.6 4.8L${round(8 + c)} ${round(2 + c)}M14.4 4.8L${round(16 - c)} ${round(2 + c)}`,
    ],
    details: ['M12 7V21'],
    dots: [8, 16]
      .map((x) => circle(x, 12.2, 1.45))
      .concat([8.6, 15.4].map((x) => circle(x, 16.8, 1.45))),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ladybug', 'ladybird', 'spotted beetle', 'red bug with black dots', 'lucky bug',
    'good luck charm', 'garden helper', 'eats aphids', 'spring insect', 'polka dot bug',
    'little red beetle', 'lands on your finger', 'make a wish', 'cute bug', 'seven spots',
    'bug with dots', 'kindergarten bug', 'natural pest control', 'black spots on red', 'miraculous',
    'crawls on a leaf', 'brings good luck', 'round red insect', 'children book bug',
    'shell opens to fly', 'organic garden insect', 'bishy barnaby', 'dotted wings',
  ],
  tr: [
    'uğur böceği', 'uç uç böceği', 'benekli böcek', 'kırmızı siyah noktalı böcek',
    'şans getiren böcek', 'uğur getiren', 'uç uç uğur böceği', 'gelin böceği', 'elime kondu',
    'dilek tutmak', 'bahar böceği', 'yaprak biti yiyen', 'sevimli böcek', 'noktalı böcek',
    'yedi noktalı', 'kırmızı böcek', 'terlik pabuç alacak', 'şans böceği', 'bahçe dostu böcek',
    'sırtında siyah noktalar', 'kırmızı benekli minik', 'mucize dizisi', 'yaprakta yürüyen kırmızı',
    'bahçedeki kırmızı böcek', 'elinden uçup giden', 'çocuk kitabı böceği', 'yuvarlak sırtlı böcek',
    'organik tarım böceği', 'uğurlu', 'ilkbahar', 'kanadı kırmızı kabuk', 'uğur böcekleri',
    'annen sana terlik alacak',
  ],
};

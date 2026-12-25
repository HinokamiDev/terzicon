import { capInset, circle, line, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Medal', tr: 'Madalya' },
  topic: 'Games and culture',
  sectors: ['software', 'education'],
  words: {
    en: ['award', 'achievement', 'winner', 'first place', 'best'],
    tr: ['birincilik', 'ödül', 'başarı', 'yıldızlı madalya', 'en iyi'],
  },
  aliases: { sfSymbols: ['medal'] },
};

export function draw(p) {
  return {
    body: [circle(12, 15, 7)],
    lines: [
      line(
        [
          [6.2, 2 + capInset(p)],
          [9.6, 8.6],
        ],
        noRadius(p),
      ),
      line(
        [
          [17.8, 2 + capInset(p)],
          [14.4, 8.6],
        ],
        noRadius(p),
      ),
    ],
    ...(p.simple
      ? {
          solid: [circle(12, 15, 2)],
          selected: {
            dots: [circle(12, 15, 2)],
            solid: null,
          },
        }
      : {
          dots: [
            path(
              [...Array(10)].map((_, i) => {
                const a = -Math.PI / 2 + (i * Math.PI) / 5;
                const size = i % 2 ? 1.7 : 3.7;
                return [
                  round(12 + size * Math.cos(a)),
                  round(15.2 + size * Math.sin(a)),
                  i % 2 ? 0 : 0.25,
                ];
              }),
              p,
            ),
          ],
        }),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'round thing on a ribbon', 'worn around the neck', 'silver medal', 'bronze medal', 'runner up',
    'second place', 'our awards', 'award winning', 'my badges', 'best seller',
    'most popular choice', 'recognition', 'medal', 'gold medal', 'honor', 'winner', 'prize',
    'medallion', 'ribbon medal', 'olympics', 'achievement', 'decoration', 'first prize', 'merit',
  ],
  tr: [
    'boyna asılan yuvarlak', 'yarışta aldım', 'sporcuya takılan', 'birinciye verilen',
    'altın gümüş bronz', 'ikincilik', 'üçüncülük', 'nişan takmak', 'liyakat', 'başarılarım',
    'rozetlerim', 'en çok satan', 'en çok tercih edilen', 'ödüllü ürün', 'aldığımız ödüller',
    'madalya', 'kurdeleli madalya', 'altın madalya', 'derece', 'birincilik', 'boyna takılan ödül',
    'yarışma ödülü', 'sporcu başarısı', 'şeref', 'nişan', 'madalyon', 'kazandım', 'olimpiyat',
    'üstün başarı',
  ],
};

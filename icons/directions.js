import { circle, line, mapPin, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Directions', tr: 'Yol tarifi' },
  hint: { en: 'How to get there.', tr: 'Oraya nasıl gidileceği.' },
  topic: 'Stores and places',
  sectors: ['core'],
  words: { en: ['route', 'navigate'], tr: ['yol tarifi al', 'nasıl gidilir'] },
  aliases: {
    sfSymbols: ['arrow.triangle.turn.up.right.diamond', 'arrow.trianglehead.turn.up.right.diamond'],
  },
};

export function draw(p) {
  return {
    body: [
      ((d) =>
        path(
          [
            [12, 2 - d, 0.6],
            [22 + d, 12, 0.6],
            [12, 22 + d, 0.6],
            [2 - d, 12, 0.6],
          ],
          { ...p, radius: Math.max(p.radius, 0.9) },
        ))(p.radius > 2.5 ? 0.7 : p.radius > 1.6 ? 0.4 : 0.2),
    ],
    details: [
      line(
        [
          [8.7, 15.2],
          [8.7, 11.2, 0.4],
          [14.8, 11.2],
        ],
        p,
      ),
      line(
        [
          [12.9, 8.4],
          [15.7, 11.2],
          [12.9, 14],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  sign: {
    name: { en: 'Directions, sign', tr: 'Yol tarifi, levha' },
    words: { en: ['direction sign'], tr: ['yön levhası'] },
    draw,
  },
  pin: {
    name: { en: 'Directions, pin', tr: 'Yol tarifi, iğne' },
    words: { en: ['rota', 'route'], tr: ['güzergah'] },
    maxWeight: 2.1,
    draw: (p) => ({
      body: [mapPin(16.2, 16.6, 0.725)],
      holes: p.weight >= 1.8 ? null : [circle(16.2, 7.9, 2.1)],
      selected: {
        holes: [circle(16.2, 7.9, 2.1)],
      },
      lines: [
        line(
          [
            [4.4, 7],
            [4.4, 20.4],
            [16.2, 20.4],
          ],
          { ...p, corners: null, radius: p.radius ? 3.4 : 0 },
        ),
      ],
      solid: [
        p.roundCaps || p.roundDots
          ? circle(4.4, 5.6, 2.4)
          : path(rect(2.2, 3.4, 4.4, 4.4), noRadius(p)),
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'directions', 'get directions', 'route', 'navigate', 'how to get there', 'navigation',
    'signpost', 'way', 'turn right sign', 'take me there', 'path', 'guide me', 'im lost which way',
    'shortest way', 'how do i reach you', 'turn arrow', 'plan my route', 'bearing', 'wayfinding',
    'which road', 'start navigation', 'driving route', 'lead me', 'turn by turn',
  ],
  tr: [
    'yol tarifi', 'yol tarifi al', 'nasıl gidilir', 'rota', 'güzergah', 'yön', 'yön tabelası',
    'oraya nasıl giderim', 'navigasyon', 'beni oraya götür', 'yönlendirme', 'sağa dönüş oku',
    'adrese git', 'tarif al', 'yolu bilmiyorum', 'kayboldum', 'mağazaya nasıl gelirim',
    'arabayla kaç dakika', 'en kısa yol', 'istikamet', 'hangi yoldan gideyim', 'buraya götür',
    'yolu göster', 'nereden döneceğim', 'toplu taşımayla nasıl gelinir', 'dönüş oku',
    'köşeyi dönen ok', 'gidiş yolu', 'yola koyul', 'adres tarifi',
  ],
};

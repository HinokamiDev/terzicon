import { evenRadius, line, noRadius, path, rect, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Send to back', tr: 'Arkaya gönder' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['move to back', 'send backward', 'to back'],
    tr: ['en arkaya gönder', 'alta taşı', 'arkaya al'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.8);
  const tip = round(22 - tipInset(p));
  return {
    // The other square is on top now and the arrow goes down; bring-to-front turned around.
    body: [path(rect(2, 2, 12.4, 12.4), soft)],
    solid: [path(rect(11, 11, 11, 11), soft)],
    gap: [path(rect(9.4, 9.4, 14.6, 14.6), soft)],
    lines: [
      `M5.8 17V${tip}`,
      line(
        [
          [3.3, round(tip - 2.5)],
          [5.8, tip],
          [8.3, round(tip - 2.5)],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'send to the bottom', 'move layer down', 'bottom layer', 'put behind', 'behind the others',
    'z index down', 'push to back', 'move backward', 'lower the layer', 'it covers everything',
    'square behind', 'arrange to back', 'make it the background', 'send behind text',
    'picture is covering my text', 'cannot see what is under', 'put it underneath', 'layer order',
    'overlapping squares', 'use as backdrop', 'watermark behind', 'bottom of the pile',
    'stacking order', 'word behind text', 'hide behind', 'rearrange layers',
  ],
  tr: [
    'en alta gönder', 'katmanı alta al', 'bir arkaya gönder', 'diğerlerinin arkasına al',
    'altta dursun', 'arkadaki kare', 'yazının arkasına al', 'önünü kapatıyor', 'nesneyi arkaya al',
    'en alt katman', 'arkada görünsün', 'arka plana gönder', 'görseli arkaya at',
    'düzenle arkaya gönder', 'resim yazının üstüne bindi', 'yazı görünmüyor resim kapatmış',
    'alttakini göremiyorum', 'arka tarafa at', 'geriye koy', 'dibe yolla', 'iki kare üst üste',
    'öndekini alta geçir', 'katman sırası', 'sırasını en alta', 'zemine al', 'fon yap',
    'filigran yap', 'z index', 'kartı destenin altına koy', 'wordde metnin arkasına',
  ],
};

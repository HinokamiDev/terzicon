import { evenRadius, line, noRadius, path, rect, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Bring to front', tr: 'Öne getir' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['move to front', 'bring forward', 'to front'],
    tr: ['en öne getir', 'üste taşı', 'öne taşı'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.8);
  const tip = round(2 + tipInset(p));
  return {
    // The filled square lies on top and the arrow goes up; send-to-back is this one turned around.
    body: [path(rect(9.6, 9.6, 12.4, 12.4), soft)],
    solid: [path(rect(2, 2, 11, 11), soft)],
    gap: [path(rect(0, 0, 14.6, 14.6), soft)],
    lines: [
      `M18.2 ${tip}V7`,
      line(
        [
          [15.7, round(tip + 2.5)],
          [18.2, tip],
          [20.7, round(tip + 2.5)],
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
    'bring to the top', 'move layer up', 'top layer', 'put on top', 'in front of the others',
    'z index up', 'layer order', 'stacking order', 'hidden behind another', 'arrange to front',
    'raise the layer', 'object is covered', 'square in front', 'show it on top',
    'text is behind the photo', 'top of the pile', 'foreground', 'logo is hidden underneath',
    'step to the front', 'shuffle to top', 'cover the others', 'layer above everything',
    'pull it forward', 'unhide shape behind', 'frontmost', 'something is covering it',
  ],
  tr: [
    'en üste getir', 'öne çıkar katmanı', 'katmanı üste al', 'bir öne getir',
    'diğerlerinin önüne al', 'üstte dursun', 'öndeki kare', 'arkada kaldı', 'katman sırası',
    'nesneyi öne al', 'altta kalanı üste çıkar', 'en üst katman', 'önde görünsün',
    'düzenle öne getir', 'resim yazının arkasında kaldı', 'üstünü kapatıyor öne al',
    'logo görünmüyor altta', 'perdenin önüne çıkar', 'en önde dursun', 'kağıdı destenin üstüne koy',
    'ön plana al', 'arkadakini çıkar', 'sıralamada en üste', 'sahnenin önüne geç',
    'z index yükselt', 'yazı fotoğrafın altında kalmış', 'üst katmana gönder',
    'saklanan şekli göster', 'ön sıraya geçir',
  ],
};

import { circle, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Rotate left', tr: 'Sola döndür' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: {
    en: ['turn left', 'rotate counterclockwise', 'spin left', 'anticlockwise'],
    tr: ['sola çevir', 'saat yönünün tersine döndür', 'sola dön', 'sola yatır'],
  },
};

export function draw(p) {
  const r = 7.6;
  const x = round(22 - p.weight / 2 - r);
  const tip = round(17 - tipInset(p));
  return {
    lines: [
      `M${round(x + r * 0.42)} ${round(12.2 + r * 0.908)}A${r} ${r} 0 1 0 ${round(x - r)} 12.2V${round(tip - 0.4)}`,
      line(
        [
          [round(x - r + 3.1), round(tip - 3.1)],
          [round(x - r), tip],
          [round(x - r - 3.1), round(tip - 3.1)],
        ],
        noRadius(p),
      ),
    ],
    solid: [circle(x, 12.2, 1.9)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rotate anticlockwise', 'rotate counter clockwise', 'turn image left', 'turn it to the left',
    'rotate photo left', 'ninety degrees left', 'circular arrow to the left', 'left turn arrow',
    'spin the other way', 'rotate ccw', 'turn page left', 'rotate the object left',
    'arrow around a dot', 'turn back a quarter', 'photo came out sideways',
    'picture is on its side', 'fix sideways scan', 'against the clock', 'opposite way to a clock',
    'minus ninety degrees', 'arrow curling left', 'ccw', 'turn the wheel left', 'rotate backwards',
    'unscrew direction', 'lefty loosey',
  ],
  tr: [
    'resmi sola çevir', 'görseli sola döndür', 'fotoğrafı sola çevir', 'doksan derece sola',
    'sayfayı sola döndür', 'saatin tersine çevir', 'sola dönen daire',
    'yan duran fotoğrafı doğrult', 'sola doğru tur', 'nokta etrafında dönen ok',
    'nesneyi sola döndür', 'çeyrek tur sola', 'ters yöne döndür', 'sola yan yatır',
    'fotoğraf yan çıktı', 'resim yan duruyor düzelt', 'ters çekmişim çevir', 'geriye doğru döndür',
    'saatin gittiği yönün tersi', 'sola kıvrılan ok', 'sola kıvrık ok', 'eksi doksan derece',
    'telefonu yan tutmuşum', 'belgeyi düz çevir', 'taranan sayfa yamuk', 'sola doğru devir',
    'direksiyonu sola kır', 'tavaf yönü', 'rotasyon sola',
  ],
};

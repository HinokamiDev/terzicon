import { capInset, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Square root', tr: 'Karekök' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['root', 'radical sign', 'radical', 'root sign'],
    tr: ['kök', 'kök işareti', 'kök alma', 'köklü sayı'],
  },
};

export function draw(p) {
  const top = round(2.8 + p.weight / 2);
  return {
    lines: [
      line(
        [
          [round(2 + capInset(p)), 13],
          [5.4, 13],
          [9, 20.4],
          [13.4, top],
          [round(22 - capInset(p)), top],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'square root of a number', 'root of nine', 'scientific calculator', 'algebra', 'math formula',
    'tick with a roof', 'check mark with a line', 'pythagoras', 'quadratic formula',
    'take the root', 'math homework', 'surd', 'maths lesson', 'advanced calculation',
    'radical expression', 'sqrt', 'long tick over number', 'root key on calculator', 'cube root',
    'what times itself', 'v with a line', 'solve equation', 'root of sixteen', 'eighth grade math',
    'insert formula', 'inverse of squared',
  ],
  tr: [
    'karekök al', 'kareköklü ifadeler', 'köklü ifadeler', 'dokuzun karekökü',
    'bilimsel hesap makinesi', 'kök içinde', 'kök dışına çıkar', 'matematik formülü',
    'matematik dersi', 'cebir', 'çatılı tik işareti', 'pisagor', 'üslü ve köklü', 'matematik ödevi',
    'sayının kökü', 'kare kök', 'sayının üstünü örten çizgi', 'v harfinden sonra çizgi',
    '16nın karesi değil kökü', 'kareköklü sayılar', 'sekizinci sınıf matematik', 'lgs matematik',
    'hesap makinesinde kök tuşu', 'matematik sembolü tik gibi', 'formül ekle', 'küpkök',
    'kök hesaplama', 'kökünü bul', 'pisagor bağıntısı', 'denklem çözmek',
  ],
};

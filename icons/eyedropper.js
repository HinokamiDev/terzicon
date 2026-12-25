import { evenRadius, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Eyedropper', tr: 'Damlalık' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['color picker', 'pick colour', 'pipette'],
    tr: ['renk seç', 'ekrandan renk al', 'pipet'],
  },
  aliases: { sfSymbols: ['eyedropper'] },
};

export function draw(p) {
  return {
    body: [
      rotatePath(
        path(
          [
            [9.2, 10.4, 0],
            [14.8, 10.4, 0],
            [14.8, 20.4],
            [12, 24],
            [9.2, 20.4],
          ],
          evenRadius(p, 0.8),
        ),
        45,
      ),
    ],
    solid: [
      rotatePath(path(rect(9.4, 0, 5.2, 7.4, { radius: 2.4 }), p), 45),
      rotatePath(path(rect(6.8, 7, 10.4, 3), evenRadius(p, 0.8)), 45),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'eyedropper tool', 'color sampler', 'grab a colour', 'what colour is this', 'copy colour',
    'get hex code', 'pick from image', 'colour dropper', 'sample colour', 'match the colour',
    'screen colour picker', 'glass dropper', 'slanted tube with tip', 'lab dropper',
    'find logo colour', 'ink dropper', 'capture colour', 'sampling tool',
  ],
  tr: [
    'renk alıcı', 'renk toplayıcı', 'renk damlalığı', 'bu rengi al',
    'aynı rengi kullanmak istiyorum', 'resimden renk çek', 'renk kodunu öğren', 'bu hangi renk',
    'renk örneği al', 'rengi kopyala', 'renk seçici araç', 'cam tüpçük', 'ucu sivri tüp',
    'eğik damlalık', 'laboratuvar damlalığı', 'ilaç damlatma çubuğu', 'renk kap',
    'logodaki rengi bul', 'hex kodu al', 'tasarım renk aracı', 'ekrandan ton seç', 'damlatıcı',
    'rengi yakala', 'renk emme aleti', 'örnekleme aracı', 'boyanın aynısını bul',
  ],
};

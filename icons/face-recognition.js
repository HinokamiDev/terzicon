import { evenRadius, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Face recognition', tr: 'Yüz tanıma' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['face id', 'face scan', 'face unlock', 'biometric', 'verify identity'],
    tr: ['yüzle giriş', 'yüz tarama', 'kimlik doğrulama', 'selfie doğrulama'],
  },
  aliases: { sfSymbols: ['faceid'] },
};

export function draw(p) {
  const a = round(2 + p.weight / 2);
  const b = round(22 - p.weight / 2);
  const q = evenRadius(p, 3);
  return {
    lines: [
      line(
        [
          [a, 7.6],
          [a, a],
          [7.6, a],
        ],
        q,
      ),
      line(
        [
          [16.4, a],
          [b, a],
          [b, 7.6],
        ],
        q,
      ),
      line(
        [
          [b, 16.4],
          [b, b],
          [16.4, b],
        ],
        q,
      ),
      line(
        [
          [7.6, b],
          [a, b],
          [a, 16.4],
        ],
        q,
      ),
      'M8.4 8.6V10.2M15.6 8.6V10.2',
      'M8.4 15.2A5.2 5.2 0 0 0 15.6 15.2',
      ...(p.simple
        ? []
        : [
            line(
              [
                [12.4, 8.6],
                [12.4, 12.4],
                [11, 12.4],
              ],
              noRadius(p),
            ),
          ]),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'facial recognition', 'sign in with face', 'scan my face', 'look at the camera',
    'face in a frame', 'smiley in corners', 'biometric login', 'unlock with my face',
    'passwordless login', 'face check', 'register face', 'liveness check', 'confirm its me',
    'position your face', 'face authentication', 'selfie check', 'recognise me', 'camera login',
    'face sign in', 'face verification',
  ],
  tr: [
    'yüz okutma', 'yüzümle aç', 'yüzünü göster', 'yüzle onayla', 'kameraya bak', 'yüzümü tanısın',
    'yüz kilidi', 'biyometrik giriş', 'biyometrik doğrulama', 'köşeli çerçevede yüz',
    'çerçeve içinde gülen surat', 'şifresiz giriş', 'yüzle ödeme onayı', 'yüzümü okut',
    'telefonu bakarak açmak', 'yüz kaydet', 'yüzünüzü okutun', 'kimliğini kanıtla',
    'ben olduğumu anlasın', 'yüz taraması yap', 'canlılık kontrolü', 'yüzle imza', 'yüz okuma',
    'kamerayla giriş', 'yüzünü çerçeveye yerleştir', 'gerçek kişi doğrulaması',
  ],
};

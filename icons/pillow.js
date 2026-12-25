export const about = {
  name: { en: 'Pillow', tr: 'Yastık' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['cushion', 'throw pillow', 'bed pillow'],
    tr: ['kırlent', 'uyku yastığı', 'dekoratif yastık'],
  },
};

export function draw() {
  return {
    body: [
      'M4.6 2.6C8 4.4 16 4.4 19.4 2.6C21.2 2 22 2.8 21.4 4.6C19.6 8 19.6 16 21.4 19.4C22 21.2 21.2 22 19.4 21.4C16 19.6 8 19.6 4.6 21.4C2.8 22 2 21.2 2.6 19.4C4.4 16 4.4 8 2.6 4.6C2 2.8 2.8 2 4.6 2.6z',
    ],
    details: ['M9 9L10.2 10.2M15 9L13.8 10.2M9 15L10.2 13.8M15 15L13.8 13.8'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pillows', 'sleeping pillow', 'head pillow', 'cushions', 'decorative cushion',
    'scatter cushion', 'pillowcase', 'cushion cover', 'orthopedic pillow', 'memory foam pillow',
    'feather pillow', 'something soft for your head', 'puffy square', 'bedding',
    'neck support pillow', 'extra pillow', 'pillow menu', 'comfy sleep', 'sore neck in bed',
  ],
  tr: [
    'yastık modelleri', 'baş yastığı', 'yatak yastığı', 'ortopedik yastık', 'visko yastık',
    'kuş tüyü yastık', 'yumuşak minder', 'koltuk yastığı', 'süs yastığı', 'kırlent kılıfı',
    'yastık kılıfı', 'başımı koyduğum şey', 'uyurken başın altına', 'boynum ağrıyor uyurken',
    'kare şişkin şey', 'köşeleri sivri pofuduk', 'sarılınan yumuşak şey', 'yatak tekstili',
    'dolgu yastık', 'boyun yastığı', 'bebek yastığı', 'rahat uyku', 'yastık seç',
    'otelde ek yastık', 'yastık menüsü',
  ],
};

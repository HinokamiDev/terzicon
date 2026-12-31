import { circle } from '#draw';

export const about = {
  name: { en: 'Boy', tr: 'Erkek çocuk' },
  topic: 'Baby and kids',
  sectors: ['baby', 'fashion', 'education'],
  words: { en: ['little boy', 'male child', 'son'], tr: ['oğlan', 'oğlan çocuğu', 'erkek evlat'] },
};

const FRINGE = 'M3.11 10.6C8 10.4 12.6 9 14.4 5.8C15.4 8.4 18 10 20.89 10.6';

/** Short hair, parted to one side, so the ears show. */
export function draw() {
  const ears = 'M3.6 10.6A1.9 1.9 0 0 0 3.6 14.4zM20.4 10.6A1.9 1.9 0 0 1 20.4 14.4z';
  return {
    body: [circle(12, 12, 9)],
    dots: [circle(8.7, 12.4, 1.3), circle(15.3, 12.4, 1.3)],
    details: ['M9.2 15.6A4.6 4.6 0 0 0 14.8 15.6'],
    solid: [FRINGE + 'A9 9 0 0 0 3.11 10.6z', ears],
    selected: { details: ['M9.2 15.6A4.6 4.6 0 0 0 14.8 15.6', FRINGE], solid: [ears] },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'boy', 'little boy', 'young boy', 'male child', 'son', 'my son', 'grandson', 'brother',
    'boys section', 'boys clothing', 'schoolboy', 'lad', 'gifts for boys', 'boy face',
    'for him kids', 'short hair kid', 'little brother', 'young lad', 'nephew', 'baby boy',
    'little man', 'boy with short hair', 'kindergarten boy', 'boys shoes',
  ],
  tr: [
    'erkek çocuk', 'oğlan', 'oğlan çocuğu', 'oğlum', 'oğlum için', 'erkek evlat', 'erkek torun',
    'erkek kardeş', 'erkek öğrenci', 'erkek çocuk reyonu', 'erkek çocuk giyim', 'erkek çocuk yüzü',
    'küçük bey', 'erkek çocuğa hediye', 'erkek çocuk ayakkabı', 'kısa saçlı çocuk yüzü',
    'ilkokul öğrencisi erkek', 'erkek bebek', 'delikanlı', 'yeğen', 'cinsiyet erkek çocuk',
    'sünnet çocuğu', 'küçük erkek kardeş', 'haylaz çocuk', 'ortaokullu oğlan',
    'erkek çocuk kıyafeti', 'küçük adam', 'erkek anaokulu öğrencisi',
  ],
};

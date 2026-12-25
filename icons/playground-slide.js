import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Playground slide', tr: 'Kaydırak' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: {
    en: ['slide', 'kids area', 'garden toy'],
    tr: ['çocuk oyun alanı', 'kay', 'bahçe oyuncağı'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2 + p.weight / 2)} ${round(22 - capInset(p))}V${round(2 + capInset(p))}M9 ${round(22 - capInset(p))}V${round(2 + capInset(p))}`,
      p.simple ? 'M3 9H9M3 15H9' : 'M3 7.4H9M3 12.4H9M3 17.4H9',
      `M9 7.4C14.6 7.4 13.4 20.6 ${round(22 - capInset(p))} 20.6`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kids slide', 'slip down', 'climb up slide down', 'water slide', 'inflatable slide', 'play set',
    'toddler slide', 'plastic slide', 'sliding board', 'slippery dip', 'chute',
    'children play area', 'playground equipment', 'fun for kids', 'backyard play', 'pool slide',
    'family resort fun', 'go down the slide', 'ladder and ramp',
  ],
  tr: [
    'kaydıraklı park', 'aşağı kayılan şey', 'merdivenle çık kay', 'parktaki kaydırak',
    'su kaydırağı', 'aqua park', 'şişme kaydırak', 'çocuklar kaysın', 'oyun parkı ekipmanı',
    'çocuk eğlencesi', 'kayma oyuncağı', 'plastik kaydırak', 'bebek kaydırağı', 'kaymak istiyorum',
    'anaokulu oyun aleti', 'tepeden aşağı kay', 'oyun evi', 'site çocuk parkı', 'havuz kaydırağı',
    'çocuk dostu tesis', 'kaydıraktan inmek', 'bahçeye çocuk eğlencesi', 'eğimli oluk',
    'dışarıda çocuk oyunu', 'park aleti', 'otelde çocuk eğlencesi',
  ],
};

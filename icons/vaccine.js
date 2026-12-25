import { evenRadius, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Vaccine', tr: 'Aşı' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['syringe', 'injection', 'shot', 'jab'],
    tr: ['iğne', 'şırınga', 'enjeksiyon', 'aşı ol'],
  },
  aliases: { sfSymbols: ['syringe'] },
};

export function draw(p) {
  return {
    body: [rotatePath(path(rect(8, 6.4, 8, 11), evenRadius(p, 1)), 45)],
    lines: [rotatePath('M12 17.4L12 22.8', 45), rotatePath('M12 6.4L12 1.7M8.9 1.7L15.1 1.7', 45)],
    details: p.simple ? null : [rotatePath('M8 10L11 10M8 13.6L11 13.6', 45)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'need a flu shot', 'childs vaccines', 'afraid of needles', 'goes in the arm', 'insulin',
    'booster', 'blood test', 'travel vaccines', 'vaccination card', 'botox', 'get vaccinated',
    'flu jab', 'syringe', 'injection', 'needle', 'vaccine', 'vaccination', 'shot', 'jab',
    'blood draw', 'nurse', 'inject', 'immunization', 'medical',
  ],
  tr: [
    'aşı olmam lazım', 'çocuğumun aşısı', 'grip aşısı', 'iğneden korkarım', 'kola yapılan', 'serum',
    'insülin', 'kan vermek', 'kan tahlili', 'aşı kartı', 'seyahat aşıları', 'uyuşturma iğnesi',
    'botoks', 'aşı takvimim', 'hepatit aşısı', 'şırınga', 'enjektör', 'iğne', 'aşı',
    'iğne yaptırmak', 'kan alma', 'aşı randevusu', 'serum iğnesi', 'enjeksiyon', 'hemşire',
    'aşı takvimi', 'sağlık ocağı', 'dolgu iğnesi', 'aşı oldum mu', 'ilaç iğnesi',
  ],
};

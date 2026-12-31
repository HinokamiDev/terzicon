import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Pi', tr: 'Pi sayısı' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['pi symbol', 'pi number', 'greek letter pi', 'circle constant'],
    tr: ['pi', 'pi işareti', 'pi simgesi', 'yunan harfi pi'],
  },
};

export function draw(p) {
  const top = round(3.4 + p.weight / 2);
  const low = round(20.6 - p.weight / 2);
  return {
    lines: [
      `M${round(2 + capInset(p))} 8.4C3.4 ${round(top + 0.6)} 5 ${top} 7.4 ${top}H${round(22 - capInset(p))}`,
      `M8.8 ${top}C8.8 11.6 8 16.6 5 ${low}`,
      `M15.8 ${top}V16.2C15.8 ${round(low - 0.4)} 17 ${low} 18.2 ${low}C19.4 ${low} 20.4 ${round(low - 0.6)} 21 17.6`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'three point one four', 'circumference of a circle', 'area of a circle', 'pi day',
    'geometry lesson', 'math constant', 'maths class', 'trigonometry', 'radians', 'circle formula',
    'mathematics', 'two legs and a roof', 'never ending number', 'irrational number',
    'digits of pi', 'math teacher', '22 over 7', 'march 14', 'greek character',
    'looks like a table', 'math lover', 'circle ratio', '3.14159', 'stem subject',
    'circumference over diameter', 'raspberry pi',
  ],
  tr: [
    'üç virgül on dört', '3 14', 'dairenin alanı', 'dairenin çevresi', 'çemberin çevresi',
    'pi günü', 'geometri dersi', 'matematik sabiti', 'matematik', 'sonsuz giden sayı',
    'irrasyonel sayı', 'trigonometri', 'radyan', 'pi kaç', 'iki bacaklı işaret',
    'matematik öğretmeni', '22 bölü 7', 'masa gibi matematik işareti', 'yunan harfi', '3,14',
    'çember hesabı', '14 mart', 'formüldeki yunan harfi', 'çapın çevreye oranı',
    'üstü çizgili iki bacak', 'lise matematiği', 'daire formülü', 'bilimsel hesap',
    'pi sayısının basamakları', 'virgülden sonrası bitmeyen',
  ],
};

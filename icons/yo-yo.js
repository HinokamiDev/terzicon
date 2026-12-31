import { circle } from '#draw';

export const about = {
  name: { en: 'Yo yo', tr: 'Yoyo' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: {
    en: ['yoyo', 'string toy', 'spinning toy'],
    tr: ['yo yo', 'ipli oyuncak', 'dönen oyuncak'],
  },
};

export function draw(p) {
  return {
    body: [circle(8.9, 15.1, 6.9)],
    details: p.simple ? null : [circle(8.9, 15.1, 3)],
    dots: p.simple ? [circle(8.9, 15.1, 2)] : null,
    // The string leaves the disc in a wave and ends in the loop for the finger.
    lines: ['M8.9 9C8.7 1.6 12.8 8.4 17 5.6', circle(19, 4.6, 2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'up and down', 'classic toy', 'childrens toy', 'retro toy', 'skill toy', 'bounce back',
    'yo yo tricks', 'walk the dog trick', 'goes up and down', 'nineties toy', 'finger string',
    'gravity toy', 'goes back up', 'playground game', 'party bag gift', 'disc on a string',
    'loop around finger', 'yo-yo dieting', '90s toy', 'string trick', 'toy that comes back',
    'two discs with string', 'bounces back up',
  ],
  tr: [
    'yoyo', 'inip çıkan', 'makara oyuncak', 'dalgalanma', 'iniş çıkış', 'ip sarma',
    'eski oyuncaklar', 'el becerisi', 'dönen disk', 'sallanan oyuncak', 'bir aşağı bir yukarı',
    'nostaljik oyuncak', 'ipi parmağa takmak', 'yoyo numarası', 'doksanlar oyuncağı',
    'hediyelik küçük oyuncak', 'aşağı at yukarı gelsin', 'parmağa takılan ipli',
    'inip çıkan oyuncak', 'aşağı yukarı giden', 'ipin ucunda dönen', 'ipe sarılı disk',
    'bir iner bir çıkar', 'kilo alıp vermek', 'coca cola yoyosu', 'elden sarkıtılan oyuncak',
    'ipini sarmak', 'beceri oyuncağı', 'iki diskli oyuncak', 'ip numaraları',
  ],
};

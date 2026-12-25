import { circle, evenRadius, path, rect, rotatePath, sparkle } from '#draw';

export const about = {
  name: { en: 'Bomb', tr: 'Bomba' },
  topic: 'Games and culture',
  sectors: ['books', 'software'],
  words: {
    en: ['explosive', 'explosion', 'fuse', 'time bomb'],
    tr: ['patlayıcı', 'patlama', 'fitilli bomba', 'saatli bomba'],
  },
};

export function draw(p) {
  return {
    body: [circle(9.4, 14.6, 7.4)],
    details: p.simple ? null : ['M5.9 14.4A3.5 3.5 0 0 1 9.2 11.1'],
    solid: [
      rotatePath(path(rect(9.4, 5.6, 5.2, 3.4), evenRadius(p, 0.6)), 45),
      sparkle(19.4, 4.6, 2.8),
    ],
    lines: ['M16 8C17 7 17.8 6.6 19 5'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'blast', 'danger', 'boom', 'dynamite', 'mine', 'detonate', 'blow up', 'about to explode',
    'round black bomb', 'minesweeper', 'lit fuse', 'bombshell', 'ticking', 'cherry bomb',
    'power up in a game', 'defuse', 'it blew up', 'cartoon black ball with string', 'goes boom',
    'kaboom', 'run its going off', 'grenade', 'tnt', 'countdown to zero', 'ignite',
    'about to lose my temper', 'explosive deals', 'bomb squad', 'burning string',
  ],
  tr: [
    'siyah yuvarlak bomba', 'tehlike', 'dinamit', 'mayın', 'patlat', 'mayın tarlası',
    'her şey patladı', 'sürpriz etki', 'büyük indirim patlaması', 'bomba gibi', 'fitili yandı',
    'patlamak üzere', 'bomba imha', 'bomba haber', 'el bombası', 'bomba fiyatlar', 'bombayı patlat',
    'çizgi filmdeki siyah top', 'ipi yanan top', 'güm diye patlayan', 'bum',
    'geri sayım bitince patlar', 'sinirden patlayacağım', 'torpil', 'fünye', 'infilak',
    'kaçın patlıyor', 'bomba kampanya', 'bomba ihbarı', 'oyunda patlatma gücü',
  ],
};

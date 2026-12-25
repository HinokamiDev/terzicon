import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Towel', tr: 'Havlu' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['bath towel', 'hand towel', 'bathroom textile'],
    tr: ['banyo havlusu', 'bornoz', 'el havlusu', 'plaj havlusu'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2 + capInset(p))} ${round(3 + p.weight / 2)}H5.4M18.6 ${round(3 + p.weight / 2)}H${round(22 - capInset(p))}`,
    ],
    body: [path(rect(5.4, 2.4, 13.2, 19.6), evenRadius(p, 1.8))],
    details: p.simple ? ['M5.4 16.6H18.6'] : ['M5.4 14.4H18.6', 'M5.4 17.8H18.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'towels', 'bathroom towel', 'face towel', 'beach towel', 'gym towel', 'bathrobe',
    'turkish towel', 'peshtemal', 'dry off', 'dry my hands', 'wrap after shower',
    'folded cloth on a rail', 'absorbent cotton', 'towel set', 'fresh towels please',
    'towel change', 'towel rail', 'hair towel', 'spa linen',
  ],
  tr: [
    'havlular', 'havlu modelleri', 'yüz havlusu', 'ayak havlusu', 'mutfak havlusu', 'spor havlusu',
    'hamam havlusu', 'peştamal', 'peşkir', 'banyo tekstili', 'kurulanmak',
    'ellerimi neyle kurulayayım', 'ıslandım kurulanacağım', 'duştan sonra sarınılan',
    'askıda katlı kumaş', 'pamuklu emici kumaş', 'havlu seti', 'temiz havlu istiyorum',
    'havlu değişimi', 'havlu askısı', 'çeyizlik havlu', 'saç havlusu', 'deniz havlusu',
    'havlu kiralama', 'kurulama bezi',
  ],
};

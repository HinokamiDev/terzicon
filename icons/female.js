import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Female', tr: 'Kadın simgesi' },
  topic: 'Account and security',
  sectors: ['fashion', 'health'],
  words: {
    en: ['female symbol', 'gender', 'venus symbol'],
    tr: ['bayan', 'cinsiyet', 'dişi'],
  },
};

/** Same ring as the male sign. */
export function draw(p) {
  return {
    body: [circle(12, 9, 7)],
    lines: [
      `M12 15.4V${round(22 - capInset(p))}M${round(8 + capInset(p))} 19H${round(16 - capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'female', 'woman', 'women', 'gender', 'sex', 'female symbol', 'venus symbol', 'female sign',
    'gender female', 'circle with a cross below', 'for her', 'girl', 'womens section',
    'select gender', 'womens health', 'female patient', 'gynecology', 'womens day', 'feminism',
    'its a girl', 'ladies', 'ladies only', 'is my cat a girl', 'lady sign', 'mirror of venus',
    'circle with a plus under', 'female category', 'womens fashion', 'ob gyn', 'female only gym',
  ],
  tr: [
    'kadın', 'bayan', 'cinsiyet', 'cinsiyet seç', 'kadın işareti', 'dişi', 'venüs simgesi',
    'altı artılı daire', 'kadınlar için', 'kız', 'kız çocuk', 'kadın reyonu', 'kadın sağlığı',
    'kadın doğum', 'jinekoloji', 'kadın hasta', 'kadınlar günü', 'hanımlar', 'kadın hakları',
    'kızım olacak', 'bebeğin cinsiyeti kız', 'kadınlara özel', 'bayanlar bölümü', 'hatun',
    'hanımefendi', 'yuvarlağın altında artı', 'feminen', 'dişi yavru', 'kedim dişi mi',
    'kadın sporcu kategorisi', 'bayan kuaförü', 'doğum formunda cinsiyet kutusu',
    'kadın dayanışması', 'fimeyl',
  ],
};

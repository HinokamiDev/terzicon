import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Tie', tr: 'Kravat' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['necktie', 'formal wear', 'suit'],
    tr: ['takım elbise', 'resmî giyim', 'erkek aksesuar'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8.6, 2],
          [15.4, 2],
          [16, 4.4, 0.4],
          [13.8, 7.4, 0.2],
          [17.2, 17.6, 0.6],
          [12, 22.4, 0.5],
          [6.8, 17.6, 0.6],
          [10.2, 7.4, 0.2],
          [8, 4.4, 0.4],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    details: ['M9 7.4H15'],
  };
}

export const options = { accent: 'none' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wear to a wedding', 'fathers day gift', 'cloth around the neck', 'hangs from the collar',
    'bow tie', 'how to tie a knot', 'black tie event', 'business formal', 'corporate dress',
    'groom', 'office wear', 'gift for dad', 'tie', 'necktie', 'suit', 'formal wear',
    'business attire', 'office dress', 'dress code', 'menswear', 'executive', 'corporate',
    'job interview', 'neckwear', 'shirt and tie', 'office', 'mens accessory', 'professional',
  ],
  tr: [
    'düğüne ne giysem', 'mülakata gidiyorum', 'babama hediye', 'babalar günü hediyesi',
    'boyna bağlanan kumaş', 'gömleğin önünde sallanan', 'papyon', 'smokin', 'mezuniyet kıyafeti',
    'kravat iğnesi', 'takım elbise aksesuarı', 'kıyafet kuralı', 'resmî davet',
    'düğüm nasıl atılır', 'klasik giyim', 'kravat', 'boyun bağı', 'takım elbise', 'resmi giyim',
    'iş kıyafeti', 'ofis', 'damatlık', 'şık giyim', 'kurumsal', 'erkek aksesuarı', 'yönetici',
    'iş görüşmesi', 'gömlek kravat', 'kravat bağlamak', 'gömlek ve kravat', 'iş adamı',
    'ofis kıyafeti', 'kravat takmak', 'resmiyet', 'mesleki', 'iş görüşmesi kıyafeti', 'iş yeri',
    'ciddi',
  ],
};

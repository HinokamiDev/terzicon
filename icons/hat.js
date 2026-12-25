import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Hat', tr: 'Şapka' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['cap', 'fedora', 'headwear'],
    tr: ['fötr şapka', 'kasket', 'başlık', 'güneşten korunma'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.2, 17, 0],
          [6.8, 5.8, 1.4],
          [9.6, 4.4, 1.2],
          [12, 5.6, 0.8],
          [14.4, 4.4, 1.2],
          [17.2, 5.8, 1.4],
          [18.8, 17, 0],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    solid: [path(rect(1.8, 16.2, 20.4, 3.4, { radius: 1.7 }), p)],
    details: ['M5 12.4H19'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'goes on your head', 'keep sun off my face', 'straw hat', 'cowboy hat', 'bucket hat',
    'beach hat', 'hat with a brim', 'top hat', 'headgear', 'cover my head', 'cap', 'hat',
    'baseball cap', 'snapback', 'trucker hat', 'visor', 'peaked cap', 'headwear', 'sun hat',
    'sports cap', 'ball cap', 'brim', 'magician hat', 'tall hat', 'formal hat', 'gentleman',
    'magic show', 'illusion', 'classic hat', 'fancy', 'tuxedo hat', 'black hat',
    'rabbit out of hat', 'showman', 'billed cap', 'dad hat', 'brim hat', 'sports hat', 'merch cap',
    'sun cap', 'adjustable cap',
  ],
  tr: [
    'başım yanmasın', 'güneş başıma geçti', 'başa giyilen', 'plaj şapkası', 'hasır şapka',
    'kafam üşüyor', 'kenarlı başlık', 'serpuş', 'bere değil şapka', 'panama', 'kovboy şapkası',
    'şapkacı', 'baş aksesuarı', 'saçımı kapatmak', 'şapka', 'kep', 'beyzbol şapkası',
    'siperlikli şapka', 'kasket', 'spor şapka', 'güneşlik', 'başlık', 'şapka modelleri',
    'kafaya takılan', 'vizör', 'file şapka', 'yazlık şapka', 'kep modelleri', 'silindir şapka',
    'sihirbaz şapkası', 'uzun siyah şapka', 'melon şapka', 'frak şapkası', 'sihirbazlık',
    'şık şapka', 'resmi giyim', 'beyefendi', 'illüzyon', 'gösteri', 'sihir şapkası',
    'tavşan çıkan şapka', 'damat şapkası', 'klasik şapka', 'siperli şapka', 'siperlik',
    'baba şapkası', 'güneşten koruyan şapka', 'logolu şapka', 'şapka takmak', 'taraftar şapkası',
    'promosyon şapka', 'arkası ayarlı şapka',
  ],
};

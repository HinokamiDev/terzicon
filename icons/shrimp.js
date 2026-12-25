import { circle } from '#draw';

export const about = {
  name: { en: 'Shrimp', tr: 'Karides' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['prawn', 'crustacean', 'scampi'],
    tr: ['deniz mahsulü', 'jumbo karides', 'kabuklu'],
  },
};

export function draw(p) {
  return {
    body: [
      'M22 6.4C15.8 .8 2 2.2 2 12.4C2 18 6.4 21 12.2 21C13 21 13.6 20.4 13.6 19.4V17.8C13.6 16.8 13 16.4 12 16.2C9.8 15.8 8.8 14.8 8.8 13.4C8.8 11.4 10.6 11 13 11.2C16.8 11.6 20.8 10.8 22 6.4z',
    ],
    details: p.simple
      ? ['M3 9.4L9 12.2M5 19.4L9.6 15']
      : ['M6 5.2L9.8 11.4M2 11.6L8.8 13M5.4 19.6L9.8 15.2'],
    dots: [circle(16.6, 7, 1.15)],
    solid: [
      'M15 18.6C15.4 15.8 17.6 14 21.6 14C21 15.8 20.6 17.2 20.6 18.4S21 21.2 21.6 22.6C17.6 22.8 15.4 21.2 15 18.6z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shrimp', 'prawn', 'seafood', 'shellfish', 'crustacean', 'fish restaurant', 'shellfish allergy',
    'allergen', 'scampi', 'sea creature', 'seafood menu', 'jumbo shrimp', 'grilled shrimp',
    'shrimp cocktail', 'garlic shrimp', 'peeled shrimp', 'fresh catch', 'contains shellfish',
    'curled pink sea thing', 'peel and eat', 'prawns', 'langoustine', 'gambas', 'paella', 'tempura',
    'small lobster', 'allergic to seafood', 'seafood platter', 'krill', 'crawfish',
  ],
  tr: [
    'karides', 'deniz mahsulü', 'kabuklu deniz ürünü', 'deniz ürünleri', 'balıkçı',
    'balık restoranı', 'karides güveç', 'pembe kıvrık deniz canlısı', 'kabuklu alerjisi', 'alerjen',
    'jumbo karides', 'deniz canlısı', 'meze', 'taze deniz ürünü', 'tereyağlı karides',
    'ızgara karides', 'rakı balık', 'kabuklu deniz canlısı', 'dondurulmuş karides',
    'suşi karidesli', 'kabuğu soyulan pembe şey', 'denizden çıkan kıvrık', 'kuyruğu tutulup yenen',
    'deniz böceği', 'çimçim', 'kalamar yanına', 'kerides', 'deniz ürünlerine alerjim var',
    'ıstakozun küçüğü', 'rakı mezesi', 'balık pazarı', 'karidesli makarna', 'karides kokteyl',
    'bıyıklı deniz canlısı', 'kabuklular',
  ],
};

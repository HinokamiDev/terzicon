export const about = {
  name: { en: 'Croissant', tr: 'Kruvasan' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['pastry', 'crescent roll', 'viennoiserie'],
    tr: ['ay çöreği', 'tereyağlı çörek', 'hamur işi'],
  },
};

export function draw() {
  return {
    body: [
      'M3.4 20.6C1.4 19.2 1.4 13.6 4 11C3.8 8.4 6 5.6 8.6 5.6C10 3.6 14 3.6 15.4 5.6C18 5.6 20.2 8.4 20 11C22.6 13.6 22.6 19.2 20.6 20.6C19.4 21.4 18 20.6 17.6 19C17 16 15 14.6 12 14.6S7 16 6.4 19C6 20.6 4.6 21.4 3.4 20.6z',
    ],
    details: ['M4 11L7.4 14M8.6 5.6L10.2 11M15.4 5.6L13.8 11M20 11L16.6 14'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pastry', 'french pastry', 'bakery', 'breakfast', 'crescent roll', 'butter pastry',
    'baked goods', 'viennoiserie', 'morning snack', 'cafe food', 'puff pastry', 'croissant',
    'buttery and flaky', 'coffee and a pastry', 'parisian breakfast', 'chocolate croissant',
    'fresh from the oven', 'patisserie', 'moon shaped bread', 'french breakfast', 'flaky layers',
    'crumbs everywhere', 'half moon roll', 'boulangerie', 'continental breakfast',
    'almond croissant', 'cornetto', 'pain au chocolat', 'bakery menu', 'butter croissant',
  ],
  tr: [
    'kruvasan', 'croissant', 'ay çöreği', 'tereyağlı çörek', 'fransız çöreği', 'pastane',
    'kahvaltı', 'fırın ürünü', 'hilal çörek', 'kahve yanı', 'sıcak çörek', 'unlu mamul',
    'katmerli hamur', 'fırıncı', 'sabah atıştırmalığı', 'çikolatalı kruvasan', 'fransız kahvaltısı',
    'kahvenin yanına', 'kat kat hamur', 'otel kahvaltısı', 'simit poğaça', 'paristeki kahvaltı',
    'ay şeklinde çörek', 'hilal gibi hamur', 'dökülen kat kat çörek', 'kurasan', 'kruasan',
    'kurvasan', 'krosan', 'kruvazan', 'ayçöreği', 'milföy', 'patiseri', 'taze çıktı fırından',
    'kahve ve kruvasan menüsü', 'sade kruvasan', 'peynirli kruvasan',
  ],
};

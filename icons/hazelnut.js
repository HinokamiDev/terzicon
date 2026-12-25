export const about = {
  name: { en: 'Hazelnut', tr: 'Fındık' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['nuts', 'allergen', 'tree nuts', 'chestnut'],
    tr: ['kuruyemiş', 'sert kabuklu', 'alerjen', 'kestane'],
  },
};

export function draw(p) {
  return {
    body: [
      'M12 2.2C17.8 2.2 22 5.6 22 10.4C22 11.8 20 12.4 18.6 11.2C17 12.8 14.2 12.8 12 11.2C9.8 12.8 7 12.8 5.4 11.2C4 12.4 2 11.8 2 10.4C2 5.6 6.2 2.2 12 2.2z',
    ],
    lines: ['M4.8 12.6C5 16.8 8 19.2 12 21C16 19.2 19 16.8 19.2 12.6'],
    details: p.simple ? [] : ['M8 7.8A5 5 0 0 1 11.4 6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chestnut', 'chestnuts', 'roasted chestnut', 'marron', 'brown nut', 'nut', 'autumn nut',
    'chestnut tree', 'candied chestnut', 'shell nut', 'conker', 'roast on fire', 'filbert',
    'cobnut', 'hazelnut spread', 'squirrel food', 'nut allergy', 'praline', 'cracked nut',
    'roasted hazelnuts', 'acorn', 'nutcracker', 'hazelnut latte', 'trail mix',
  ],
  tr: [
    'kestane', 'kestane kebap', 'kahverengi kabuklu', 'sokak kestanesi', 'kestaneci',
    'kestane şekeri', 'güz yemişi', 'mangalda kestane', 'at kestanesi', 'kestane ağacı',
    'kışlık atıştırma', 'kabuklu yemiş', 'bursa kestanesi', 'sonbahar meyvesi kestane', 'giresun',
    'ordu fındığı', 'fındık ezmesi', 'fındık toplama', 'çotanak', 'iç fındık', 'kavrulmuş fındık',
    'sincabın yediği', 'fındık kıracağı', 'fındık alerjim var', 'nutella gibi', 'karadeniz ürünü',
    'tombul fındık', 'fındıklı çikolata', 'meşe palamudu',
  ],
};

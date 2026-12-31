import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Baklava', tr: 'Baklava' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['phyllo pastry', 'pistachio dessert', 'turkish dessert', 'layered pastry'],
    tr: ['fıstıklı baklava', 'antep baklavası', 'şerbetli tatlı'],
  },
};

/** Three diamonds heaped on a plate; the light line in each is its top sheet. */
export function draw(p) {
  const nut = (x, y) =>
    `M${x - 1.6} ${y}L${x - 0.7} ${y + 0.8}L${x + 1} ${y + 0.7}L${x + 1.6} ${y - 0.1}L${x + 0.5} ${y - 0.8}L${x - 0.9} ${y - 0.7}z`;
  const piece = (x, y) => [
    `M${x} ${y - 2.9}L${x + 4.7} ${y}L${x} ${y + 2.9}L${x - 4.7} ${y}z` + nut(x, y),
    `M${x - 4.7} ${y + 1.6}L${x} ${y + 4.5}L${x + 4.7} ${y + 1.6}L${x + 4.7} ${y + 3.1}L${x} ${y + 6}L${x - 4.7} ${y + 3.1}z`,
  ];
  const plate = round(22 - p.weight / 2);
  return {
    solid: [...piece(12, 4.8), ...piece(6.6, 12), ...piece(17.4, 12)],
    lines: [
      `M${round(2 + capInset(p))} 19.2C4 ${plate} 6 ${plate} 8 ${plate}H16C18 ${plate} 20 ${plate} ${round(22 - capInset(p))} 19.2`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turkish delight dessert', 'middle eastern dessert', 'greek dessert', 'sweet pastry',
    'filo dessert', 'flaky pastry', 'honey pastry', 'syrup dessert', 'walnut baklava',
    'pistachio baklava', 'dessert tray', 'diamond shaped dessert', 'eid dessert', 'ramadan dessert',
    'turkish sweets', 'nut pastry', 'sweet layers', 'thin layers with nuts', 'syrup soaked sweet',
    'middle eastern sweet', 'ramadan sweet', 'filo and honey', 'flaky nut dessert',
    'sticky sweet squares', 'box of sweets',
  ],
  tr: [
    'baklavacı', 'cevizli baklava', 'bayram tatlısı', 'bayram baklavası', 'ramazan tatlısı',
    'gaziantep baklavası', 'soğuk baklava', 'kuru baklava', 'havuç dilim', 'şöbiyet',
    'kat kat tatlı', 'kat kat hamur', 'ince yufka', 'el açması', 'bir tepsi baklava', 'tatlıcı',
    'şerbetli', 'antep fıstığı', 'bir dilim baklava', 'sütlü nuriye', 'kat kat ince hamur',
    'gaziantep', 'dilim dilim tepsi tatlısı', 'eşkenar dörtgen dilim', 'üstü yeşil fıstıklı',
    'bayramda ikram edilen', 'cevizli tatlı', 'yufkadan yapılan', 'kutuyla götürülen tatlı',
    'tatlıcı vitrini', 'şekerli şurup', 'karaköy', 'iftar sonrası tatlı',
  ],
};

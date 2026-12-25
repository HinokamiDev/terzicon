import { ground } from '#draw';

export const about = {
  name: { en: 'Wine glass', tr: 'Kadeh' },
  topic: 'Food and drink',
  sectors: ['home', 'food'],
  words: {
    en: ['glass', 'wine', 'drinks', 'bar', 'glassware'],
    tr: ['bardak', 'şarap kadehi', 'içki', 'içecek', 'züccaciye'],
  },
  aliases: { sfSymbols: ['wineglass'] },
};

export function draw(p) {
  return {
    body: ['M6.2 2H17.8L18.6 8.4A6.6 6.6 0 0 1 5.4 8.4z'],
    details: ['M5.6 7.6H18.4'],
    lines: ['M12 15V21', ground(p, 7, 17)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'have a drink', 'go for drinks', 'alcoholic drinks', 'stemware', 'glass with a stem',
    'wine cellar', 'sommelier', 'cocktail bar', 'made from grapes', 'white wine', 'breakable',
    'toast to that', 'wine glass', 'wine', 'red wine', 'goblet', 'cheers', 'toast', 'winery',
    'wine list', 'wine tasting', 'drinks', 'fragile', 'alcohol',
  ],
  tr: [
    'bir şeyler içmek istiyorum', 'akşam içmeye gidelim', 'alkollü mü', 'alkollü içecekler',
    'şaraphane', 'ince saplı bardak', 'ince uzun ayaklı cam', 'mahzen', 'üzümden yapılan içki',
    'kokteyl', 'meze yanına', 'cam eşya', 'kırılabilir ürün', 'yetişkinlere özel',
    'on sekiz yaş üstü içecek', 'şarap kadehi', 'şarap', 'kadeh', 'kırmızı şarap', 'şarap bardağı',
    'kadeh kaldırmak', 'şerefe', 'ayaklı bardak', 'meyhane', 'şarap menüsü', 'restoran içecekleri',
    'bağ evi', 'şarap tadımı', 'akşam yemeği içkisi', 'kırılır cam',
  ],
};

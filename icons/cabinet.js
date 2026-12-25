import { path, rect } from '#draw';

export const about = {
  name: { en: 'Cabinet', tr: 'Dolap' },
  label: { en: 'Office', tr: 'Ofis' },
  topic: 'Home and electronics',
  sectors: ['fashion', 'electronics', 'home'],
  words: { en: ['drawer', 'office'], tr: ['çekmece', 'ofis', 'ofis malzemeleri', 'dosya dolabı'] },
};

export function draw(p) {
  return {
    body: [path(rect(3.4, 2, 17.2, 20), p)],
    details: ['M3.4 12H20.6M10 7H14M10 17H14'],
    cutouts: ['M2 12H22M10 7H14M10 17H14'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cabinet', 'drawer', 'file cabinet', 'filing cabinet', 'cupboard', 'drawers',
    'office furniture', 'storage cabinet', 'dresser', 'archive drawer', 'office supplies',
    'furniture', 'no space for my stuff', 'pull out compartments', 'wardrobe', 'nightstand',
    'chest of drawers', 'keep papers in', 'sideboard', 'home office pieces', 'put things away',
    'closet', 'locker', 'furnish my home',
  ],
  tr: [
    'dolap', 'çekmece', 'çekmeceli dolap', 'dosya dolabı', 'ofis dolabı', 'ofis malzemeleri',
    'arşiv dolabı', 'keson', 'büro mobilyası', 'evrakları kaldıracağım yer', 'saklama dolabı',
    'mobilya', 'raflı dolap', 'ofis', 'eşyam sığmıyor', 'gözlü mobilya', 'çekip açılan bölmeler',
    'ıvır zıvırı koyacağım', 'gardırop', 'komodin', 'şifonyer', 'klasörleri dizdiğim',
    'konsol mobilya', 'büfe', 'çalışma odası eşyası', 'gömme dolap', 'ofis takımı',
    'kıyafet dolabı', 'evimi döşüyorum', 'arşivle',
  ],
};

import { path, rect } from '#draw';

export const about = {
  name: { en: 'Sidebar', tr: 'Kenar çubuğu' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['side menu', 'navigation pane', 'toggle sidebar'],
    tr: ['yan menü', 'sol menü', 'menüyü aç kapat', 'bölme'],
  },
  aliases: { sfSymbols: ['sidebar.left', 'sidebar.leading'], lucide: ['panel-left'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3, 20, 18), p)],
    details: ['M9.4 3V21', ...(p.simple ? [] : ['M5 7.4H6.4M5 11H6.4'])],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'side panel', 'side bar', 'hide sidebar', 'show sidebar', 'collapse panel', 'left column',
    'drawer menu', 'window with a side strip', 'rectangle split on the left', 'expand side menu',
    'side pane', 'dock panel', 'pin the panel', 'right panel', 'slide out menu',
    'navigation drawer', 'panel toggle', 'more screen space', 'column on the side',
    'open side drawer',
  ],
  tr: [
    'yan panel', 'yan çubuk', 'sol panel', 'kenardaki menü', 'yandaki bölüm', 'yan paneli gizle',
    'yan paneli göster', 'kenar çubuğunu daralt', 'menüyü kenara al', 'sol tarafı kapat',
    'solu şeritli pencere', 'solda dikey bölme olan kare', 'ikiye bölünmüş pencere',
    'yan tarafta açılan liste', 'yan menüyü genişlet', 'ekranın solundaki sütun', 'çekmece menü',
    'kenardan açılan bölüm', 'paneli sabitle', 'sayfa yanındaki alan', 'gezinti bölmesi',
    'yan bölmeyi aç', 'ekranı daha geniş kullanmak', 'yandaki kısım yer kaplıyor', 'kenar paneli',
    'sağ panel',
  ],
};

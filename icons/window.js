import { evenRadius, ground, path, rect } from '#draw';

export const about = {
  name: { en: 'Window', tr: 'Pencere' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['house window', 'window frame', 'glazing'],
    tr: ['cam', 'ev penceresi', 'doğrama', 'pervaz'],
  },
  aliases: { sfSymbols: ['window.vertical.closed'] },
};

export function draw(p) {
  return {
    body: [path(rect(4, 2, 16, 17.6), evenRadius(p, 2))],
    details: ['M12 2V19.6', 'M4 10.8H20'],
    lines: [ground(p)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'window', 'window frame', 'glass pane', 'windowpane', 'house window', 'open window', 'view',
    'glazing', 'window seat', 'casement', 'glass', 'home window', 'broken glass pane',
    'let fresh air in', 'draughty', 'double glazing', 'window cleaning', 'glazier', 'look outside',
    'stuffy room open it', 'sunlight comes through', 'windowsill', 'fly screen',
    'replacement windows',
  ],
  tr: [
    'pencere', 'cam', 'doğrama', 'pencere çerçevesi', 'pvc doğrama', 'cam değişimi', 'manzara',
    'dışarı bakmak', 'oda penceresi', 'cam kenarı', 'pencereyi aç', 'dört bölmeli cam',
    'ev penceresi', 'cam balkon', 'camlar', 'cam kırıldı', 'camı aç hava girsin', 'pimapen',
    'pimapenci', 'camcı', 'cam silmek', 'camdan bakmak', 'içerisi havasız', 'cereyan yapıyor',
    'soğuk geliyor camdan', 'çift cam', 'ısıcam', 'kanatlı pencere', 'sineklik', 'cam temizliği',
    'evin ışık giren yeri',
  ],
};

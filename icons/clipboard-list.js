import { circle, evenRadius, noRadius, path, rect, textLines } from '#draw';

export const about = {
  name: { en: 'Clipboard list', tr: 'Görev listesi' },
  topic: 'Software and work',
  sectors: ['software', 'logistics'],
  words: {
    en: ['task list', 'inventory list', 'work order', 'bulleted list'],
    tr: ['iş listesi', 'sayım listesi', 'iş emri', 'maddeli liste'],
  },
};

export function draw(p) {
  const rows = p.simple ? [11.4, 16.4] : [10.8, 14.2, 17.6];
  return {
    body: [path(rect(4, 3.6, 16, 18.4), p)],
    gap: [path(rect(7, 0.6, 10, 7.6), noRadius(p))],
    solid: [path(rect(8.4, 2, 7.2, 4.6), evenRadius(p, 1.2))],
    dots: rows.map((y) => circle(8.7, y, 1.15)),
    details: textLines(
      p,
      rows.map((y) => [y, 11.4, 16.5]),
    ),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'clipboard list', 'todo list', 'items', 'inventory', 'shopping list', 'agenda',
    'board with bullet points', 'daily tasks', 'my tasks', 'stock count', 'picking list',
    'things to do today', 'assignment list', 'site inspection list', 'job sheet', 'order items',
    'so i do not forget', 'write down what to do', 'board with a metal clip', 'waiter order pad',
    'roll call', 'packing list', 'instructions list', 'chores', 'survey sheet', 'nurse chart',
    'plan of the day',
  ],
  tr: [
    'görev listesi', 'panodaki liste', 'envanter', 'alışveriş listesi', 'notlarım', 'maddeli kağıt',
    'takip listesi', 'görevlerim', 'bugün ne yapacağım', 'günlük işler', 'stok sayımı',
    'toplama listesi', 'klipsli liste', 'iş takip çizelgesi', 'saha kontrol listesi',
    'unutmayayım diye yazdım', 'yapacaklarımı yaz', 'elinde kıskaçlı kağıt', 'mandallı altlık',
    'sekreterlik', 'sekreter altlığı', 'garsonun sipariş kağıdı', 'depodaki sayım kağıdı',
    'işleri sıraya koy', 'liste yapmak', 'anket formu altlığı', 'tu du', 'todo', 'montaj adımları',
    'nöbet çizelgesi', 'ihtiyaç listesi',
  ],
};

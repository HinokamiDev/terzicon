import { line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Checklist', tr: 'Kontrol listesi' },
  hint: { en: 'Steps to tick off one by one.', tr: 'Tek tek işaretlenen adımlar.' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: { en: ['inspection', 'to do'], tr: ['ekspertiz', 'inceleme', 'yapılacaklar'] },
  aliases: { sfSymbols: ['checklist', 'list.bullet.clipboard'] },
};

export function draw(p) {
  return {
    body: [path(rect(2.4, 2.4, 19.2, 19.2), p)],
    details: [8.6, 15.6].map(
      (y) =>
        line(
          [
            [6, y],
            [7.7, y + 1.7],
            [10.6, y - 1.7],
          ],
          noRadius(p),
        ) + `M13.6 ${y}H18`,
    ),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'checklist', 'todo list', 'to do', 'tasks', 'task list', 'inspection', 'clipboard list',
    'steps', 'ticked list', 'audit', 'check off', 'requirements', 'what have i done', 'tick off',
    'did i forget anything', 'what comes next', 'step by step', 'cross it off', 'things needed',
    'review items', 'board with paper clip', 'completed items', 'progress list', 'getting ready',
  ],
  tr: [
    'kontrol listesi', 'yapılacaklar', 'yapılacaklar listesi', 'adımlar', 'ekspertiz',
    'işaretli liste', 'görev listesi', 'denetim', 'tikli liste', 'kontrol et', 'inceleme maddeleri',
    'panolu liste', 'yapılan işler', 'gereken adımlar', 'unuttuğum var mı', 'neleri yaptım',
    'sıradaki iş ne', 'yanına tik koy', 'bitince çiz', 'hazırlık listesi', 'gerekli belgeler',
    'kalem kalem kontrol', 'muayene maddeleri', 'check list', 'gözden geçirme', 'kıskaçlı altlık',
    'ne eksik kaldı', 'madde madde', 'tamamlananlar', 'iş takip çizelgesi',
  ],
};

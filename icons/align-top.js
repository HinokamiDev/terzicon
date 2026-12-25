import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Align top', tr: 'Üste hizala' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['vertical align top', 'align top edges', 'top edge'],
    tr: ['üst kenara hizala', 'yukarı hizala', 'üstten hizala'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.6);
  const c = capInset(p);
  return {
    // Two objects of different heights hang from one line; middle and bottom are its siblings.
    body: [path(rect(3.8, 6, 7, 16), soft), path(rect(13.2, 6, 7, 9.6), soft)],
    lines: [`M${round(2 + c)} ${round(2 + p.weight / 2)}H${round(22 - c)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'line up the tops', 'same top edge', 'snap to top', 'push objects up', 'align objects to top',
    'align layers top', 'align shapes', 'flex start', 'align items start', 'top aligned boxes',
    'hang from a line', 'two boxes under a line', 'move to top edge', 'tops are uneven',
    'arrange objects', 'align selection', 'stick to the ceiling', 'tops dont match',
    'cards start at different heights', 'hang boxes evenly', 'text at top of cell',
    'pull everything up level', 'level the upper edges', 'objects against the ceiling', 'flush top',
    'justify up', 'make the tops even', 'vertical alignment top',
  ],
  tr: [
    'üstleri aynı hizada olsun', 'üst kenarları eşitle', 'nesneleri üste yasla', 'yukarı yasla',
    'kutuları yukarı hizala', 'nesne hizalama', 'katmanları üste hizala',
    'üstten aynı hizaya getir', 'çizginin altında iki kutu', 'tepeleri aynı olsun',
    'seçimi üste hizala', 'şekilleri hizala', 'üst hizalama', 'yukarıdan başlasın',
    'üst çizgiye daya', 'yukarıdan aynı seviye', 'kartların üstü eğri duruyor', 'üstler tutmuyor',
    'tavana yapıştır', 'tavana asılı kutular', 'hepsi üstten başlasın', 'uçlarını yukarıda eşitle',
    'biri aşağıda biri yukarıda', 'raftan sarkar gibi diz', 'nesneleri tavana it',
    'üst çizgide buluştur', 'metni kutunun üstüne al', 'hücrede yukarı yasla',
    'bayrak gibi yukarı diz',
  ],
};

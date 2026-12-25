import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Component', tr: 'Bileşen' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['design system part', 'reusable element', 'interface part'],
    tr: ['tasarım sistemi parçası', 'tekrar kullanılan öğe', 'arayüz parçası'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 0.9);
  const at = (x, y, r = 4.45) =>
    path(
      [
        [x, y - r],
        [x + r, y],
        [x, y + r],
        [x - r, y],
      ],
      soft,
    );
  return {
    // Four equal parts; one is filled, because a component is one piece you use again.
    body: [at(6.4, 12), at(17.6, 12), at(12, 17.6)],
    solid: [at(12, 6.4)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'component library', 'reusable component', 'ui component', 'master component', 'instance',
    'building block', 'four diamonds', 'create component', 'ui kit', 'element library', 'widget',
    'symbol library', 'shared element', 'variants', 'design tokens', 'modular design',
    'web component', 'reusable block', 'use it everywhere', 'make once reuse', 'figma component',
    'component set', 'lego like part', 'module', 'add an element', 'prebuilt block',
    'four small diamonds', 'change one update all', 'shared button', 'standard part',
  ],
  tr: [
    'bileşen kütüphanesi', 'bileşen oluştur', 'arayüz bileşeni', 'ana bileşen',
    'yeniden kullanılabilir', 'dört baklava', 'yapı taşı', 'arayüz kiti', 'tasarım kütüphanesi',
    'ortak öğe', 'komponent', 'varyant', 'tek yerden değiştir', 'parçalı tasarım', 'modüler yapı',
    'hazır arayüz parçaları', 'bileşenler', 'tasarım sistemi', 'lego gibi parça',
    'aynı düğmeyi her yerde kullan', 'bir kere yap hep kullan', 'tasarımcı terimi', 'figma parçası',
    'baklava dilimi dört tane', 'kopyası değişmesin', 'parça kütüphanesi', 'eklenti parçası',
    'kalıptan çoğalt', 'hazır buton kart', 'modül', 'element ekle', 'blok parça', 'standart parça',
    'ortak buton',
  ],
};

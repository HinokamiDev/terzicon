import { evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Prototype', tr: 'Prototip' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['interactive prototype', 'clickable mockup', 'screen flow'],
    tr: ['tıklanabilir taslak', 'etkileşimli taslak', 'ekran akışı'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.8);
  return {
    body: [path(rect(2, 2, 7.6, 13), soft), path(rect(13.8, 13.6, 8.2, 8.4), soft)],
    // The link leaves the first screen and lands on the second one.
    lines: [
      line(
        [
          [9, 4.2],
          [17.9, 4.2],
          [17.9, 10.4],
        ],
        evenRadius(p, 1),
      ),
      line(
        [
          [14.5, 7.4],
          [17.9, 10.8],
          [21.3, 7.4],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'link screens', 'connect two screens', 'screen to screen', 'prototype mode',
    'click through demo', 'go to next screen', 'user flow', 'app mockup', 'screen transition',
    'navigate to screen', 'test the design', 'wire the screens', 'demo of the app',
    'arrow between screens', 'interaction link', 'proto', 'mvp', 'show it before coding',
    'feels like the real app', 'show client how it works', 'fake app', 'usability test',
    'hotspot link', 'clickable wireframe', 'try the flow', 'not coded yet', 'preview interaction',
  ],
  tr: [
    'ekranları bağla', 'ekrandan ekrana geçiş', 'iki ekranı bağla', 'prototip modu',
    'uygulama taslağı', 'sıradaki ekrana git', 'kullanıcı akışı', 'ekran geçişi', 'tasarımı dene',
    'tıklayınca açılan ekran', 'deneme sürümü tasarım', 'ekranlar arası ok', 'etkileşim bağlantısı',
    'uygulama maketi', 'tasarım demosu', 'prototayp', 'gerçeği gibi çalışan taslak',
    'kodlamadan önce göster', 'müşteriye tıklatarak göster', 'butona basınca öbür sayfa',
    'kağıttan ekrana geçiş', 'demo tasarım', 'yatırımcıya uygulama göster',
    'henüz kodlanmadı ama geziliyor', 'akışı baştan sona gez', 'ekranları okla bağla', 'numune',
    'ilk model', 'kullanıcıyla deneme yap',
  ],
};

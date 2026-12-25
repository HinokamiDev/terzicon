import { line, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Home', tr: 'Ana sayfa' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['homepage', 'house'], tr: ['anasayfa', 'ev'] },
  aliases: { sfSymbols: ['house'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 2, 0.6],
          [21.4, 9.4, 0.6],
          [21.4, 22],
          [2.6, 22],
          [2.6, 9.4, 0.6],
        ],
        p,
      ),
    ],
    details: [
      line(
        [
          [8.8, 22],
          [8.8, 14.4, 0.4],
          [15.2, 14.4, 0.4],
          [15.2, 22],
        ],
        p,
      ),
    ],
    selected: {
      details: null,
      dots: [
        path(
          [
            [9.2, 14.4, 0.5],
            [14.8, 14.4, 0.5],
            [14.8, 24, 0],
            [9.2, 24, 0],
          ],
          maxRadius(p, 2),
        ),
      ],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'home', 'house', 'homepage', 'home page', 'main page', 'start page', 'go home', 'back to start',
    'dashboard home', 'main menu', 'landing page', 'house shape', 'im lost take me back',
    'first screen', 'front page', 'little building with roof', 'residence', 'return to start',
    'welcome screen', 'opening page', 'back home', 'cottage', 'where i started', 'site root',
  ],
  tr: [
    'ana sayfa', 'anasayfa', 'ev', 'başlangıç', 'giriş sayfası', 'ana menü', 'başa dön',
    'ilk sayfaya git', 'evcik', 'ev resmi', 'yuva', 'çatılı ev', 'anasayfaya dön', 'konut',
    'kayboldum başa döneyim', 'en baştaki sayfa', 'sitenin girişi', 'hane', 'mesken', 'evim',
    'karşılama ekranı', 'ilk ekran', 'vitrin sayfası', 'buradan çıkıp başa git',
    'çatısı olan küçük bina', 'müstakil', 'siteye girince gelen sayfa',
    'nereye tıklasam başa dönerim', 'açılış sayfası', 'barınak',
  ],
};

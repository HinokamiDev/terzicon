import { circle, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Wallpaper', tr: 'Duvar kâğıdı' },
  hint: { en: 'The picture behind everything on a screen.', tr: 'Ekranın arkasında duran resim.' },
  topic: 'Home and electronics',
  sectors: ['software', 'electronics'],
  words: {
    en: ['desktop background', 'background image', 'backdrop', 'screen background'],
    tr: ['arka plan resmi', 'masaüstü resmi', 'ekran arka planı', 'zemin resmi'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2.4, 20, 15), p)],
    dots: [circle(16.4, 7.2, 1.5)],
    details: ['M3 11.4C5.6 8.2 8.4 8.3 11 10.6C14 13.2 17.4 12.8 21 10.9'],
    cutouts: ['M0 16.4C4 8.2 8 8 11 10.6C14 13.2 17.4 12.8 25 8.8'],
    lines: [
      `M${p.roundCaps ? 7 + p.weight / 2 : 7} 21H${p.roundCaps ? round(17 - p.weight / 2) : 17}M12 17V21`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wallpaper', 'change background', 'home screen picture', 'desktop picture',
    'monitor with a landscape', 'scenery on the screen', 'lock screen image', 'customize my screen',
    'personalize desktop', 'set as background', 'theme picture', 'new wallpaper', 'screen saver',
    'download wallpapers', 'appearance settings', 'my screen looks boring', 'photo behind my apps',
    'my kid on the screen', 'picture you see at startup', 'live wallpaper', 'hd backgrounds',
    'phone background', 'desktop theme', 'free wallpapers', 'mountains on a monitor',
    'set as wallpaper', 'decorate my phone',
  ],
  tr: [
    'duvar kağıdı', 'arka planı değiştir', 'ekran görseli', 'masaüstü arka planı',
    'ekranda manzara', 'içinde manzara olan ekran', 'kilit ekranı resmi', 'ana ekran resmi',
    'arka plan yap', 'ekranımı kişiselleştir', 'yeni duvar kağıdı', 'duvar kağıdı indir',
    'ekran koruyucu', 'görünüm ayarları', 'bilgisayarın arka planı', 'tema resmi',
    'ekranım çok sıkıcı', 'telefonun arkasına resim koymak', 'kızımın fotoğrafını ekrana koyayım',
    'açılınca çıkan manzara', 'simgelerin arkasındaki resim', 'volpeypır', 'canlı duvar kağıdı',
    'fon resmi', 'arka fon', 'ekran teması', 'ekranı süsle', '4k manzara resimleri',
    'duvar kağıdı ayarla', 'ücretsiz arka planlar',
  ],
};

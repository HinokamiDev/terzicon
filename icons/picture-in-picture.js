import { evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Picture in picture', tr: 'Pencere içinde görüntü' },
  topic: 'Sound and video',
  sectors: ['software', 'electronics'],
  words: {
    en: ['pip', 'mini player', 'floating video', 'pop out player'],
    tr: ['mini oynatıcı', 'küçük pencere', 'yüzen video', 'resim içinde resim'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3.4, 20, 17.2), p)],
    gap: [path(rect(10, 10.6, 14, 12), noRadius(p))],
    solid: [path(rect(11.6, 12.2, 10.4, 8.4), evenRadius(p, 1.8))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'picture in picture', 'small video in the corner', 'keep watching while browsing',
    'floating window', 'video over other apps', 'corner player', 'little screen inside screen',
    'detach the video', 'pop out video', 'shrink the video', 'window in a window', 'always on top',
    'watch while i work', 'minimize player', 'video thumbnail window', 'watch and text together',
    'video keeps playing when leaving', 'tiny tv in the corner', 'box inside a bigger box',
    'take notes while watching', 'pip mode', 'miniplayer', 'inset video', 'call in a small window',
    'keep the match on screen', 'undock the player',
  ],
  tr: [
    'pencere içinde pencere', 'köşede küçük video', 'video küçülsün',
    'gezinirken izlemeye devam et', 'ekran içinde ekran', 'yüzen pencere', 'köşede oynat',
    'videoyu ayır', 'videoyu köşeye al', 'oynatıcıyı küçült', 'her zaman üstte',
    'başka işe bakarken izle', 'küçük oynatıcı', 'mini ekran', 'videoyu ayrı pencerede aç',
    'hem izleyip hem yazışayım', 'mesaj atarken video kapanmasın', 'video kenarda dursun',
    'ders izlerken not alayım', 'ekranın köşesindeki ufak ekran', 'büyük kutunun içinde küçük kutu',
    'pip modu', 'piktür in piktür', 'üstte asılı kalan video', 'iç içe ekran', 'görüşmeyi küçült',
    'maçı köşede izle', 'yayın küçük pencerede', 'ayrılabilir oynatıcı',
  ],
};

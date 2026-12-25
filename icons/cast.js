import { capInset, circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Cast', tr: 'Ekrana yansıt' },
  topic: 'Sound and video',
  sectors: ['electronics'],
  words: {
    en: ['screen mirroring', 'cast to tv', 'share screen'],
    tr: ['televizyona yansıt', 'ekran paylaş', 'büyük ekranda izle'],
  },
  aliases: { sfSymbols: ['airplay.video', 'airplayvideo'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [
      line(
        [
          [2 + half, 8],
          [2 + half, 4 + half],
          [22 - half, 4 + half],
          [22 - half, 20 - half],
          [14.6, 20 - half],
        ],
        evenRadius(p, 2),
      ),
      `M${2 + capInset(p)} 12.4A${round(7.6 - capInset(p) * 0.2)} 7.6 0 0 1 9.6 20`,
      ...(p.simple ? [] : [`M${2 + capInset(p)} 16.2A3.8 3.8 0 0 1 5.8 20`]),
    ],
    solid: [circle(3.2, 18.9, p.simple ? 1.6 : 0.01)].slice(0, p.simple ? 1 : 0),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'watch on tv', 'phone screen too small', 'send video to tv', 'connect to tv', 'show my screen',
    'put on the big screen', 'connect to projector', 'play on another screen', 'show on monitor',
    'present my screen', 'mirror my phone', 'cast', 'screen cast', 'screencast', 'screen mirroring',
    'cast to tv', 'stream to tv', 'wireless display', 'mirror screen', 'play on tv',
    'project screen', 'smart tv', 'streaming device', 'beam',
  ],
  tr: [
    'filmi televizyonda izlemek istiyorum', 'telefon ekranı küçük', 'telefondaki videoyu tvye at',
    'tvye bağlan', 'kabloya gerek kalmadan izle', 'salondaki ekrana gönder', 'projeksiyona bağla',
    'toplantı ekranına ver', 'ekranımı göster', 'başka ekranda aç', 'hdmi kablosuz',
    'televizyona gönder', 'maçı büyük ekranda aç', 'monitöre aktar', 'ekrana yansıt',
    'ekran yansıtma', 'televizyona aktar', 'tv ye yansıt', 'kablosuz yansıtma',
    'ekran paylaşımı tv', 'büyük ekranda izle', 'yayınla', 'görüntü aktar',
    'telefonu televizyona bağla', 'yansıt', 'akıllı tv bağlantısı', 'ekran aktarımı',
    'köşesinde dalgalı ekran', 'televizyonda oynat',
  ],
};

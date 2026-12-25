import { path, rect } from '#draw';

export const about = {
  name: { en: 'TV', tr: 'Televizyon' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['screen', 'television', 'monitor', 'display'],
    tr: ['ekran', 'monitör', 'görüntü sistemleri'],
  },
  aliases: { sfSymbols: ['tv', 'display'], lucide: ['monitor', 'device-desktop'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3.6, 20, 13.6), p)],
    lines: [
      `M${p.roundCaps ? 7 + p.weight / 2 : 7} 20.6H${p.roundCaps ? 17 - p.weight / 2 : 17}M12 17V20.6`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [ 'screen', 'the screen',
    'television', 'screen', 'monitor', 'smart tv', 'watch tv', 'flat screen', 'broadcast',
    'channels', 'big screen', 'telly', 'living room screen', 'how many inches',
    'wall mounted screen', 'watch the match', 'series and movies', 'the box',
    'remote controlled screen', 'live tv', 'what is on tonight', 'home cinema',
    'satellite channels', 'television set',
  ],
  tr: [
    'televizyon', 'tv', 'ekran', 'tv izle', 'akıllı televizyon', 'monitör', 'dizi izle', 'display',
    'yayın', 'görüntü sistemleri', 'büyük ekran', 'kanal', 'televizyon modelleri', 'ayaklı ekran',
    'film izle', 'akşam maç izlediğimiz', 'salonun baş köşesi', 'televizyon alacağım', 'kaç inç',
    'uydu', 'kumandayla açılan', 'naklen yayın', 'canlı maç', 'dizi film', 'led ekran',
    'duvara asılan ekran', 'antenli kutu', 'teve', 'cam ekran', 'program akışı', 'hangi kanalda',
  ],
};

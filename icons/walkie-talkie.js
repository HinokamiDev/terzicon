import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Walkie talkie', tr: 'Telsiz' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'logistics', 'travel'],
  words: {
    en: ['two way radio', 'handheld radio', 'radio set'],
    tr: ['el telsizi', 'telsiz telefon', 'walkie talkie'],
  },
};

/** Long antenna, speaker slots and the talk key on the side. */
export function draw(p) {
  const rows = p.simple ? [13.6, 17.4] : [13, 15.6, 18.2];
  return {
    body: [path(rect(6, 9.2, 13, 12.8), evenRadius(p, 2.2))],
    solid: [
      path(rect(15.2, 1.6, 2.8, 9), evenRadius(p, 1.4)),
      ...(p.simple ? [] : [path(rect(8.2, 7.2, 3.6, 3, 0.4), evenRadius(p, 0.8))]),
      path(rect(4, 12, 2.8, 5), evenRadius(p, 0.8)),
    ],
    fineLines: rows.map((y) => `M10 ${y}H15`),
    selected: { fineLines: null, details: rows.map((y) => `M10 ${y}H15`) },
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'push to talk', 'over and out', 'do you copy', 'radio with antenna', 'security guard radio',
    'police radio', 'camping radio', 'kids walkie talkie', 'field communication',
    'talk to the crew', 'roger that', 'transceiver', 'event staff radio', 'radio channel',
    'off grid talk', 'ham radio', 'truck driver radio', 'antenna on top', 'copy that',
    'camping communication', '10-4', 'kids spy toy', 'talk to the team', 'handheld with antenna',
    'press button and speak', 'security team device',
  ],
  tr: [
    'bas konuş', 'tamam mı tamam', 'merkez beni duyuyor musun', 'antenli cihaz', 'güvenlik telsizi',
    'polis telsizi', 'kamp telsizi', 'çocuk telsizi', 'saha haberleşmesi', 'ekiple konuş',
    'anlaşıldı tamam', 'anons geç', 'telsiz kanalı', 'amatör telsiz', 'şantiye telsizi',
    'haberleşme cihazı', 'kamyoncu telsizi', 'antenli el cihazı', 'basıp konuşulan', 'tamam merkez',
    'güvenlik görevlisi cihazı', 'şantiye haberleşmesi', 'kamp haberleşme', 'kısa mesafe konuşma',
    'güvenlik ekibi', 'cızırtılı konuşma', 'operasyon ekibi', 'uzun antenli konuşma aleti',
    'telsizle konuşmak', 'güvenlikçilerin konuştuğu',
  ],
};

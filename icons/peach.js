export const about = {
  name: { en: 'Peach', tr: 'Şeftali' },
  topic: 'Food and drink',
  sectors: ['food', 'cosmetics'],
  words: {
    en: ['nectarine', 'stone fruit', 'summer fruit'],
    tr: ['nektarin', 'yaz meyvesi', 'bursa şeftalisi'],
  },
};

export function draw(p) {
  return {
    body: [
      'M12.6 6.6C14.2 5.8 15.6 5.6 17 5.8C20.2 6.4 22 9.4 22 13C22 18.2 17.8 22 12 22S2 18.2 2 13C2 8.8 4.8 5.6 8.6 5.6C10 5.6 11.4 6 12.6 6.6z',
    ],
    // The crease runs off the middle and only part of the way down.
    details: ['M12.6 7C15.6 9.6 15.8 14 13 17.4'],
    solid: p.simple
      ? ['M12 5C12.4 2.4 15.4 1 20 1.8C19 4.8 16 6 12 5z']
      : [
          'M12.6 5C13 2.4 15.8 1 20.2 1.8C19.2 4.8 16.2 6 12.6 5z',
          'M10.8 4.8C10.2 3 8.4 2 5.6 2.2C6.4 4.2 8.4 5.2 10.8 4.8z',
        ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'peach', 'fruit', 'nectarine', 'summer fruit', 'stone fruit', 'peach flavor', 'juicy',
    'fresh fruit', 'greengrocer', 'peach juice', 'produce', 'orchard fruit', 'fuzzy fruit',
    'peach tea', 'peach scent', 'apricot', 'ripe peach', 'soft skin', 'fuzzy skin',
    'juice runs down my chin', 'hard pit inside', 'georgia', 'peach cobbler', 'bellini',
    'iced tea flavor', 'peachy', 'blush color', 'canned peaches', 'fuzz',
  ],
  tr: [
    'şeftali', 'meyve', 'tüylü meyve', 'yaz meyvesi', 'şeftali aroması', 'şeftali suyu',
    'sulu meyve', 'manav', 'çekirdekli meyve', 'nektarin', 'taze meyve', 'pembe turuncu meyve',
    'şeftalili', 'bahçe meyvesi', 'meyve reyonu', 'bursa şeftalisi', 'şeftalili çay', 'kayısı',
    'şeftali kokusu', 'şeftali gibi cilt', 'tüyü elimi kaşındıran', 'içinden sert çekirdek çıkan',
    'kışa komposto', 'yanak gibi', 'şefdali', 'çıplak şeftali', 'yarma şeftali', 'ice tea',
    'buzlu çay', 'ısırınca suyu akan', 'şeftali reçeli', 'tüysüz şeftali', 'kadife kabuklu meyve',
  ],
};

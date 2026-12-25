import { capInset, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Option key', tr: 'Option tuşu' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['option', 'alt key', 'option symbol'],
    tr: ['option', 'alt tuşu', 'seçenek tuşu'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    lines: [
      line(
        [
          [round(2 + c), 5.4],
          [8.2, 5.4],
          [15.8, 18.6],
          [round(22 - c), 18.6],
        ],
        evenRadius(p, 1),
      ),
      `M${round(14 + c)} 5.4H${round(22 - c)}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'option key', 'alt', 'keyboard shortcut', 'modifier key', 'key combination', 'hold option',
    'keyboard symbol', 'option click', 'slanted line with a dash', 'shortcut keys',
    'key next to command', 'special characters key', 'menu shortcut', 'hotkey', 'alternate key',
    'mac keyboard alt', 'where is alt on mac', 'weird symbol in mac menu', 'opt', 'opt key',
    'cmd option esc', 'near the spacebar', 'hold to duplicate while dragging', 'alt gr',
    'step shaped line', 'option shift', 'mac shortcut glyph',
  ],
  tr: [
    'option tuşu', 'alt', 'klavye kısayolu', 'kısayol tuşu', 'tuş birleşimi', 'option basılı tut',
    'klavye simgesi', 'menüdeki kısayol işareti', 'command yanındaki tuş', 'özel karakter tuşu',
    'değiştirici tuş', 'kısayollar', 'kırık çizgi işareti', 'option ile tıkla', 'klavyede alt',
    'opşın', 'mac klavyesindeki tuş', 'macte alt tuşu nerede', 'eğik merdiven gibi çizgi',
    'boşluk tuşunun yanındaki', 'et işareti nasıl yapılır macte', 'basılı tutunca kopyalar',
    'kısayoldaki garip işaret', 'cmd option', 'sürüklerken çoğaltma tuşu', 'seçenekler tuşu',
    'zorla kapatma kısayolu',
  ],
};

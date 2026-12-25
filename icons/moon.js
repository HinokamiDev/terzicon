export const about = {
  name: { en: 'Moon', tr: 'Gece' },
  topic: 'Weather and nature',
  sectors: ['core'],
  words: {
    en: ['dark mode', 'night mode', 'dark theme'],
    tr: ['koyu tema', 'karanlık mod', 'gece modu', 'ay', 'hilal'],
  },
  aliases: { sfSymbols: ['moon'] },
};

export function draw() {
  return {
    body: ['M21 14.4A9.4 9.4 0 1 1 9.6 3A7.6 7.6 0 0 0 21 14.4z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'screen hurts my eyes', 'screen too bright', 'black background', 'turn the lights off',
    'switch to dark', 'moonlight', 'good night', 'overnight', 'quiet hours', 'night shift',
    'shape in the night sky', 'low light', 'moon', 'crescent', 'night', 'dark mode', 'night mode',
    'dark theme', 'lunar', 'sleep', 'crescent moon', 'do not disturb', 'bedtime', 'nighttime',
    'theme toggle',
  ],
  tr: [
    'gözlerimi alıyor bu ekran', 'ekran çok parlak', 'siyah arka plan', 'siyah ekran',
    'beyaz ekranı kapat', 'karanlığa geç', 'mehtap', 'ayça', 'kameri', 'gökyüzünde gece görünen',
    'uykum geldi', 'sessize al geceleyin', 'gece teslimatı', 'nöbetçi', 'geceleyin açık', 'ay',
    'hilal', 'gece', 'karanlık mod', 'gece modu', 'koyu tema', 'uyku modu', 'ay dede', 'yarım ay',
    'rahatsız etme', 'uyku', 'gökteki ay', 'ayın evreleri', 'karanlık', 'yatma vakti',
  ],
};

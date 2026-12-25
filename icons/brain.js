export const about = {
  name: { en: 'Brain', tr: 'Beyin' },
  topic: 'Health',
  sectors: ['health', 'education'],
  words: {
    en: ['mind', 'memory', 'neurology', 'thinking', 'psychology'],
    tr: ['zihin', 'hafıza', 'nöroloji', 'düşünme', 'psikoloji'],
  },
  aliases: { sfSymbols: ['brain'] },
};

export function draw(p) {
  return {
    body: [
      'M12 4.6A3.5 3.5 0 0 0 5.8 5.8A3.9 3.9 0 0 0 3 11.2A4.1 4.1 0 0 0 4.6 17A4 4 0 0 0 12 19.6A4 4 0 0 0 19.4 17A4.1 4.1 0 0 0 21 11.2A3.9 3.9 0 0 0 18.2 5.8A3.5 3.5 0 0 0 12 4.6z',
    ],
    details: ['M12 4.6V19.6'].concat(
      p.simple
        ? []
        : [
            'M9.2 8.6C9.2 10.2 8 11 6.4 11M14.8 8.6C14.8 10.2 16 11 17.6 11',
            'M9 16C9 14.8 8.2 14.2 7 14.2M15 16C15 14.8 15.8 14.2 17 14.2',
          ],
    ),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'smart', 'i keep forgetting', 'brain surgery', 'neurologist', 'mind games', 'train your brain',
    'concentrate', 'focus better', 'artificial intelligence', 'iq test', 'therapy',
    'organ in the head', 'brain', 'mind', 'intelligence', 'thinking', 'memory', 'neurology',
    'psychology', 'mental health', 'knowledge', 'reasoning', 'brainstorm', 'cognition',
  ],
  tr: [
    'kafa yoran organ', 'beynimiz', 'dimağ', 'ezberle', 'aklımda tutamıyorum', 'unutkanlık',
    'beyin cerrahı', 'beyin ve sinir cerrahisi', 'nöroloji bölümü', 'konsantre olamıyorum',
    'psikolojik destek', 'yapay zekâ', 'zekâ testi', 'beyin fırtınası', 'akıllıca seçim', 'beyin',
    'zeka', 'akıl', 'akıllı', 'düşünme', 'zihin', 'fikir yürütme', 'hafıza', 'öğrenme', 'psikoloji',
    'ruh sağlığı', 'nöroloji', 'kafa yor', 'bilgi birikimi', 'zeka oyunu', 'pembe kıvrımlı organ',
  ],
};

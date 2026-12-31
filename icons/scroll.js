export const about = {
  name: { en: 'Scroll', tr: 'Parşömen' },
  topic: 'Games and culture',
  sectors: ['books', 'education'],
  words: { en: ['parchment', 'papyrus', 'manuscript'], tr: ['tomar', 'ferman', 'rulo kağıt'] },
};

export function draw(p) {
  const text = p.simple ? 'M11.6 9H14.4' : 'M11.4 7.4H14.6M11.4 11.6H14.6';
  return {
    // The sheet curls to the front at the top left and at the bottom right.
    body: [
      'M5.3 2H15.2A3.2 3.2 0 0 1 18.4 5.2V15.4H22V18.7A3.3 3.3 0 0 1 18.7 22H9.9A3.3 3.3 0 0 1 6.6 18.7V9H2V5.3A3.3 3.3 0 0 1 5.3 2z',
    ],
    details: ['M7.6 9V5.3A2.3 2.3 0 0 0 5.3 3', 'M21 16.4H13V18.7A2.3 2.3 0 0 1 10.7 21', text],
    cutouts: ['M7.6 10V5.3A2.3 2.3 0 0 0 5.3 3', 'M23 16.2H13V18.7A2.3 2.3 0 0 1 10.7 21', text],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'scroll', 'decree', 'ancient document', 'rolled paper', 'proclamation', 'lore', 'charter',
    'ancient text', 'historical document', 'royal decree', 'treasure map paper', 'old letter',
    'middle ages', 'history lesson', 'wax seal letter', 'rolled up paper', 'treasure map',
    'magic spell paper', 'quest log', 'dead sea', 'curled edges paper', 'paper rolled both ends',
    'ancient letter from king', 'curled old paper',
  ],
  tr: [
    'parşömen', 'eski belge', 'bildiri', 'yazıt', 'sertifika kağıdı', 'tarihi metin',
    'kıvrılmış kağıt', 'destan', 'osmanlı fermanı', 'padişah buyruğu', 'eski mektup',
    'hazine haritası kağıdı', 'el yazması', 'tarih dersi', 'papirüs', 'orta çağ',
    'kıvrılmış eski kağıt', 'iki ucu rulo kağıt', 'padişah fermanı', 'hazine haritası', 'eski yazı',
    'antik belge', 'osmanlı belgesi', 'kenarları dönmüş kağıt', 'kraldan mektup',
    'diploma gibi rulo', 'oyunda büyü kağıdı', 'görev listesi oyunda',
  ],
};

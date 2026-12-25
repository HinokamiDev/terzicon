import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Experiment', tr: 'Deney' },
  topic: 'School and science',
  sectors: ['cosmetics', 'health', 'education'],
  words: {
    en: ['flask', 'chemistry', 'lab test', 'formula', 'beta feature'],
    tr: ['laboratuvar şişesi', 'kimya', 'içerik testi', 'formül', 'deney tüpü'],
  },
  aliases: { sfSymbols: ['flask'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8.8, 2.4, 0],
          [15.2, 2.4, 0],
          [15.2, 9, 0.6],
          [21.6, 22, 1.6],
          [2.4, 22, 1.6],
          [8.8, 9, 0.6],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    lines: [`M${round(7 + capInset(p))} ${round(2 + p.weight / 2)}H${round(17 - capInset(p))}`],
    details: ['M4 15.8H20'],
    dots: p.simple ? null : [circle(10.4, 18.6, 1), circle(14.4, 18.2, 0.9)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'laboratory', 'beaker', 'erlenmeyer', 'science experiment', 'bubbling liquid', 'potion',
    'try new features', 'early access', 'clinically tested', 'dermatologically tested',
    'whats in it', 'chemist lab', 'mad scientist', 'research and development', 'ab test',
    'try something new', 'conical flask', 'beta program', 'glass bottle with green liquid',
    'mix chemicals', 'lets see what happens', 'active ingredients', 'labs feature',
    'still testing it',
  ],
  tr: [
    'laboratuvar', 'erlen', 'konik şişe', 'dibi geniş şişe', 'içinde sıvı olan şişe',
    'fokurdayan şişe', 'kimyager', 'fen deneyi', 'deneme sürümü', 'henüz deneme aşamasında',
    'yeni özelliği dene', 'laboratuvarda test edildi', 'klinik olarak test edildi', 'içinde ne var',
    'iksir', 'deney yapmak', 'çılgın bilim adamı', 'kimya dersi', 'kimya seti', 'beta',
    'beta özellik', 'balon joje', 'cam şişede renkli sıvı', 'bakalım ne olacak',
    'karışım hazırlamak', 'a b testi', 'arge', 'laboratuvar hizmetleri', 'erlenmayer',
    'köpüren şişe', 'aktif içerikler',
  ],
};

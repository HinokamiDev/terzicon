export const about = {
  name: { en: 'Diaper', tr: 'Bebek bezi' },
  label: { en: 'Diapers', tr: 'Bebek bezi' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: { en: ['nappy', 'diapers'], tr: ['bez', 'ıslak mendil', 'alt değiştirme'] },
};

export function draw() {
  return {
    body: [
      'M3.2 4.6C8.6 5.8 15.4 5.8 20.8 4.6A1 1 0 0 1 22 5.6V10.2A1 1 0 0 1 21.1 11.2C18.6 11.5 17.2 13.2 17 15.6C16.8 18.4 14.8 20.4 12 20.4S7.2 18.4 7 15.6C6.8 13.2 5.4 11.5 2.9 11.2A1 1 0 0 1 2 10.2V5.6A1 1 0 0 1 3.2 4.6z',
    ],
    details: ['M2 8.4H6.4M17.6 8.4H22'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'diaper', 'nappy', 'diapers', 'nappies', 'diaper change', 'nappy changing', 'baby wipes',
    'changing station', 'baby hygiene', 'diaper pants', 'disposable diaper', 'change the baby',
    'baby is wet', 'leaks at night', 'time for a change', 'potty training', 'rash cream',
    'where to change baby', 'absorbent pants', 'which size nappy', 'baby bum', 'cloth nappy',
    'pull ups', 'wet bottom',
  ],
  tr: [
    'bebek bezi', 'bez', 'bebek altı', 'alt değiştirme', 'hazır bez', 'külot bez', 'alt açma',
    'bezi değiştir', 'ıslak mendil', 'pişik', 'bebek bakım malzemesi', 'bez paketi', 'alt bezi',
    'bebek hijyeni', 'altı ıslanmış', 'gece sızdırıyor', 'çişi geldi', 'kaka yaptı',
    'altını temizle', 'kaç numara bez', 'bel bantlı külot', 'poposu kızarmış', 'tuvalet eğitimi',
    'kundak bezi', 'ara bezi', 'alt değiştirme odası', 'yeni doğan bezi', 'çocuk bezi',
    'emici pamuk', 'altını değiştirecek yer',
  ],
};

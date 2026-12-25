import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Plunger', tr: 'Lavabo pompası' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['drain', 'clogged sink', 'plumbing', 'unblock'],
    tr: ['lavabo açacağı', 'gider açıcı', 'tıkanıklık', 'tesisat'],
  },
};

export function draw(p) {
  return {
    body: ['M6.8 18.6V16A5.2 5.2 0 0 1 17.2 16V18.6z'],
    lines: [`M12 ${round(1.6 + capInset(p))}V11.4`],
    solid: [path(rect(5, 18, 14, 4.2), evenRadius(p, 2.1))],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'plunger', 'toilet plunger', 'unclog', 'clogged toilet', 'blocked drain', 'blocked sink',
    'plumber', 'plumbing', 'sink plunger', 'bathroom tool', 'suction cup', 'clog', 'drain cleaner',
    'water wont go down', 'toilet wont flush', 'call a plumber', 'the sink is backed up',
    'toilet is overflowing', 'rubber cup on a stick', 'push and pull to unblock',
    'hair in the drain', 'stick next to the toilet', 'emergency plumber',
    'drain unblocking service', 'shower not draining', 'force cup', 'fix a blockage',
    'plumbers friend',
  ],
  tr: [
    'lavabo pompası', 'pompa', 'tuvalet pompası', 'lavabo açacağı', 'gider açıcı',
    'tıkanıklık açmak', 'lavabo tıkandı', 'tuvalet tıkandı', 'tesisatçı', 'tesisat',
    'vantuzlu sopa', 'gider tıkalı', 'su gitmiyor', 'sıhhi tesisat', 'tıkanıklık açma',
    'klozet taştı', 'lavabo su çekmiyor', 'mutfak gideri doldu', 'tuvalet taşıyor ne yapayım',
    'ucu lastik tahta sap', 'basıp çekince ses çıkaran', 'banyoda köşede duran sopa',
    'pompalı açacak', 'lavabo pompalama', 'plancır', 'su tesisatçısı çağır', 'kanal açma',
    'robotla tıkanıklık açma', 'saç tıkamış', 'rögar tıkandı', 'lastik vantuz',
  ],
};

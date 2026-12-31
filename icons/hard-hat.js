import { path, rect, round } from '#draw';

export const about = {
  name: { en: 'Hard hat', tr: 'Baret' },
  topic: 'Vans and cargo',
  sectors: ['home', 'logistics'],
  words: {
    en: ['safety helmet', 'construction helmet', 'helmet'],
    tr: ['iş güvenliği bareti', 'koruyucu kask', 'inşaat bareti'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const rib = p.sharp ? 'V4.4H15.4V7' : 'V5.6Q8.6 4.4 9.8 4.4H14.2Q15.4 4.4 15.4 5.6V7';
  return {
    // The raised rib over the crown makes it a helmet and not a cap.
    body: [`M3.6 18V14.8A8.4 8.4 0 0 1 8.6 7${rib}A8.4 8.4 0 0 1 20.4 14.8V18z`],
    details: [`M${round(8.6 + half)} 7V11.8M${round(15.4 - half)} 7V11.8`],
    solid: [path(rect(1.8, 16.4, 20.4, 3.8, { radius: 1.6 }), p)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'construction worker', 'occupational safety', 'protective equipment', 'work safety',
    'site engineer', 'ppe', 'head protection', 'builder', 'safety first', 'foreman',
    'architect on site', 'work accident', 'engineering', 'helmet required', 'site visit',
    'yellow helmet', 'wear at building site', 'engineer hat', 'protects your head', 'contractor',
    'miner helmet', 'hat for falling objects', 'yellow plastic hat', 'building site hat',
  ],
  tr: [
    'inşaat kaskı', 'iş güvenliği', 'işçi', 'inşaat işçisi', 'şantiye şefi', 'koruyucu ekipman',
    'kafa koruması', 'mühendis', 'baretsiz girilmez', 'iş kazası', 'kask takmak zorunlu', 'isg',
    'inşaat mühendisi', 'sarı kask', 'saha ziyareti', 'iş elbisesi', 'sarı kafalık',
    'şantiyede takılan', 'işçi kaskı', 'kafayı koruyan', 'mühendis şapkası', 'isg eğitimi',
    'inşaat kafalığı', 'maden işçisi', 'koruyucu donanım', 'baret takmak', 'sarı sert şapka',
    'kafaya düşen taş', 'şantiyeye girerken takılan',
  ],
};

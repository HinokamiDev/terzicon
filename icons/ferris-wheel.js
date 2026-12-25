import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Ferris wheel', tr: 'Dönme dolap' },
  topic: 'Games and culture',
  sectors: ['travel', 'baby'],
  words: {
    en: ['big wheel', 'amusement park', 'funfair'],
    tr: ['lunapark', 'seyir çarkı', 'eğlence parkı'],
  },
};

/** Five cabins; the legs stand where the sixth would hang. */
export function draw(p) {
  const c = capInset(p);
  const r = 7.2;
  const cabins = [-90, -30, 30, 150, 210].map((degrees) => {
    const a = (degrees * Math.PI) / 180;
    return [round(12 + r * Math.cos(a)), round(10.8 + r * Math.sin(a))];
  });
  return {
    fineLines: [
      circle(12, 10.8, r),
      ...(p.simple ? [] : cabins.map((q) => `M12 10.8L${q.join(' ')}`)),
    ],
    lines: [
      `M${round(6 + c * 0.4)} ${round(22 - c)}L12 10.8L${round(18 - c * 0.4)} ${round(22 - c)}`,
    ],
    solid: [
      ...cabins.map(([x, y]) =>
        path(rect(round(x - 2.1), round(y - 1.6), 4.2, 3.6), evenRadius(p, 1.4)),
      ),
      ...(p.simple ? [] : [circle(12, 10.8, 1.7)]),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ferris wheel', 'amusement park', 'theme park', 'funfair', 'carnival', 'big wheel',
    'observation wheel', 'fairground', 'attraction', 'entertainment', 'family fun', 'rides',
    'see the city from above', 'day out with kids', 'giant wheel', 'wheel with cabins',
    'park tickets', 'fun day out', 'london eye', 'stuck at the top', 'slow spinning ride',
    'fair with cotton candy', 'romantic ride', 'seats going round', 'afraid of heights ride',
    'county fair', 'wheel in the sky', 'carnival date night', 'lit up wheel', 'gondolas turning',
  ],
  tr: [
    'dönme dolap', 'lunapark', 'eğlence parkı', 'tema parkı', 'panayır', 'büyük çark', 'festival',
    'çocuklarla gezmek', 'eğlence yeri', 'şehri yukarıdan izlemek', 'lunaparka gitmek',
    'seyir çarkı', 'hafta sonu eğlencesi', 'atraksiyon', 'kabinli çark', 'lunapark bileti',
    'fuar alanı', 'dönen kabinler', 'dönmedolap', 'tepede durunca korktum',
    'ağır ağır dönen tekerlek', 'koca tekerlek', 'bayram yeri', 'en tepeden manzara',
    'içine oturulan dönen çark', 'sevgiliyle gidilecek yer', 'izmir fuarı', 'pamuk şeker yenen yer',
    'lunaparkın simgesi', 'viyanadaki dönme dolap', 'günübirlik eğlence', 'ışıklı dev çark',
  ],
};

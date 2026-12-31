import { circle, round } from '#draw';

export const about = {
  name: { en: 'Lifebuoy', tr: 'Can simidi' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['life ring', 'lifebelt', 'ring buoy', 'life saver'],
    tr: ['cankurtaran simidi', 'cankurtaran halkası', 'kurtarma simidi'],
  },
};

/** Piece of the ring between two radii, `spread` degrees to each side of `degrees`. */
function band(inner, outer, degrees, spread) {
  const at = (r, d) =>
    `${round(12 + r * Math.cos((d * Math.PI) / 180))} ${round(12 + r * Math.sin((d * Math.PI) / 180))}`;
  const [from, to] = [degrees - spread, degrees + spread];
  return `M${at(outer, from)}A${outer} ${outer} 0 0 1 ${at(outer, to)}L${at(inner, to)}A${inner} ${inner} 0 0 0 ${at(inner, from)}z`;
}

export function draw() {
  const bands = (inner, outer, spread) =>
    [45, 135, 225, 315].map((degrees) => band(inner, outer, degrees, spread));
  return {
    body: [circle(12, 12, 10)],
    holes: [circle(12, 12, 4.2)],
    solid: bands(3.6, 9.4, 14),
    // Filled, the four bands turn into windows that keep a rim on both sides.
    selected: { solid: null, dots: bands(5.8, 8.4, 20) },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lifeguard', 'save someone from drowning', 'water rescue', 'throw a line', 'beach safety',
    'pool safety', 'boat safety equipment', 'swimming safety', 'man overboard', 'coast guard',
    'rescue ring', 'emergency at sea', 'rescue me', 'drowning', 'safety on board',
    'red and white ring', 'throw to drowning person', 'help center', 'get support',
    'pool safety ring', 'ship safety ring', 'floating rescue ring', 'customer help',
  ],
  tr: [
    'plaj cankurtaranı', 'boğulan var', 'suda kurtarma', 'denize düştü', 'plaj güvenliği',
    'havuz güvenliği', 'tekne güvenlik malzemesi', 'imdat', 'sahil güvenlik', 'denizde acil durum',
    'yüzme bilmiyorum', 'kurtarın beni', 'boğulma tehlikesi', 'gemi güvertesi',
    'denize simit atmak', 'boğulana atılan halka', 'kırmızı beyaz halka', 'denize düşene atılan',
    'gemide asılı halka', 'can yeleği yanında duran', 'havuz kenarı halkası', 'yardım merkezi',
    'yardıma ihtiyacım var', 'destek al', 'cankurtaran', 'denizde kurtaran', 'ipli yüzen halka',
    'kurtarıcı halka',
  ],
};

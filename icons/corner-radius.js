import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Corner radius', tr: 'Köşe yuvarlaklığı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['corner', 'rounded corner', 'border radius', 'corner rounding'],
    tr: ['yuvarlak köşe', 'köşe yarıçapı', 'köşe ovalliği'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = round(2.4 + half);
  const b = round(21.6 - half);
  const c = capInset(p);
  const dash = (from, to) => [round(from + c), round(to - c)];
  const [m, n] = dash(9, 13.6);
  const [u] = dash(17, 21.6);
  return {
    // One corner is what is being set; the rest of the frame only hints at the shape.
    lines: [
      `M${a} ${round(13.6 - c)}V${round(a + 7.6)}A7.6 7.6 0 0 1 ${round(a + 7.6)} ${a}H${round(13.6 - c)}`,
      `M${u} ${a}H${b}V${round(7 - c)}M${b} ${m}V${n}M${b} ${u}V${b}H${u}M${n} ${b}H${m}M${round(7 - c)} ${b}H${a}V${u}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'round the corners', 'smooth corner', 'soft corners', 'one round corner', 'curved corner',
    'make corners round', 'radius setting', 'border rounding', 'rounded rectangle',
    'sharp or round corners', 'corner smoothing', 'fillet', 'edge curve', 'css radius',
    'button corners', 'dashed frame with a curve', 'adjust the radius', 'corners too sharp',
    'pill button', 'squircle', 'chamfer', 'quarter circle corner', 'bevel', 'how round is it',
    'rounded card', 'phone screen corner', 'css rounding', 'border radius 8', 'soft edges',
  ],
  tr: [
    'köşeleri yuvarla', 'köşeyi yuvarlat', 'köşe yumuşatma', 'yumuşak köşe', 'oval köşe',
    'tek köşesi yuvarlak', 'köşe ayarı', 'köşe kavisi', 'köşeyi ovalleştir', 'sivri köşe olmasın',
    'düğme köşesi', 'kenar yuvarlama', 'kavisli köşe', 'radyus', 'radius', 'yuvarlak kenarlı kutu',
    'kesik çizgili çerçeve', 'köşe yarıçapını değiştir', 'köşeler çok sert',
    'kutunun köşesi batmasın', 'köşeleri kırp yuvarla', 'apple gibi yuvarlak köşe', 'köşe pahı',
    'pah kırma', 'oval kenar', 'kart köşesi', 'kıvrık köşe', 'çeyrek daire köşe',
    'masa köşesi yuvarlatma', 'kaç piksel yuvarlak', 'hap şeklinde düğme', 'köşe eğrisi',
    'telefon köşesi gibi',
  ],
};

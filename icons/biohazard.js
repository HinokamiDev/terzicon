import { around, circle, round } from '#draw';

export const about = {
  name: { en: 'Biohazard', tr: 'Biyolojik tehlike' },
  topic: 'Health',
  sectors: ['health', 'education'],
  words: {
    en: ['biological hazard', 'infectious waste', 'hazmat'],
    tr: ['biyolojik risk', 'tıbbi atık', 'tehlikeli atık'],
  },
};

// Three open rings that run into each other, thick inside and pointed outside, and a ring over them.
export function draw(p) {
  const w = p.simple ? 1.9 : p.weight;
  const [near, r] = [5.6, 5.6];
  const [far, inner] = [round(near + w * 0.75), round(r - w * 0.46)];
  const u = (far * far - near * near + r * r - inner * inner) / (2 * (far - near));
  const v = Math.sqrt(r * r - (u - near) ** 2);
  return {
    solid: ['M10 13.4A2 2 0 0 1 14 13.4A2 2 0 0 1 10 13.4z'].concat(
      around(3, (a) => {
        const [c, s] = [Math.cos(a), Math.sin(a)];
        const at = (t) => `${round(12 + u * c - t * s)} ${round(13.4 + u * s + t * c)}`;
        return `M${at(v)}A${r} ${r} 0 1 1 ${at(-v)}A${inner} ${inner} 0 1 0 ${at(v)}z`;
      }),
    ),
    [p.simple ? 'fineLines' : 'lines']: [circle(12, 13.4, p.simple ? 5.4 : 4.9)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'biohazard', 'biological hazard', 'toxic', 'hazardous waste', 'medical waste', 'infectious',
    'contamination', 'quarantine', 'health hazard', 'lab warning', 'hazmat', 'contaminated area',
    'used needles', 'sharps container', 'infection risk', 'three horned circle sign',
    'do not touch this waste', 'where do i throw needles', 'germs do not touch',
    'hospital yellow sign', 'resident evil', 'outbreak', 'pathogen', 'biosafety level',
    'clinical waste collection', 'decontamination service', 'lab samples',
    'radioactive like symbol',
  ],
  tr: [
    'biyolojik tehlike', 'tehlikeli atık', 'biyolojik risk', 'tıbbi atık', 'enfeksiyon riski',
    'karantina', 'laboratuvar uyarısı', 'sağlığa zararlı', 'virüs tehlikesi', 'üç hilal işareti',
    'tehlike sembolü', 'kirli atık', 'atık kutusu', 'iğne atığı', 'bulaşma tehlikesi',
    'steril değil', 'kırmızı çöp poşeti', 'iğneler nereye atılacak', 'elleme mikrop var',
    'hastanedeki sarı uyarı işareti', 'zombi filmindeki işaret', 'bayohazard', 'biyohazard',
    'resident evil işareti', 'sarı tulumlu ekip', 'enfekte atık toplama', 'tehlikeli madde taşıma',
    'laboratuvar güvenliği', 'dezenfeksiyon hizmeti', 'biyogüvenlik', 'patojen', 'numune kabı',
  ],
};

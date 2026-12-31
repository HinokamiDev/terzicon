export const about = {
  name: { en: 'Half circle', tr: 'Yarım daire' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['semicircle', 'half round', 'half disc', 'dome shape'],
    tr: ['yarım çember', 'yarı daire', 'yarım yuvarlak', 'yarım disk'],
  },
};

export function draw(p) {
  const r = p.sharp ? 0 : Math.min(p.radius, 1.4);
  const base = r ? 17.7 : 17;
  const y = base - r;
  return {
    body: [
      r
        ? `M2 ${y}A10 10 0 0 1 22 ${y}A${r} ${r} 0 0 1 ${22 - r} ${base}H${2 + r}A${r} ${r} 0 0 1 2 ${y}z`
        : `M2 ${base}A10 10 0 0 1 22 ${base}z`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'half of a circle', 'circle cut in half', 'flat bottom round top', 'half moon shape',
    'arch shape', 'protractor shape', '180 degrees', 'area of a semicircle', 'half pie',
    'shape tool', 'round on one side', 'geometry shape', 'draw a semicircle', 'igloo shape',
    'watermelon slice shape', 'sunset shape', 'letter d shape', 'cut along the diameter',
    'tunnel shape', 'half', 'taco shape', 'half moon outline', 'bisected circle', 'hemicycle',
  ],
  tr: [
    'dairenin yarısı', 'ikiye bölünmüş daire', 'altı düz üstü yuvarlak', 'kubbe şekli',
    'yarım ay şekli', 'iletki şekli', '180 derece', 'yarım dairenin alanı',
    'yarım çemberin çevresi', 'bir yanı düz yuvarlak', 'geometrik şekil', 'yarım daire çiz',
    'kemer şekli', 'yarım pasta dilimi', 'yarısı kesilmiş yuvarlak', 'yarım karpuz biçimi',
    'gün batımı biçimi', 'iglo biçimi', 'ekmek dilimi biçimi', 'düz kenarlı yarım', 'd harfi yatık',
    'tünel ağzı biçimi', 'çapından kesilmiş daire', 'gökkuşağı biçimi dolu', 'yarım', 'yarım top',
    'yarım elma biçimi', 'yarım daire hesaplama',
  ],
};

import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Shock absorber', tr: 'Amortisör' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['suspension', 'spring', 'damper', 'coil'],
    tr: ['süspansiyon', 'yay', 'amortisör değişimi', 'yürüyen aksam'],
  },
};

export function draw(p) {
  return {
    solid: [circle(12, 3.7, 1.7), circle(12, 20.3, 1.7)],
    lines: [
      `M${round(6 + capInset(p))} 6.6H${round(18 - capInset(p))}M${round(6 + capInset(p))} 17.4H${round(18 - capInset(p))}`,
      p.simple
        ? 'M17 6.6L7 10.2L17 13.8L7 17.4'
        : 'M16.8 6.6L7.2 8.8L16.8 11L7.2 13.1L16.8 15.2L7.2 17.4',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shock absorbers', 'strut', 'coil spring', 'coilover', 'suspension repair',
    'suspension service', 'bouncy ride', 'car bounces over bumps', 'knocking over potholes',
    'ride comfort', 'damping', 'shocks', 'spring around a tube', 'replace shocks', 'leaking strut',
    'rough ride', 'handling problem', 'absorbs bumps', 'suspension setup',
  ],
  tr: [
    'amortisör arızası', 'amortisör patladı', 'yaylı silindir', 'üstüne yay sarılı boru',
    'süspansiyon sistemi', 'süspansiyon bakımı', 'helezon yay', 'sarsıntı emici', 'darbe emici',
    'araba çok zıplıyor', 'kasiste vuruyor', 'alttan tak tuk ses geliyor',
    'çukurda sert hissettiriyor', 'araç yalpalıyor', 'yol tutuşu bozuldu', 'sarsmadan giden araba',
    'sönümleyici', 'takoz ve amortisör', 'ön takım', 'yumuşak sürüş', 'yaylanma',
    'amortisör yağ kaçırıyor', 'zıplama önleyen parça', 'süspansiyon ayarı', 'amortisör fiyatı',
  ],
};

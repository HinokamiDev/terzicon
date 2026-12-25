import { circle, round } from '#draw';

export const about = {
  name: { en: 'Brake', tr: 'Fren' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['brake disc', 'brake pad', 'brakes', 'abs'],
    tr: ['fren diski', 'fren balatası', 'balata değişimi'],
  },
};

/** Part of a ring around 11, 12, from `-degrees` to `degrees`. */
function sector(inner, outer, degrees) {
  const angle = (degrees * Math.PI) / 180;
  const at = (r, side) =>
    `${round(11 + r * Math.cos(angle))} ${round(12 + side * r * Math.sin(angle))}`;
  return `M${at(outer, -1)}A${outer} ${outer} 0 0 1 ${at(outer, 1)}L${at(inner, 1)}A${inner} ${inner} 0 0 0 ${at(inner, -1)}z`;
}

export function draw() {
  return {
    body: [circle(11.4, 12, 9.4)],
    holes: [circle(11.4, 12, 2.3)],
    dots: [circle(8.8, 7.2, 1.05), circle(5.9, 12, 1.05), circle(8.8, 16.8, 1.05)],
    solid: [sector(6.6, 11, 34)],
    gap: [sector(5.2, 13, 44)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'braking system', 'brake service', 'brake caliper', 'rotor', 'disc and caliper', 'brake fluid',
    'drum brake', 'squealing brakes', 'car wont stop properly', 'soft pedal', 'stopping distance',
    'slow down', 'worn pads', 'brake warning light', 'shaking when braking', 'stopping power',
    'brake replacement', 'the disc inside the wheel', 'emergency braking',
  ],
  tr: [
    'frenler', 'fren sistemi', 'fren bakımı', 'disk ve kaliper', 'kaliper', 'kampana',
    'fren hidroliği', 'fren yağı', 'araba durmuyor', 'frenden ses geliyor',
    'fren yaparken titriyor', 'pedal yumuşadı', 'durma mesafesi', 'yavaşlat',
    'arabayı durduran parça', 'tekerin içindeki yuvarlak disk', 'delikli metal disk',
    'balata bitti', 'balata fiyatı', 'fren uyarı lambası', 'ani fren', 'fren kontrolü',
    'acil frenleme', 'disk tornalama', 'gıcırtı yapıyor durunca',
  ],
};

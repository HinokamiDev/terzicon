import { round } from '#draw';

export const about = {
  name: { en: 'Pacifier', tr: 'Emzik' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: { en: ['dummy', 'soother'], tr: ['yalancı emzik'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const r = 3.9 - half;
  return {
    body: [
      'M3.5 8.3C8.7 9.9 15.3 9.9 20.5 8.3A1.3 1.3 0 0 1 22 9.7C21.6 13.2 18.6 15 12 15S2.4 13.2 2 9.7A1.3 1.3 0 0 1 3.5 8.3z',
    ],
    solid: [
      'M9.7 8.2C9.7 6.8 8.6 6.1 8.6 4.7A3.4 2.9 0 0 1 15.4 4.7C15.4 6.1 14.3 6.8 14.3 8.2C12.8 8.5 11.2 8.5 9.7 8.2z',
    ],
    lines: [
      `M9.4 ${round(18.1 - Math.sqrt(Math.max(0.1, r * r - 6.76)))}A${round(r)} ${round(r)} 0 1 0 14.6 ${round(18.1 - Math.sqrt(Math.max(0.1, r * r - 6.76)))}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pacifier', 'dummy', 'soother', 'binky', 'baby pacifier', 'teether ring', 'silicone pacifier',
    'comforter', 'soothe baby', 'orthodontic soother', 'sucking toy', 'baby dummy',
    'baby wont stop crying', 'help baby sleep', 'stop thumb sucking', 'rubber teat with ring',
    'calm the baby', 'plug for baby mouth', 'sucker', 'thing babies suck', 'paci',
    'quiet the little one', 'teething', 'clip on soother',
  ],
  tr: [
    'emzik', 'yalancı emzik', 'bebek emziği', 'emmelik', 'halkalı emzik', 'bebek sakinleştirici',
    'ağız emziği', 'emzik askısı', 'bebek ağlıyor', 'uyku emziği', 'silikon emzik', 'emzikler',
    'oyalama emziği', 'damaklı emzik', 'bebek susmuyor', 'uyutamıyorum', 'parmak emmesin',
    'ağzına verince susan', 'emziği bırakmıyor', 'meme ucu gibi lastik', 'diş kaşıyıcı',
    'kordonlu ağız şeyi', 'halkası olan lastik', 'avutmak için', 'ağlamayı kes', 'lolik', 'sustur',
    'yere düşen emzik', 'bebeğin ağzındaki', 'emziği kaybettik',
  ],
};

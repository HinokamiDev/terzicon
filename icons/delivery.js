import { circle, edge, line, maxRadius, path, rect, round } from '#draw';
import { draw as drawPackage } from './package.js';

export const about = {
  name: { en: 'Delivery', tr: 'Kargo' },
  hint: { en: 'Shipping and delivery information.', tr: 'Kargo ve teslimat bilgisi.' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'automotive', 'logistics'],
  words: {
    en: ['shipping', 'truck', 'shipment', 'free shipping', 'tracking'],
    tr: [
      'teslimat',
      'kamyon',
      'gönderi',
      'sevkiyat',
      'ücretsiz kargo',
      'hızlı teslimat',
      'nakliye',
      'kargo takibi',
      'gönderi takibi',
      'gönderi sorgula',
      'teslimat seçenekleri',
    ],
  },
  aliases: { sfSymbols: ['truck.box'], lucide: ['truck'] },
};

const FLOOR = 18;
const [BACK, FRONT] = [7.1, 17];
const WHEEL = 3.1;

export function draw(p) {
  const half = p.weight / 2;
  const cab = { ...p, radius: p.radius * 0.6 };
  const wheels = [BACK, FRONT].map((x) => circle(x, FLOOR, p.simple ? 2.9 : WHEEL - half));
  const parts = p.simple ? { solid: wheels } : { lines: wheels };
  // The line runs into the wheels. Cut off beside them it left splinters.
  const touch = WHEEL - 0.3 + (p.roundCaps ? half * 0.5 : 0);
  const frame = [
    line(
      [
        [round(BACK - touch), FLOOR],
        [2 + half, FLOOR],
        [2 + half, 4 + half],
        [13.3, 4 + half],
        [13.3, FLOOR],
      ],
      p,
    ),
    line(
      [
        [13.3, 8.2 + half],
        [round(18.5 - half * 0.4), 8.2 + half],
        [22 - half, 13],
        [22 - half, FLOOR],
        [round(FRONT + touch), FLOOR],
      ],
      cab,
    ),
    `M${round(BACK + touch)} ${FLOOR}H${round(FRONT - touch)}`,
  ];
  return {
    ...parts,
    lines: [...frame, ...(parts.lines || [])],
    selected: {
      ...parts,
      lines: parts.lines || null,
      body: [
        path(
          [
            [2, 4],
            [12.8, 4],
            [12.8, FLOOR + 1, 0],
            [2, FLOOR + 1, 0],
          ],
          p,
        ),
        path(
          [
            [14.2, 8],
            [18.8, 8],
            [22, 12.8],
            [22, FLOOR + 1, 0],
            [14.2, FLOOR + 1, 0],
          ],
          cab,
        ),
      ],
      gap: [BACK, FRONT].map((x) => circle(x, FLOOR, WHEEL + 0.9)),
    },
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  truck: {
    name: { en: 'Delivery, truck', tr: 'Kargo, kamyon' },
    words: { en: [], tr: ['kargo kamyonu'] },
    accent: 'lines 3 4',
    draw,
  },
  'hand-truck': {
    name: { en: 'Delivery, hand truck', tr: 'Kargo, el arabası' },
    words: { en: ['hand truck', 'dolly'], tr: ['yük arabası', 'koli arabası'] },
    maxWeight: 2.1,
    draw: (p) => {
      const half = p.weight / 2;
      const a = edge(p);
      return {
        body: [path(rect(9.2, 4.6, 11.4, 11.4), maxRadius(p, 2.2))],
        details: ['M14.9 4.6V9.2'],
        lines: [
          line(
            [
              [a, 2 + half],
              [5.6, 2 + half],
              [5.6, 16.8],
            ],
            maxRadius(p, 1.6),
          ),
          `M8.6 19.4H${24 - a}`,
          circle(5.6, 19.4, round(2.6 - half * 0.55)),
        ],
      };
    },
  },
  box: {
    name: { en: 'Delivery, box', tr: 'Kargo, kutu' },
    words: { en: [], tr: ['kargo kutusu', 'shipping box'] },
    draw: drawPackage,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'delivery', 'shipping', 'truck', 'lorry', 'courier', 'shipment', 'free shipping',
    'fast delivery', 'parcel on the way', 'delivery information', 'shipping cost', 'dispatch',
    'delivery truck', 'when will it arrive', 'out for delivery', 'still hasnt come',
    'bring it to my door', 'same day delivery', 'haulage vehicle', 'sent to my home',
    'ships tomorrow', 'how do you send it', 'freight', 'postage', 'big goods vehicle',
    'truck delivery', 'logistics', 'moving truck', 'haulage', 'on the way',
  ],
  tr: [
    'kargo', 'teslimat', 'kamyon', 'gönderi', 'sevkiyat', 'kargo bilgisi', 'ücretsiz kargo',
    'hızlı teslimat', 'kargo ücreti', 'ne zaman gelir', 'paketim nerede kaldı', 'kargoya verildi',
    'teslimat süresi', 'eve teslim', 'nakliye', 'kurye', 'siparişim yolda mı', 'hala gelmedi',
    'ürün ne gün elimde olur', 'ambar kamyonu', 'eve kadar getiriyorlar mı', 'adrese gönderim',
    'getirme ücreti', 'ürünü kapıma getiren araç', 'tır', 'nakliyat', 'dağıtıma çıktı',
    'aynı gün teslim', 'yarın kapında', 'gönderim koşulları', 'yük taşıyan taşıt',
    'bedava gönderim', 'sevk edildi', 'teslimat kamyonu', 'kargo kamyonu', 'gönderi yolda',
    'adrese teslim', 'evime gelsin', 'lojistik', 'taşımacılık', 'kamyonet', 'eve servis',
  ],
};

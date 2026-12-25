import { capInset, evenRadius, path, rect, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Flashlight', tr: 'El feneri' },
  topic: 'Home and electronics',
  sectors: ['home', 'travel', 'electronics'],
  words: {
    en: ['torch', 'light beam', 'headlamp', 'emergency light'],
    tr: ['fener', 'cep feneri', 'ışık', 'kamp feneri'],
  },
};

/** Held up to the right with three short beams. */
export function draw(p) {
  const turn = (data) => rotatePath(data, 45);
  const c = capInset(p);
  return {
    body: [
      turn(
        path(
          [
            [6.4, 8.2, 0.6],
            [17.6, 8.2, 0.6],
            [17.6, 11, 0.4],
            [15.3, 14, 0.4],
            [15.3, 23.9, 0.8],
            [8.7, 23.9, 0.8],
            [8.7, 14, 0.4],
            [6.4, 11, 0.4],
          ],
          evenRadius(p, 1.6),
        ),
      ),
    ],
    dots: p.simple ? null : [turn(path(rect(11, 15.6, 2, 4.4), evenRadius(p, 1)))],
    lines: [
      turn(
        `M12 ${round(6.4 - c)}L12 ${round(-1.4 + c)}M16 ${round(6.4 - c)}L16.4 ${round(3 + c * 0.7)}M8 ${round(6.4 - c)}L7.6 ${round(3 + c * 0.7)}`,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'flashlight', 'torch', 'flash light', 'light beam', 'turn on the light', 'power outage',
    'emergency light', 'camping light', 'see in the dark', 'pocket torch', 'hand lamp',
    'phone light', 'turn on flash', 'night walk', 'led torch', 'too dark to see', 'lights went out',
    'survival kit', 'security guard light', 'dark basement', 'beam in the dark',
    'battery powered light', 'look under the bed', 'searchlight', 'keychain light', 'night patrol',
    'hand held light', 'ghost hunting tool',
  ],
  tr: [
    'el feneri', 'fener', 'ışık tut', 'karanlıkta görmek', 'pilli ışık', 'feneri aç',
    'telefonun ışığı', 'elektrikler kesildi', 'acil durum ışığı', 'kamp feneri', 'ışık huzmesi',
    'flaşı aç', 'cep feneri', 'led fener', 'şarjlı fener', 'gece yürüyüşü',
    'sigorta attı göremiyorum', 'elde taşınan lamba', 'merdiven altı karanlık',
    'kampta çadır ışığı', 'bekçi feneri', 'deprem çantası', 'flaşlayt', 'pili bitmiş fener',
    'madenci lambası', 'kafa lambası', 'uzağı aydınlatan ışık', 'projektör gibi ışık',
    'bodruma inerken', 'av feneri', 'anahtarlık feneri', 'jeneratör yokken ışık',
  ],
};

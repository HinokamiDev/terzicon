import { smallCar } from '#draw';
import { draw as drawShield } from './shield.js';

export const about = {
  name: { en: 'Insurance', tr: 'Sigorta' },
  hint: { en: 'An insurance product or policy.', tr: 'Sigorta ürünü ya da poliçe.' },
  topic: 'Account and security',
  sectors: ['electronics', 'automotive', 'finance', 'health'],
  words: { en: ['car insurance'], tr: ['kasko', 'trafik sigortası', 'hasar'] },
};

export function draw(p) {
  return {
    body: drawShield(p).body,
    dots: [p.simple ? smallCar(p, 7.2, 6.9, 0.48, { windshield: 0 }) : smallCar(p, 6.8, 6.8, 0.52)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'insurance', 'car insurance', 'policy', 'coverage', 'insurance policy', 'insure', 'claim',
    'liability insurance', 'comprehensive cover', 'insurance quote', 'accident cover', 'umbrella',
    'who pays if i crash', 'open it when it rains', 'insurer', 'health cover', 'home cover',
    'file a claim', 'renew my policy', 'third party cover', 'keeps you dry', 'brolly',
    'get insured',
  ],
  tr: [
    'sigorta', 'kasko', 'trafik sigortası', 'poliçe', 'hasar sigortası', 'sigorta teklifi',
    'şemsiye', 'araç sigortası', 'sigorta yaptır', 'teminat', 'hasar ödemesi',
    'kazaya karşı koruma', 'sigortam', 'poliçemi görmek istiyorum', 'kaza yaptım masrafı kim öder',
    'premium', 'arabamı güvenceye al', 'zararımı karşılayın', 'yağmurda açılan',
    'yağmurdan koruyan', 'prim', 'sigortacı', 'konut sigortası', 'sağlık sigortası', 'dask',
    'hasar dosyası', 'hasar bildirimi', 'poliçe yenile', 'poliçe süresi doldu',
    'başıma iş gelirse öde', 'hemen teklif al sigorta',
  ],
};

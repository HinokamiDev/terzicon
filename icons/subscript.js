import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Subscript', tr: 'Alt simge' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['lowered text', 'index number', 'x sub two'],
    tr: ['alt indis', 'indis', 'alta yazılan küçük rakam'],
  },
};

export function draw(p) {
  const c = capInset(p) * 0.7;
  return {
    lines: [
      `M${round(2.2 + c)} ${round(2.2 + c)}L${round(13 - c)} ${round(15.4 - c)}M${round(13 - c)} ${round(2.2 + c)}L${round(2.2 + c)} ${round(15.4 - c)}`,
      'M16.2 14.6A2.4 2.4 0 0 1 20.9 15.2C20.9 17.4 16.2 18.3 16.2 20.7H21.2',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'subscript', 'small number below', 'little two at the bottom', 'h2o', 'chemical formula',
    'chemistry notation', 'lower the text', 'lowered letter', 'tiny number under', 'index',
    'variable index', 'write co2', 'text below the line', 'math notation', 'molecule formula',
    'small text at the bottom', 'how to write water formula', 'log base', 'tiny two after h',
    'drop the number down', 'word formatting small low', 'molecules', 'below baseline', 'a sub n',
    'chemistry homework', 'number at the foot', 'small lower digit', 'formula editor',
  ],
  tr: [
    'alt simge', 'kimya formülü', 'h2o yaz', 'karbondioksit formülü', 'alttaki küçük iki',
    'küçük rakam aşağıda', 'harfi aşağı al', 'aşağıya küçük yazı', 'alt karakter',
    'değişken indisi', 'bileşik formülü', 'molekül formülü', 'formülde alt sayı', 'dizi indisi',
    'iks alt iki', 'satırın altına küçük yazı', 'suyun formülünü yazamıyorum', 'aşağı düşen rakam',
    'wordde küçük alt yazı', 'dipteki minik sayı', 'co2 yazmak', 'x ile küçük 2', 'element sayısı',
    'matematikte a bir', 'log tabanı', 'formül yazma aracı', 'ödevde formül', 'satır altına inen',
    'harfin ayağındaki rakam', 'oksijen iki', 'kimya ödevi',
  ],
};

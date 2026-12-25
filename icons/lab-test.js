import { capInset, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Lab test', tr: 'Tahlil' },
  topic: 'Health',
  sectors: ['health', 'education'],
  words: {
    en: ['test tube', 'blood test', 'lab results'],
    tr: ['kan tahlili', 'deney tüpü', 'laboratuvar sonucu', 'test sonucu'],
  },
  aliases: { sfSymbols: ['testtube.2'] },
};

export function draw(p) {
  return {
    body: [rotatePath('M8 5.8L16 5.8L16 17.8A4 4 0 0 1 8 17.8z', 32)],
    lines: [rotatePath(`M${round(6.4 + capInset(p))} 5L${round(17.6 - capInset(p))} 5`, 32)],
    details: [rotatePath('M4 12.4L20 12.4', 10)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'test tube', 'vial', 'laboratory', 'experiment', 'chemistry', 'science', 'sample', 'lab test',
    'research', 'beta feature', 'phial', 'are my results ready', 'blood work', 'urine test', 'pcr',
    'cholesterol check', 'thin glass tube', 'doctor ordered tests', 'fasting blood sugar',
    'clinically tested', 'phlebotomy', 'specimen', 'lab report',
  ],
  tr: [
    'deney tüpü', 'tüp', 'laboratuvar', 'deney', 'kimya', 'bilim', 'test', 'tahlil', 'numune',
    'kan tahlili', 'araştırma', 'analiz', 'formül', 'içindekiler testi', 'deneysel özellik', 'lab',
    'sonuçlarım çıktı mı', 'kan verdim', 'idrar tahlili', 'hemogram', 'kolesterol ölçümü',
    'e nabız sonucu', 'doktor test istedi', 'camdan ince tüp', 'kan alma', 'laboratuvar tüpü',
    'değerlerim yüksek çıkmış', 'aç karnına test', 'ürün analizi', 'klinik deney',
    'gebelik testi kan',
  ],
};

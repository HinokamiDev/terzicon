import { circle, round } from '#draw';

export const about = {
  name: { en: 'Checkup', tr: 'Muayene' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['check-up', 'stethoscope', 'examination', 'check up', 'physician', 'health'],
    tr: ['stetoskop', 'hekim', 'doktor randevusu', 'sağlık'],
  },
  aliases: { sfSymbols: ['stethoscope'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const [left, right, top] = [round(3 + half), round(13 - half), round(2 + half)];
  const bend = round(5 - half);
  const hook = Math.max(1.4, half + 0.1); // shorter than half the line it would cut into itself
  return {
    lines: [
      `M${left} 7.6A${bend} ${bend} 0 0 0 ${right} 7.6V${top}H${round(right - hook)}`,
      'M8 12.4V15.6A5.2 5.2 0 0 0 18.4 15.6V13',
      circle(18.4, 10.4, round(3 - half)),
      `M${left} 7.6V${top}H${round(left + hook)}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'not feeling well', 'find a doctor', 'our doctors', 'book a doctor', 'ask a doctor', 'gp',
    'family doctor', 'online consultation', 'tube around the neck', 'listen to chest', 'specialist',
    'i have a fever', 'stethoscope', 'doctor', 'physician', 'medical', 'checkup', 'examination',
    'health', 'clinic', 'hospital', 'nurse', 'heartbeat check', 'healthcare', 'see a doctor',
  ],
  tr: [
    'kendimi iyi hissetmiyorum', 'hangi doktora gideyim', 'randevu almak istiyorum', 'doktor bul',
    'doktorlarımız', 'doktora sor', 'boyna takılan hortumlu alet', 'göğüs dinleme', 'tabip',
    'aile hekimi', 'uzman hekim', 'check up yaptırmak istiyorum', 'online doktor', 'ateşim var',
    'şikayetim var', 'stetoskop', 'doktor', 'doktor aleti', 'dinleme aleti', 'muayene', 'sağlık',
    'hastane', 'klinik', 'kalp dinleme', 'tıp', 'hekim', 'hemşire', 'kontrole gideceğim',
    'doktora görün', 'sağlık taraması',
  ],
};

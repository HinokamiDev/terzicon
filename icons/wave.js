import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Wave', tr: 'Dalga' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['ocean', 'surf', 'sea', 'tide'],
    tr: ['deniz dalgası', 'sörf', 'okyanus', 'dalgalı deniz'],
  },
};

export function draw(p) {
  const a = round(2 + capInset(p));
  const b = round(22 - capInset(p));
  return {
    lines: [
      `M${a} 16C3.4 8.4 8 3.4 13.8 3.4C18 3.4 20.8 6 20.8 9C20.8 11.4 19 12.8 17.2 12.8C15.6 12.8 14.4 11.8 14.4 10.4`,
      `M${a} 20.4C5 20.4 5.4 18.6 8 18.6S11.4 20.4 14 20.4S17.4 18.6 ${b} 18.6`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wave', 'waves', 'sea wave', 'ocean', 'surf', 'tide', 'swell', 'sea', 'surfing', 'ocean wave',
    'water sports', 'rough sea', 'tsunami', 'big wave', 'surf spot', 'high tide',
    'can i swim today', 'sea conditions', 'breaking wave', 'seasick', 'undertow', 'strong current',
    'is the sea calm', 'boat trip cancelled', 'choppy water', 'breakers', 'crashing on the shore',
    'wavy line of water', 'beach flag warning', 'ride the wave', 'coastal warning',
  ],
  tr: [
    'dalga', 'deniz dalgası', 'dalgalar', 'okyanus', 'sörf', 'dalgalı deniz', 'tsunami',
    'dalgalanma', 'kabaran su', 'su sporları', 'köpüklü dalga', 'dalga boyu yüksek',
    'deniz bugün nasıl', 'dev dalga', 'kıyıya vuran dalga', 'sörf yapmak', 'gelgit',
    'deniz tutması', 'denize girilir mi', 'vapur çok sallandı', 'boğuluyordum akıntı',
    'tekne turu iptal dalgadan', 'poyraz çıktı deniz', 'hırçın deniz', 'sahile çarpan su',
    'med cezir', 'köpük köpük deniz', 'dalgakıran', 'fırtınalı deniz', 'dalga boyu', 'rip akıntısı',
    'plaj durumu', 'ses dalgası gibi kıvrım', 'yelken okulu',
  ],
};

import { circle, HEART, movePath } from '#draw';

export const about = {
  name: { en: 'Maternity', tr: 'Hamile' },
  label: { en: 'Maternity', tr: 'Anne ve hamile' },
  topic: 'Baby and kids',
  sectors: ['baby', 'health'],
  words: {
    en: ['pregnant', 'pregnancy', 'mother'],
    tr: ['anne ve hamile', 'hamilelik', 'anne', 'gebelik'],
  },
};

export function draw() {
  return {
    body: [
      circle(8.4, 4.9, 2.9),
      'M8 9.2C10.4 9.2 11.8 10 12.2 11C17 10.6 20.6 13 20.6 16.2S17.4 20.8 13.6 20.8V22H5.6L4.4 13.2C4 10.8 5.6 9.2 8 9.2z',
    ],
    dots: [movePath(HEART, 11.5, 13.3, 0.24)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pregnant', 'pregnancy', 'maternity', 'expecting', 'mother to be', 'maternity wear',
    'baby on the way', 'expectant mother', 'prenatal', 'pregnant woman', 'baby bump', 'antenatal',
    'having a baby', 'due date', 'eating for two', 'test was positive', 'how many weeks',
    'with child', 'trousers dont fit anymore', 'growing belly', 'mum to be', 'trimester',
    'second child coming', 'preparing for birth',
  ],
  tr: [
    'hamile', 'hamilelik', 'gebelik', 'anne adayı', 'anne ve hamile', 'hamile giyim',
    'karnı büyük kadın', 'bebek bekliyorum', 'anne olacağım', 'gebe', 'hamile kıyafeti',
    'doğum öncesi', 'annelik', 'bebek yolda', 'iki canlı', 'müjdeli haber', 'test pozitif çıktı',
    'kaç haftalık', 'karnım büyüdü', 'pantolonum olmuyor', 'yüklü', 'bebeğimiz olacak', 'lohusa',
    'doğuma az kaldı', 'göbekli kadın', 'göbeğim için rahat giysi', 'dokuz ay',
    'ikinci çocuğa hazırlık', 'doğum hazırlığı', 'anne adayları için',
  ],
};

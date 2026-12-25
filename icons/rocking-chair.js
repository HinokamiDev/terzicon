import { capInset, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Rocking chair', tr: 'Sallanan sandalye' },
  topic: 'Furniture and tableware',
  sectors: ['home', 'baby'],
  words: {
    en: ['rocker', 'nursing chair', 'porch chair', 'glider'],
    tr: ['sallanan koltuk', 'emzirme koltuğu', 'dinlenme koltuğu', 'salıncaklı sandalye'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    lines: [
      line(
        [
          [4.4, round(2 + c)],
          [7, 13],
          [16.6, 13],
          [16.6, 8],
          [5.9, 8],
        ],
        evenRadius(p, 1.2),
      ),
      'M8.6 13L7.2 20M15.4 13L16.8 20',
      `M${round(2 + c)} 17.2C7 22.2 17 22.2 ${round(22 - c)} 17.2`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'glider chair', 'relax at home', 'nursery chair', 'retirement', 'cozy', 'unwind',
    'swaying chair', 'chair with curved legs', 'grandma chair', 'rock the baby', 'veranda',
    'knitting corner', 'reading corner', 'wooden rocker', 'sit back and relax', 'pension',
    'goes back and forth', 'put baby to sleep', 'by the fireplace', 'grandpa on the porch',
    'feeding the baby', 'seat that sways', 'antique chair', 'country house furniture',
    'old age comfort', 'curved runners', 'rest my back', 'lullaby chair',
  ],
  tr: [
    'keyif koltuğu', 'dinlenmek', 'rahatlamak', 'emeklilik', 'huzur', 'veranda koltuğu',
    'bebek odası', 'ahşap sallanan', 'oturup sallanmak', 'yaşlı koltuğu', 'babaanne koltuğu',
    'ayağı kavisli sandalye', 'bebeği sallamak', 'okuma köşesi', 'emekli hayatı',
    'kitap okuma koltuğu', 'balkon keyfi', 'örgü örmek', 'ileri geri giden koltuk',
    'ninemin koltuğu', 'belim ağrıyor dinlenecek yer', 'emzirirken oturmak', 'hamak keyfi gibi',
    'soba başı', 'şömine karşısı', 'bebek uyutma', 'beşik sandalye', 'baba koltuğu',
    'bahçe sallanır sandalye', 'hasır koltuk', 'torun beklemek', 'dinlenme alanı',
    'antika sandalye', 'yayla evi balkonu',
  ],
};

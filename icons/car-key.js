import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Car key', tr: 'Araç anahtarı' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['car remote', 'key fob', 'remote key', 'handover'],
    tr: ['kumandalı anahtar', 'uzaktan kilit', 'araç teslim', 'anahtar teslim', 'yedek anahtar'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(5.4, 2, 13.2, 11.6), evenRadius(p, 4))],
    dots: [circle(12, 5.9, 1.3)],
    details: [`M${round(9 + capInset(p) * 0.5)} 10H${round(15 - capInset(p) * 0.5)}`],
    solid: [
      path(
        [
          [10.2, 13, 0],
          [13.4, 13, 0],
          [13.4, 15.4, 0],
          [16.2, 15.4],
          [16.2, 17.4],
          [13.4, 17.4, 0],
          [13.4, 18.8, 0],
          [15.4, 18.8],
          [15.4, 20.8],
          [13.4, 20.8, 0],
          [11.8, 22.4],
          [10.2, 20.8, 0.4],
        ],
        evenRadius(p, 0.5),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'car keys', 'vehicle key', 'ignition key', 'smart key', 'keyless entry', 'fob', 'lock the car',
    'unlock the car', 'lost my car key', 'key cutting', 'spare key copy', 'fob battery',
    'remote not working', 'flip key', 'transponder key', 'key with buttons',
    'collect your car keys', 'new car owner', 'car rental handover',
  ],
  tr: [
    'araba anahtarı', 'oto anahtarı', 'kontak anahtarı', 'uzaktan kumanda araba', 'düğmeli anahtar',
    'akıllı anahtar', 'anahtarsız giriş', 'kapıları aç kilitle', 'arabayı kilitle',
    'anahtarımı kaybettim', 'anahtar kopyalama', 'anahtar yaptırma', 'kumanda pili',
    'kumanda çalışmıyor', 'immobilizer', 'çipli anahtar', 'sustalı anahtar', 'katlanır anahtar',
    'arabanın anahtarını al', 'teslimat günü', 'araç kiralama teslimi', 'yeni araba sahibi',
    'anahtarlık gibi kumanda', 'bagajı uzaktan aç', 'kontak',
  ],
};

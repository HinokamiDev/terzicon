import { circle, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Soap', tr: 'Sabun' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'home', 'health'],
  words: {
    en: ['wash hands', 'bubbles', 'soap bar', 'hygiene'],
    tr: ['el yıka', 'köpük', 'kalıp sabun', 'hijyen'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 11.6, 20, 10.4, { radius: 4 }), p), circle(8.6, 6, 3)],
    lines: [circle(16, 5.2, round(3.2 - p.weight / 2))].slice(0, 1),
    solid: [circle(20.4, 9.4, 1.2)],
    details: ['M7.4 16.8H16.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'soap', 'soap bar', 'bar of soap', 'lather', 'suds', 'wash hands', 'hand washing', 'hygiene',
    'soap dish', 'cleanse', 'bubbles', 'bath soap', 'my hands are dirty', 'kill germs',
    'slippery thing by the sink', 'handmade soap', 'olive oil soap', 'body bar', 'soapy water',
    'scrub your hands', 'lather up', 'toiletries', 'castile',
  ],
  tr: [
    'sabun', 'sabunluk', 'kalıp sabun', 'köpük', 'el yıkama', 'ellerini yıka', 'banyo sabunu',
    'temizlik', 'hijyen', 'köpürtmek', 'yıkanmak', 'el sabunu', 'doğal sabun', 'kirlerden arın',
    'ellerim kirlendi', 'mikroplardan korunmak', 'lavabonun kenarında duran', 'elden kayan şey',
    'üstünden baloncuk çıkan kalıp', 'zeytinyağlı sabun', 'defne sabunu', 'arap sabunu',
    'hamam sabunu', 'el yapımı sabun', 'sabun köpüğü', 'misafir sabunu', 'yemekten önce el yıkama',
    'otel banyo malzemeleri',
  ],
};

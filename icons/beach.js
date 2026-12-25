import { circle, ground, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Beach', tr: 'Plaj' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['seaside', 'beach umbrella', 'sun lounger', 'summer holiday'],
    tr: ['sahil', 'güneş şemsiyesi', 'deniz tatili', 'kumsal'],
  },
};

export function draw(p) {
  return {
    body: [rotatePath('M2.6 11.6A9.4 9.4 0 0 1 21.4 11.6z', -22)],
    lines: [rotatePath(`M12 11.6L12 ${round(21.6)}`, -22), ground(p)],
    solid: [circle(20, 3.9, 1.9)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shore', 'sandy beach', 'by the sea', 'private beach', 'beachfront', 'sunbathing',
    'parasol on sand', 'coast', 'deck chair', 'beach club', 'distance to beach', 'sun and sand',
    'seaside resort', 'rent an umbrella', 'vacation by ocean', 'cove', 'blue flag beach',
    'lie on the sand', 'beach access', 'striped umbrella', 'i need a holiday',
  ],
  tr: [
    'deniz kenarı', 'denize gitmek', 'şezlong ve şemsiye', 'kumda uzanmak', 'halk plajı',
    'özel plaj', 'otelin plajı var mı', 'mavi bayraklı sahil', 'plaja uzaklık', 'yaz tatili',
    'güneşlenmek', 'deniz güneş kum', 'koy', 'tatil beldesi', 'plaj girişi', 'şemsiye kiralama',
    'yazlık', 'çizgili şemsiye', 'denize sıfır', 'sahile yakın otel', 'plaj kulübü',
    'tatile çıkmak istiyorum', 'kumlu sahil', 'deniz keyfi', 'plaj olanakları',
    'açık şemsiye kumda',
  ],
};

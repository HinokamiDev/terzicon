import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Antenna', tr: 'Anten' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['aerial', 'transmitter', 'radio tower', 'cell tower'],
    tr: ['verici', 'baz istasyonu', 'radyo kulesi', 'sinyal kulesi'],
  },
};

// Crossed braces, or a filled top when small: a single crossbar would make it a letter A.
export function draw(p) {
  const foot = round(22 - capInset(p));
  const tower = `M12 7.4L6 ${foot}M12 7.4L18 ${foot}`;
  return {
    solid: [circle(12, 7.2, p.simple ? 1.9 : 2.1), ...(p.simple ? ['M12 7.4L15.8 16.8H8.2z'] : [])],
    lines: [
      tower + (p.simple ? '' : 'M9.8 14L16.8 19M14.2 14L7.2 19'),
      'M8 11A5.6 5.6 0 0 1 8 3.4M16 11A5.6 5.6 0 0 0 16 3.4',
      'M4.3 13A9.6 9.6 0 0 1 4.3 2.6M19.7 13A9.6 9.6 0 0 0 19.7 2.6',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'antenna', 'aerial', 'transmitter', 'radio', 'tower', 'cell tower', 'broadcast tower',
    'mast on the roof', 'no signal here', 'signal tower', 'rabbit ears', 'telecom',
    'tall metal tower', 'radio mast', 'tv antenna', 'phone mast', 'base station',
    'where is the tower', 'tv picture is snowy', 'metal rod on the roof', 'stick that sends waves',
    'adjust the rabbit ears', 'coverage area', '5g mast', 'transceiver', 'wireless signal waves',
    'fm broadcast', 'on air tower', 'ham radio',
  ],
  tr: [
    'anten', 'verici', 'yayın', 'baz istasyonu', 'radyo', 'televizyon anteni', 'kanal arama',
    'telekom', 'sinyal kulesi', 'telefon çekmiyor', 'çatıdaki anten', 'radyo vericisi',
    'yayın kulesi', 'telsiz kulesi', 'demir kule', 'baz istasyonu nerede',
    'televizyon karlı gösteriyor', 'şebeke yok burada', 'damdaki tel', 'çatıda televizyon çektiren',
    'dalga yayan direk', 'çubuktan yayılan dalgalar', 'anten ayarlamak', 'frekans', 'alıcı verici',
    'telsiz anteni', 'fm yayını', 'gsm direği', '5g kulesi', 'antenci',
  ],
};

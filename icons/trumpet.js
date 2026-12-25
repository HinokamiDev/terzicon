import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Trumpet', tr: 'Trompet' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['horn', 'bugle', 'brass instrument'],
    tr: ['borazan', 'üflemeli çalgı', 'bakır üflemeli'],
  },
};

/** Three valves through a long loop of tube set it apart from the megaphone. */
export function draw(p) {
  const c = capInset(p);
  const valves = (from, to) => [8, 11.6, 15.2].map((x) => `M${x} ${from}V${to}`);
  return {
    lines: [
      'M3 11.6H16',
      `M${round(2 + p.weight / 2)} 9.2V14`,
      'M8 11.6H7.6A3.2 3.2 0 0 0 7.6 18H15.4A3.2 3.2 0 0 0 18.6 14.6',
      ...valves(p.simple ? 11.6 : 18, round(5.6 + c)),
    ],
    solid: ['M15 10.6C18.4 10.4 19.8 8.4 20.2 4.8H22V18.4H20.2C19.8 14.8 18.4 12.8 15 12.6z'],
    selected: {
      lines: ['M3 11.6H16', `M${round(2 + p.weight / 2)} 9.2V14`, ...valves(11, round(5.6 + c))],
      body: ['M7.6 10.6H16.4L19.6 14.6A4.2 4.2 0 0 1 15.4 19H7.6A4.2 4.2 0 0 1 7.6 10.6z'],
      details: p.simple ? null : valves(14.2, 16.4),
    },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'trumpet', 'horn', 'brass instrument', 'bugle', 'jazz', 'fanfare', 'marching band', 'orchestra',
    'instrument', 'brass band', 'trumpet player', 'trumpet lessons', 'cornet', 'jazz club',
    'play the trumpet', 'wind instrument', 'big band', 'three valves', 'brass section', 'toot toot',
    'golden horn you blow', 'thing jazz players blow', 'louis armstrong instrument', 'reveille',
    'wake up call bugle', 'mouthpiece', 'taps', 'ta da sound', 'royal announcement',
    'hire a brass band', 'school band instrument',
  ],
  tr: [
    'trompet', 'borazan', 'üflemeli çalgı', 'bakır üflemeli', 'müzik aleti', 'enstrüman', 'bando',
    'caz', 'fanfar', 'orkestra', 'müzik kursu', 'çalgı', 'trompet çalmak', 'trompet dersi',
    'caz konseri', 'caz kulübü', 'askeri bando', 'nefesli çalgı', 'kornet', 'trompetçi',
    'düt düt öten boru', 'üç tuşlu nefesli', 'üflenen altın renkli boru', 'boru sesi', 'ti borusu',
    'mehter borusu', 'louis armstrong çalgısı', 'kalk borusu', 'törende çalınan boru', 'bandocu',
    'nefesli sazlar', 'pirinç üflemeli', 'trompet ağızlığı',
  ],
};

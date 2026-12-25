import { PLANE, evenRadius, ground, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Arrivals', tr: 'Varış' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['landing', 'arrival', 'inbound flight'],
    tr: ['uçak inişi', 'iniş', 'gelen uçuşlar'],
  },
  aliases: { sfSymbols: ['airplane.arrival'] },
};

export function draw(p) {
  return {
    solid: [rotatePath(path(PLANE, evenRadius(p, 1)), 32)],
    lines: [ground(p)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'arriving flights', 'plane coming down', 'arrivals board', 'arrival time', 'when do we land',
    'flying to', 'has it landed', 'meet and greet', 'airport pickup', 'incoming flights',
    'arrivals hall', 'destination airport', 'touchdown', 'descending plane', 'collect a passenger',
    'inbound', 'return flight', 'due in', 'plane approaching runway', 'welcome at airport',
  ],
  tr: [
    'inen uçaklar', 'uçuş varış saatleri', 'gelen yolcu', 'yolcu karşılama', 'burnu aşağı uçak',
    'uçak kaçta iniyor', 'karşılamaya geldim', 'varış tabelası', 'dönüş uçuşu', 'gelen yolcu katı',
    'uçak iniyor', 'varış noktası', 'nereye uçuyorum', 'indi mi uçak', 'havaalanından alma',
    'gelen seferler', 'varış saati', 'yere inen uçak', 'ne zaman varırız', 'iniş saati',
    'misafir karşılama', 'havalimanı çıkış kapısı', 'geliş tarihi', 'varış yeri', 'pist inişi',
    'uçaktan indim',
  ],
};

import { PLANE, evenRadius, ground, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Departures', tr: 'Kalkış' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['take off', 'departure', 'outbound flight'],
    tr: ['uçak kalkışı', 'gidiş', 'giden uçuşlar'],
  },
  aliases: { sfSymbols: ['airplane.departure'] },
};

export function draw(p) {
  return {
    solid: [rotatePath(path(PLANE, evenRadius(p, 1)), -8)],
    lines: [ground(p)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'departing flights', 'taking off', 'plane going up', 'departure board', 'departure time',
    'when do we fly', 'flying from', 'departure gate', 'outgoing flights', 'leaving today',
    'depart', 'airport drop off', 'see someone off', 'one way out', 'plane lifting off',
    'departures hall', 'outbound', 'origin airport', 'when does it leave', 'climbing plane',
  ],
  tr: [
    'kalkan uçaklar', 'uçuş kalkış saatleri', 'giden yolcu', 'dış hatlar gidiş', 'havalanan uçak',
    'burnu yukarı uçak', 'uçağım kaçta kalkıyor', 'kalkış tabelası', 'gidiş bileti',
    'yolcu uğurlama', 'kalkış kapısı', 'havalimanı gidiş katı', 'uçak havalanıyor', 'gidiş tarihi',
    'nereden uçuyorum', 'kalkış yeri', 'tek yön gidiş', 'yola çıkış saati', 'uçuşa gidiyorum',
    'havaalanına bırakma', 'giden seferler', 'kalkış noktası', 'yükselen uçak', 'ne zaman uçuyoruz',
    'kalkış bilgisi', 'nereden hareket',
  ],
};

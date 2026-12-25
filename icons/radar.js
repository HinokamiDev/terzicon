import { circle, round } from '#draw';

export const about = {
  name: { en: 'Radar', tr: 'Radar' },
  topic: 'School and science',
  sectors: ['education', 'automotive'],
  words: {
    en: ['detection', 'sonar', 'radar screen', 'sweep'],
    tr: ['tarama', 'algılama', 'sonar', 'radar ekranı'],
  },
};

const at = (r, degrees) =>
  `${round(12 + r * Math.cos((degrees * Math.PI) / 180))} ${round(12 + r * Math.sin((degrees * Math.PI) / 180))}`;

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    dots: [circle(12, 12, 1.8)],
    details: [`M12 12L${at(9, -45)}`, `M${at(5, 0)}A5 5 0 1 1 ${at(5, -90)}`],
    cutouts: [`M12 12L${at(12, -45)}`, `M${at(5, 0)}A5 5 0 1 1 ${at(5, -90)}`],
  };
}

export const options = { maxWeight: 2.1, inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'radar', 'scanning', 'scan area', 'detect', 'detection', 'locate nearby', 'signal sweep',
    'radar screen', 'nearby devices', 'sonar', 'who is around', 'air traffic control',
    'on my radar', 'searching for devices', 'speed trap', 'rotating beam', 'looking around',
    'got a speeding ticket', 'green screen with sweeping line', 'weather radar',
    'blip', 'ping', 'something is approaching', 'military tracking', 'find devices around me',
    'storm tracking', 'plane spotting', 'keep on our radar',
  ],
  tr: [
    'radar', 'radar ekranı', 'sonar', 'tarama', 'sinyal tarama', 'yakındakileri bul', 'algılama',
    'takip sistemi', 'çevreyi tara', 'dönen ışın', 'tespit', 'arıyor taranıyor', 'hız radarı',
    'yakın çevre', 'yakındaki cihazlar', 'radara yakalandım', 'uçak takibi', 'etrafta kim var',
    'gemi radarı', 'hız cezası yedim', 'önümde radar var mı', 'yeşil ekranda dönen çizgi',
    'gemi nerede', 'hava savunma', 'kule kontrol', 'yağmur radarı',
    'meteoroloji haritası', 'tarama yapılıyor bekleyin', 'yaklaşan cisim', 'takip edilenler',
    'trend radarı', 'kablosuz ağları tara', 'bip bip yapan ekran', 'konum tarayıcı',
  ],
};

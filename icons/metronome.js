import { capInset, circle, evenRadius, path, ray, round } from '#draw';

export const about = {
  name: { en: 'Metronome', tr: 'Metronom' },
  topic: 'Sound and video',
  sectors: ['books', 'education'],
  words: {
    en: ['tempo', 'beat', 'rhythm keeper'],
    tr: ['tempo', 'ritim tutucu', 'vuruş'],
  },
};

const ANGLE = -52;
const at = (reach) => [
  round(10 + reach * Math.cos((ANGLE * Math.PI) / 180)),
  round(17 + reach * Math.sin((ANGLE * Math.PI) / 180)),
];

/** The pendulum swings out of the case; nothing on a bottle or a weight does. */
export function draw(p) {
  const weight = at(12);
  return {
    body: [
      path(
        [
          [7.4, 2],
          [13.6, 2],
          [18.6, 22],
          [2.4, 22],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    details: ['M3 17H18'],
    cutouts: ['M1 17H20'],
    gap: [ray(10, 17, ANGLE, 2.2, 20, p.weight + 3)],
    lines: [`M10 17L${at(18.4 - capInset(p)).join(' ')}`],
    solid: [circle(...weight, 2.2)],
    selected: { lines: [`M${at(2).join(' ')}L${at(18.4 - capInset(p)).join(' ')}`] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'metronome', 'tempo', 'rhythm', 'beat', 'keep the beat', 'pace', 'music practice',
    'beats per minute', 'bpm', 'keep time', 'ticking', 'piano practice', 'pendulum', 'swinging arm',
    'music lesson', 'set the tempo', 'guitar practice', 'slow it down', 'practice slowly',
    'i keep speeding up', 'cannot stay on beat', 'ticking triangle on the piano',
    'swings side to side', 'wooden thing that ticks', 'click track', 'allegro', 'andante',
    'music school', 'piano teacher', 'count in', 'tap tempo',
  ],
  tr: [
    'metronom', 'tempo', 'ritim', 'ritim tutucu', 'vuruş sayacı', 'bpm', 'tempo ayarı',
    'müzik çalışmak', 'sallanan ibre', 'sarkaç', 'piyano çalışması', 'enstrüman pratiği',
    'tık tık sesi', 'nota dersi', 'müzik dersi', 'ritim kaçırmak', 'dakikadaki vuruş',
    'yavaş çalış', 'tempo tutmak', 'ritmi tutturamıyorum', 'hızlanıp duruyorum çalarken',
    'tık tık sallanan şey', 'piyanonun üstündeki üçgen alet', 'üçgen kutuda sallanan çubuk',
    'bir sağa bir sola', 'metrenom', 'ritmim bozuk', 'usul vurmak', 'usul tutmak', 'piyano kursu',
    'solfej', 'parçanın hızı', 'tempoyu yavaşlat', 'tıklama sesi ver',
  ],
};

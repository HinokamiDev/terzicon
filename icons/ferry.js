import { capInset, evenRadius, path, round, smallCar } from '#draw';

export const about = {
  name: { en: 'Ferry', tr: 'Feribot' },
  topic: 'Travel',
  sectors: ['travel', 'logistics'],
  words: {
    en: ['car ferry', 'ferryboat', 'sea crossing'],
    tr: ['arabalı vapur', 'araba vapuru', 'vapur'],
  },
};

export function draw(p) {
  const a = round(2 + capInset(p));
  const b = round(22 - capInset(p));
  return {
    body: [
      path(
        [
          [2, 12.6],
          [22, 12.6],
          [19.2, 18.8],
          [4.8, 18.8],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    solid: [smallCar(p, 7, 2, 0.5, { even: true })],
    lines: [`M${a} 21.4H${b}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'car on a boat', 'take the car across', 'ferry ticket', 'ferry schedule',
    'crossing to the island', 'passenger ferry', 'ferry terminal', 'ferry port',
    'boat that carries cars', 'commuter boat', 'roll on roll off', 'drive onto the boat',
    'next ferry', 'cross the strait', 'water transport', 'harbor crossing', 'staten island ferry',
    'missed the last boat', 'greek island hopping', 'car deck', 'foot passenger', 'dover to calais',
    'boat instead of bridge', 'ferry crossing times', 'commute by water', 'vehicle boat', 'quay',
    'board with my car',
  ],
  tr: [
    'feribotla geçiş', 'arabayla karşıya geçmek', 'feribot saatleri', 'feribot bileti',
    'arabalı feribot', 'adaya arabayla nasıl gidilir', 'feribot iskelesi', 'vapur iskelesi',
    'vapur saatleri', 'şehir hatları', 'arabayı gemiye bindirmek', 'araba taşıyan gemi',
    'ada feribotu', 'karşı yakaya geçmek', 'deniz otobüsü', 'feribot sırası', 'boğazı geçmek',
    'vapur kaçta', 'feri', 'eskihisar topçular', 'çanakkale geçişi', 'kadıköy beşiktaş vapuru',
    'vapurda çay simit', 'bozcaada geçişi', 'araba güvertesi', 'arabayla binilen gemi',
    'motorla karşıya', 'iskeleden kalkan', 'son vapuru kaçırdım', 'köprü yerine denizden',
    'büyükada vapuru', 'yunan adalarına geçiş', 'martılara simit atmak',
  ],
};

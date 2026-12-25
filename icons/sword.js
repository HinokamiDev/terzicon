import { capInset, noRadius, path, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Sword', tr: 'Kılıç' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['blade', 'knight', 'battle', 'duel'],
    tr: ['şövalye', 'savaş', 'düello', 'savaşçı'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    body: [
      rotatePath(
        path(
          [
            [12, -2],
            [15.5, 2.8],
            [15.5, 16],
            [8.5, 16],
            [8.5, 2.8],
          ],
          noRadius(p),
        ),
        45,
      ),
    ],
    lines: [
      rotatePath(`M${round(4.6 + c)} 16L${round(19.4 - c)} 16`, 45),
      rotatePath('M12 16L12 23', 45),
    ],
    solid: [rotatePath('M9.8 23.4A2.2 2.2 0 0 1 14.2 23.4A2.2 2.2 0 0 1 9.8 23.4z', 45)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'warrior', 'knight weapon', 'fight', 'attack', 'rpg', 'weapon', 'combat', 'challenge',
    'fantasy game', 'medieval', 'samurai', 'fencing sport', 'sword fight', 'hero', 'dungeon', 'pvp',
    'melee', 'player versus player', 'excalibur', 'katana', 'saber', 'dagger',
    'long blade with a handle', 'dragon slayer', 'pick your weapon', 'cutlass', 'gladiator',
    'quest', 'swashbuckler', 'scabbard', 'boss battle',
  ],
  tr: [
    'dövüş', 'silah', 'rol yapma oyunu', 'saldır', 'oyunda savaş', 'meydan oku', 'savunma silahı',
    'fantastik oyun', 'keskin kılıç', 'mücadele', 'orta çağ', 'eskrim', 'samuray', 'kahraman',
    'kılıç kuşanmak', 'kınından çıkar', 'tarihi dizi', 'oyuncuya karşı oyuncu', 'kabzalı silah',
    'fetih', 'yatağan', 'pala', 'meç', 'kından çekilen', 'hançer', 'zülfikar', 'kılıç kalkan ekibi',
    'osmanlı savaşı', 'şövalye oyunu', 'ejderha avı', 'oyunda silah seç', 'düşmanla çarpışma',
    'yeniçeri', 'saplı uzun bıçak', 'seviye atla savaşçı',
  ],
};

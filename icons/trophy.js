import { evenRadius, ground, path, round } from '#draw';

export const about = {
  name: { en: 'Trophy', tr: 'Kupa' },
  topic: 'Games and culture',
  sectors: ['core'],
  words: {
    en: ['award', 'winner', 'champion', 'contest', 'you won'],
    tr: ['ödül', 'birinci', 'şampiyon', 'yarışma', 'kazandın'],
  },
  aliases: { sfSymbols: ['trophy'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [6.4, 2],
          [17.6, 2],
          [17.6, 15, { radius: 5.6 }],
          [6.4, 15, { radius: 5.6 }],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    lines: [
      `M6.4 4.4H${round(2 + p.weight / 2)}V6A4.6 4.6 0 0 0 7 10.8M17.6 4.4H${round(22 - p.weight / 2)}V6A4.6 4.6 0 0 1 17 10.8`,
      'M12 15V21',
      ground(p, 7, 17),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'who won', 'given to first place', 'cup with two handles', 'our achievements',
    'award of the year', 'best of the year', 'top ranked', 'ranking', 'champions', 'raffle winner',
    'gold cup', 'league cup', 'trophy', 'cup', 'champion', 'winner', 'first place', 'prize',
    'achievement', 'tournament', 'leaderboard', 'victory', 'win', 'competition', 'championship',
  ],
  tr: [
    'yarışmayı kim kazandı', 'birinci olana verilen', 'iki kulplu kadeh gibi', 'başarılarımız',
    'ödüllerimiz', 'yılın en iyisi', 'yılın markası', 'kupayı kaldırdık', 'sıralama', 'lider',
    'puan sıralaması', 'kampanya kazananları', 'çekilişi kazandım', 'galibiyet', 'şampiyonlar',
    'kupa', 'zafer kupası', 'şampiyonluk', 'ödül', 'birinci', 'kazanan', 'yarışma', 'turnuva',
    'altın kupa', 'başarı', 'liderlik tablosu', 'kazandım', 'en iyiler', 'hedefe ulaştın',
    'şampiyon',
  ],
};

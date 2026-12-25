import { evenRadius, path, rect, round, star } from '#draw';

export const about = {
  name: { en: 'Podium', tr: 'Kürsü' },
  topic: 'Games and culture',
  sectors: ['books', 'education'],
  words: {
    en: ['winners podium', 'top three', 'ranking'],
    tr: ['ödül kürsüsü', 'ilk üç', 'dereceye girenler'],
  },
};

/** Second, first and third place; the star keeps it from being read as a bar chart. */
export function draw(p) {
  const half = p.weight / 2;
  const end = round(22 - half);
  const soft = evenRadius(p, 1.4);
  return {
    body: [
      path(
        [
          [2, 13],
          [8.6, 13, 0],
          [8.6, 9.2],
          [15.4, 9.2],
          [15.4, 15.4, 0],
          [22, 15.4],
          [22, 22],
          [2, 22],
        ],
        soft,
      ),
    ],
    lines: [`M${round(8.6 + half)} 14V${end}M${round(15.4 - half)} 16.4V${end}`],
    solid: [star(p, 12, 5, 3.2)],
    selected: {
      body: [rect(2, 13, 5.8, 9), rect(9.1, 9.2, 5.8, 12.8), rect(16.2, 15.4, 5.8, 6.6)].map(
        (block) => path(block, soft),
      ),
      lines: null,
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'podium', 'winners podium', 'top three', 'first second third', 'first place', 'leaderboard',
    'ranking', 'winners', 'competition results', 'award ceremony', 'three steps', 'medal ceremony',
    'who won', 'race results', 'best performers', 'high scores', 'contest winners',
    'olympic podium', 'stand for winners', 'i came first', 'step with 1 2 3',
    'tallest in the middle', 'gold silver bronze', 'where athletes stand', 'we have a winner',
    'top sellers', 'hall of fame', 'runner up', 'weekly leaders', 'speech stand',
    'finish in the top three',
  ],
  tr: [
    'kürsü', 'ödül kürsüsü', 'ilk üç', 'birinci ikinci üçüncü', 'birincilik', 'sıralama',
    'lider tablosu', 'kazananlar', 'yarışma sonuçları', 'ödül töreni', 'üç basamak',
    'madalya töreni', 'kim kazandı', 'yarış sonuçları', 'dereceye girenler', 'en iyiler',
    'puan sıralaması', 'kürsüye çıkmak', 'şampiyonlar', 'birinci oldum', 'ortası yüksek üç basamak',
    '1 2 3 yazan basamak', 'altın gümüş bronz', 'sporcuların çıktığı basamak', 'podyum',
    'podyuma çıkmak', 'derece yapmak', 'ilk üçe girmek', 'haftanın liderleri', 'en iyi satıcılar',
    'yarışma birincileri', 'konuşma kürsüsü', 'olimpiyat kürsüsü', 'skor tablosu',
  ],
};

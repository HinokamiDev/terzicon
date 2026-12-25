import { capInset, evenRadius, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Letter spacing', tr: 'Harf aralığı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['kerning', 'character spacing', 'gap between letters'],
    tr: ['harf boşluğu', 'karakter aralığı', 'espas'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const [a, b] = [round(2 + tipInset(p)), round(22 - tipInset(p))];
  // A sharp tip grows far past the point where the two strokes meet.
  const past = p.sharp ? p.weight * 1.3 : c * 0.9;
  const letter = (x, foot, tip) =>
    line(
      [
        [x, round(foot)],
        [round(x + 3.7), round(tip)],
        [round(x + 7.4), round(foot)],
      ],
      evenRadius(p, 0.4),
    );
  const head = (x, open) =>
    line(
      [
        [open, 15.9],
        [x, 18.7],
        [open, 21.5],
      ],
      noRadius(p),
    );
  return {
    // An A and a V, the pair whose distance is set by eye; the arrow measures it.
    lines: [
      letter(2.9, 13 - c, 2 + past),
      ...(p.simple ? [] : ['M4.6 9.7H8.6']),
      letter(13.7, 2 + c, 13 - past),
      `M${a} 18.7H${b}`,
      head(a, round(a + 2.8)),
      head(b, round(b - 2.8)),
    ],
  };
}

export const options = { maxWeight: 1.8 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'space between letters', 'letters too close', 'spread the letters', 'loosen the letters',
    'tighten the text', 'wider letters gap', 'text tracking', 'adjust kerning', 'kerning pair',
    'gap between characters', 'type settings', 'headline spacing', 'arrow under letters',
    'spaced out text', 'typography settings', 'text looks cramped', 'letters are touching',
    'letters too far apart', 'give the title some air', 'ls value', 'av with an arrow',
    'push letters apart', 'pull letters closer', 'caps with gaps', 'typesetting',
    'easier to read spacing',
  ],
  tr: [
    'harfler arası boşluk', 'harfler çok yakın', 'harfleri aç', 'harfleri sıkıştır', 'harf arası',
    'karakter boşluğu', 'espas ayarı', 'espası aç', 'yazıyı seyrelt', 'yazıyı sıklaştır',
    'tipografi ayarı', 'harflerin altında ok', 'başlık harf aralığı', 'harf mesafesi',
    'yazı aralığını aç', 'yazı sıkışık duruyor', 'harfler birbirine yapışmış',
    'harfler çok dağınık', 'başlığı ferahlat', 'iki harfin arasındaki ok', 'treking',
    'tracking ayarı', 'büyük harfleri aralıklı yaz', 'logodaki harflerin arası',
    'harfleri birbirinden uzaklaştır', 'karakterleri yaklaştır', 'dizgi', 'punto değil aralık',
    'okunaklı aralık',
  ],
};

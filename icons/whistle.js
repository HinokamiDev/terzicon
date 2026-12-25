import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Whistle', tr: 'Düdük' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: { en: ['referee', 'foul', 'kick off'], tr: ['hakem', 'faul', 'maç başladı'] },
};

export function draw(p) {
  return {
    body: ['M8.4 8L22 8L22 12.6L14.7 12.6A6.4 6.4 0 1 1 8.4 8z'],
    dots: [circle(8.4, 14.4, 2)],
    lines: [
      `M12.4 5.4V${round(2 + capInset(p))}M8 5.4L${round(6.6 + capInset(p) * 0.3)} ${round(2.6 + capInset(p) * 0.7)}M16.8 5.4L${round(18.2 - capInset(p) * 0.3)} ${round(2.6 + capInset(p) * 0.7)}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'whistle', 'blow the whistle', 'referee whistle', 'coach', 'umpire', 'penalty', 'offside',
    'rule violation', 'full time', 'half time', 'start the match', 'stop play', 'thing you blow',
    'lifeguard whistle', 'traffic police whistle', 'pe teacher', 'trainer', 'officiating',
    'game rules', 'report wrongdoing', 'call attention',
  ],
  tr: [
    'düdük', 'hakem düdüğü', 'düdük çal', 'öttürülen şey', 'üfleyince ses çıkaran',
    'antrenör düdüğü', 'koç', 'cankurtaran düdüğü', 'trafik polisi düdüğü', 'penaltı', 'ofsayt',
    'kural ihlali', 'maç bitti', 'maçı başlat', 'ilk yarı sonu', 'hakemlik', 'karşılaşma yönetimi',
    'kurallar ve cezalar', 'oyunu durdur', 'dikkat çekmek için', 'uyarı ver', 'ihbar et',
    'acil durumda ses çıkar', 'beden eğitimi öğretmeni', 'spor eğitmeni', 'start ver',
  ],
};

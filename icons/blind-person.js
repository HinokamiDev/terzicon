import { capInset, circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Blind person', tr: 'Görme engelli' },
  topic: 'Health',
  sectors: ['health', 'travel'],
  words: {
    en: ['visually impaired', 'low vision', 'white cane', 'blind'],
    tr: ['görme engeli', 'az gören', 'beyaz baston', 'kör'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    solid: [circle(8.8, 4.2, 2.2)],
    lines: [
      line(
        [
          [round(2.6 + c), round(22 - c)],
          [6.4, 17.4],
          [7.8, 13.6],
          [8.6, 8.2],
        ],
        evenRadius(p, 0.8),
      ),
      line(
        [
          [7.8, 13.6],
          [11, 17.4],
          [11.8, round(22 - c)],
        ],
        evenRadius(p, 0.8),
      ),
      line(
        [
          [8.6, 8.6],
          [11.4, 11.8],
          [15.4, 12.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    // The white cane, held out in front.
    fineLines: [`M15 12L${round(21.8 - c * 0.5)} ${round(22 - c * 0.6)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'blindness', 'cane', 'sight loss', 'vision impairment', 'person with a cane', 'cant see',
    'guide for the blind', 'braille', 'audio description', 'tactile paving',
    'assistance for blind passengers', 'partially sighted', 'walking with a stick', 'legally blind',
    'blind customers', 'i cannot see the screen', 'mother is losing her sight',
    'tapping a stick along', 'help crossing the road', 'guide dog', 'accessible website',
    'large print', 'read it to me', 'accessible tours', 'mobility cane',
    'walking with a long stick', 'assisted travel',
  ],
  tr: [
    'bastonlu kişi', 'göremiyorum', 'görme kaybı', 'ekran okuyucu', 'sesli betimleme',
    'görme yetersizliği', 'görme engelliler için', 'kabartma yazı', 'sarı çizgi kaldırım',
    'hissedilebilir yüzey', 'görme engelli yolcu', 'bastonla yürüyen', 'gözleri görmeyen',
    'engelli refakat hizmeti', 'görme engelli desteği', 'sesli anlatım', 'gözüm hiç görmüyor',
    'annem az görüyor', 'karşıya geçerken yardım', 'elinde uzun çubukla yürüyen',
    'önünü yoklayarak yürüyen', 'âmâ', 'brayl', 'rehber köpek', 'engelli dostu site',
    'engelsiz erişim', 'yazıları sesli oku', 'erişilebilir müze gezisi', 'görmeyenler için kitap',
    'refakatçi',
  ],
};

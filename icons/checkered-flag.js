import { maxRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Checkered flag', tr: 'Damalı bayrak' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: { en: ['motorsport', 'racing', 'finish'], tr: ['motor sporları', 'yarış', 'bitiş'] },
  aliases: { sfSymbols: ['flag.pattern.checkered'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [`M${round(2.4 + half)} 2V22`],
    body: [
      path(
        [
          [2.4, 3],
          [22, 3],
          [22, 15.4],
          [2.4, 15.4],
        ],
        maxRadius(p, 2),
      ),
    ],
    dots: p.simple
      ? ['M9 5.4h4.4v3.8H9zM13.4 9.2h4.4V13h-4.4z']
      : ['M5 5.4h4.3v3.8H5zM13.6 5.4h4.3v3.8h-4.3zM9.3 9.2h4.3V13H9.3z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'checkered flag', 'chequered flag', 'race flag', 'finish', 'racing', 'motorsport',
    'finish line', 'race', 'rally', 'winner flag', 'race track', 'lap complete', 'i won',
    'end of the race', 'black and white squares', 'chessboard flag', 'grand prix',
    'reached the goal', 'last lap', 'sporty version', 'waving flag at finish', 'champion',
    'track day', 'crossed the line',
  ],
  tr: [
    'damalı bayrak', 'yarış bayrağı', 'yarış', 'bitiş', 'motor sporları', 'siyah beyaz bayrak',
    'finiş', 'bitiş çizgisi', 'ralli', 'yarışı bitirdi', 'kareli bayrak', 'pist', 'otomobil yarışı',
    'kazanan', 'birinci oldum', 'yarış pisti', 'kim kazandı', 'son tura geldik', 'pilot',
    'siyah beyaz kareler', 'satranç tahtası gibi bayrak', 'hedefe ulaştım', 'müsabaka sonu',
    'varış', 'araba yarışına hazır', 'sallanan kareli bez', 'tamamladın tebrikler', 'yarış serisi',
    'şampiyon', 'sportif seri',
  ],
};

import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Rewind', tr: 'Geri sar' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['skip back', 'back 15 seconds', 'jump back'],
    tr: ['geriye sar', '15 saniye geri', '10 saniye geri'],
  },
};

const triangle = (p, tip, back) =>
  path(
    [
      [back, 4.2],
      [tip, 12],
      [back, 19.8],
    ],
    evenRadius(p, 1.3),
  );

export function draw(p) {
  return { body: [triangle(p, 2, 11.4), triangle(p, 12.6, 22)] };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rewind', 'go back a few seconds', 'back 10 seconds', 'back 30 seconds', 'what did they say',
    'hear it again', 'replay last part', 'jump backward', 'fast backward', 'two triangles left',
    'scrub back', 'missed that part', 'step back in the video', 'seek back', 'did not catch that',
    'two arrows pointing back', 'cassette tape', 'turn back time', 'vhs', 'watch that bit again',
    'rw button', 'player backward button', 'instant replay', 'play in reverse', 'wind back',
  ],
  tr: [
    'geri sar', 'geriye al', '30 saniye geri', '5 saniye geri', 'birkaç saniye geri', 'ne dedi',
    'burayı kaçırdım', 'tekrar dinle', 'başa doğru sar', 'sola iki üçgen', 'videoyu geri al',
    'podcasti geri al', 'az önceki yeri aç', 'kaseti geri sar', 'geriye atla', 'anlamadım bir daha',
    'orayı kaçırdım', 'filmi biraz geri al', 'iki ok sola bakıyor', 'çift ok geri',
    'sola bakan çift üçgen', 'teybi geri sarmak', 'kasedi kalemle çevirmek', 'rivayn',
    'baştan izleyeyim', 'geriye doğru oynat', 'şarkıyı geri al', 'on saniye öncesi',
    'dersi geri sar', 'video kumandası geri', 'zamanı geri al',
  ],
};

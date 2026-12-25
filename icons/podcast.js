import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Podcast', tr: 'Podcast' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['podcast episode', 'audio show', 'listen to the show'],
    tr: ['podcast bölümü', 'sesli yayın', 'yayını dinle'],
  },
};

/** Somebody speaks and the sound spreads around them. */
export function draw(p) {
  // The head, two rings and the air between them share the radius, however heavy the line is.
  const head = 2.1;
  const air = (10 - head - 2 * p.weight) / 2;
  const outer = 10 - p.weight / 2;
  const arc = (r, end) => {
    const x = round(Math.sqrt(r * r - (end - 11.6) ** 2));
    return `M${round(12 - x)} ${end}A${round(r)} ${round(r)} 0 1 1 ${round(12 + x)} ${end}`;
  };
  return {
    solid: [
      circle(12, 11.6, head),
      path(
        [
          [9.3, 15.4],
          [14.7, 15.4],
          [13.7, 22],
          [10.3, 22],
        ],
        { ...p, radius: Math.min(p.radius, 1.4), corners: undefined },
      ),
    ],
    lines: p.simple ? [arc(outer, 17.4)] : [arc(outer, 18), arc(head + air + p.weight / 2, 13.6)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'podcast', 'listen to the podcast', 'podcast series', 'new episode', 'episode list',
    'talk show', 'audio series', 'podcast channel', 'weekly show', 'our podcast',
    'subscribe to podcast', 'person with sound waves', 'all episodes', 'hosted show', 'pod',
    'radio show on demand', 'listen while commuting', 'interview series', 'start my own podcast',
    'be our podcast guest', 'two people talking show', 'true crime show', 'show notes',
    'recording studio for podcasts', 'missed the last episode',
  ],
  tr: [
    'podcast', 'podcast dinle', 'podcast serisi', 'yeni bölüm', 'bölümleri dinle',
    'sohbet programı', 'sesli program', 'podcast kanalı', 'haftalık yayın', 'podcastimiz',
    'tüm bölümler', 'ses dalgaları yayan kişi', 'programı dinle', 'sesli dergi', 'yolda dinle',
    'podkast', 'potkest', 'internetten radyo programı', 'konuklu sohbet',
    'kulaklıkla sohbet dinlemek', 'mikrofon başında sohbet', 'bölüm konuğu',
    'yürürken dinlenecek program', 'podcast kaydı stüdyosu', 'podcaste konuk ol', 'konuşmalı yayın',
    'arabada dinlediğim program', 'kendi podcastimi açmak istiyorum', 'son bölümü kaçırdım',
  ],
};

import { circle, evenRadius, path, speakerCone } from '#draw';

export const about = {
  name: { en: 'Sound', tr: 'Ses' },
  label: { en: 'Unmute', tr: 'Sesi aç' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: { en: ['volume', 'unmute', 'volume up'], tr: ['sesi aç', 'ses açık'] },
  aliases: { sfSymbols: ['speaker.wave.2', 'speaker.wave.3'], lucide: ['volume-2', 'volume-1'] },
};

export function draw(p) {
  return {
    body: [speakerCone(p)],
    lines: ['M15.2 8.4A5 5 0 0 1 15.2 15.6M18 5.2A9.4 9.4 0 0 1 18 18.8'],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  speaker: {
    name: { en: 'Sound, speaker', tr: 'Ses, hoparlör' },
    words: { en: ['speaker'], tr: ['hoparlör'] },
    draw,
  },
  circle: {
    name: { en: 'Sound, circle', tr: 'Ses, daire' },
    words: { en: ['volume circle'], tr: ['daire içinde ses'] },
    draw: (p) => ({
      body: [circle(12, 12, 10)],
      dots: [
        path(
          [
            [6.2, 10.1],
            [8.2, 10.1],
            [11.4, 7.6],
            [11.4, 16.4],
            [8.2, 13.9],
            [6.2, 13.9],
          ],
          evenRadius(p, 0.7),
        ),
      ],
      details: p.simple
        ? ['M14.4 9A4 4 0 0 1 14.4 15']
        : ['M13.8 10A2.6 2.6 0 0 1 13.8 14', 'M15.8 8.2A5 5 0 0 1 15.8 15.8'],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sound', 'volume', 'speaker', 'unmute', 'sound on', 'audio', 'volume up', 'listen',
    'sound waves', 'turn up', 'read aloud', 'volume control', 'cant hear it', 'make it louder',
    'too quiet', 'read it to me', 'noise', 'loud', 'play with audio', 'turn it up please',
    'loudness', 'ringtone', 'hear this', 'audible',
  ],
  tr: [
    'ses', 'sesi aç', 'ses açık', 'hoparlör', 'ses seviyesi', 'sesi yükselt', 'ses ayarı', 'dinle',
    'sesli oku', 'ses dalgaları', 'duymak istiyorum', 'volüm', 'sesi artır', 'ses çıkışı',
    'duyamıyorum aç', 'çok kısık', 'kulağıma gelmiyor', 'sesli dinlemek istiyorum',
    'yazıyı bana oku', 'bangır bangır', 'kolon', 'gürültü', 'müziğin sesini ayarla', 'seda',
    'videoyu sesli izle', 'bildirim tonu', 'avaz avaz', 'kısıp açma düğmesi', 'ses var',
    'yüksek ses',
  ],
};

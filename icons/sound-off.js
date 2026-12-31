import { circle, evenRadius, path, speakerCone } from '#draw';

export const about = {
  name: { en: 'Sound off', tr: 'Ses kapalı' },
  label: { en: 'Mute', tr: 'Sesi kapat' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: { en: ['mute', 'muted', 'volume off', 'no sound'], tr: ['sessize al', 'sessiz', 'ses'] },
  aliases: { sfSymbols: ['speaker.slash'], lucide: ['volume-off'] },
};

/** The combination that this drawing stands for. */
export const stands = 'sound off';

export function draw(p) {
  return {
    body: [speakerCone(p)],
    lines: ['M15.6 9.4L20.8 14.6M20.8 9.4L15.6 14.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  speaker: {
    name: { en: 'Sound off, speaker', tr: 'Ses kapalı, hoparlör' },
    words: { en: ['mute', 'muted speaker'], tr: ['susturulmuş hoparlör'] },
    draw,
  },
  circle: {
    name: { en: 'Sound off, circle', tr: 'Ses kapalı, daire' },
    words: { en: ['mute circle'], tr: ['daire içinde sessiz'] },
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
      details: ['M13.8 10.3L17.2 13.7M17.2 10.3L13.8 13.7'],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mute', 'muted', 'sound off', 'silent', 'volume off', 'silence', 'no sound', 'turn off sound',
    'speaker off', 'quiet', 'silent mode', 'crossed speaker', 'shut it up', 'baby is sleeping',
    'too noisy', 'im in a meeting', 'why is there no audio', 'hush', 'cut the audio',
    'watch without sound', 'soundless', 'turn it down completely', 'do not disturb',
    'speaker with x',
  ],
  tr: [
    'ses kapalı', 'sessiz', 'sessize al', 'sesi kapat', 'sustur', 'sesi kıs', 'hoparlör kapalı',
    'üstü çizili hoparlör', 'ses yok', 'gürültüyü kes', 'sesi duymak istemiyorum', 'sessiz mod',
    'çarpılı hoparlör', 'ses çıkmıyor', 'sus', 'çok gürültü yapıyor', 'toplantıdayım',
    'bebek uyuyor', 'videoyu sessiz izle', 'telefon çalmasın', 'bildirimler ötmesin',
    'gıkı çıkmasın', 'sükunet', 'hoparlörü kapat', 'sesi kes', 'duyulmuyor', 'kolon sustu',
    'rahatsız etme', 'video niye sessiz', 'sesini kapatmak istiyorum',
  ],
};

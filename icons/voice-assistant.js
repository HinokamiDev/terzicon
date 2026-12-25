import { capInset, round, sparkle } from '#draw';

export const about = {
  name: { en: 'Voice assistant', tr: 'Sesli asistan' },
  topic: 'Software and work',
  sectors: ['software', 'electronics'],
  words: {
    en: ['voice ai', 'ai voice', 'speak to assistant', 'voice mode'],
    tr: ['ses asistanı', 'sesli yapay zekâ', 'sesli komut', 'sesli mod'],
  },
};

export function draw(p) {
  const bar = (x, from, to) => `M${x} ${round(from + capInset(p))}V${round(to - capInset(p))}`;
  const half = p.weight / 2;
  return {
    // A voice as bars; the sparkle takes the place of the last peak.
    lines: [
      bar(round(2 + half), 10, 16),
      bar(7.5, 6, 20),
      bar(12, 2.6, 23.4 - 2),
      bar(16.5, 12.4, 18.6),
      bar(round(22 - half), 13, 17),
    ],
    solid: [sparkle(18.4, 6, 4)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'talk to the assistant', 'sound wave with a sparkle', 'bars with a star', 'voice command',
    'hands free', 'smart speaker assistant', 'ask out loud', 'listening', 'ai is listening',
    'talk to ai', 'spoken answer', 'voice chat with ai', 'text to speech', 'read it aloud with ai',
    'generated voice', 'wake word', 'my hands are full', 'too lazy to type', 'talks back to me',
    'turn on lights by voice', 'dictate', 'ai phone agent', 'ai narrator', 'ask about the weather',
    'just say it', 'speech recognition', 'hey siri',
  ],
  tr: [
    'asistanla konuş', 'parıltılı ses dalgası', 'yıldızlı ses çubukları', 'elini kullanmadan',
    'akıllı hoparlör asistanı', 'sesli sor', 'seni dinliyor', 'asistan dinliyor',
    'yapay zekayla konuş', 'sesli cevap', 'sesle kontrol', 'yazıyı sese çevir', 'yapay zeka sesi',
    'konuşarak yaptır', 'sesli sohbet', 'arabada sesli asistan', 'ellerim dolu yazamıyorum',
    'yazmaya üşeniyorum söyleyeyim', 'konuşunca cevap veren', 'seslenince açılan', 'siri gibi',
    'ses çubukları ve yıldız', 'konuşan telefon', 'sesimi yazıya dök', 'bana hava durumunu söyle',
    'ışıkları sesle aç', 'telefonda sesli yanıt robotu', 'yapay zeka seslendirme', 'dikte',
    'gözüm görmüyor bana oku',
  ],
};

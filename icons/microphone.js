import { path, rect, round } from '#draw';

export const about = {
  name: { en: 'Microphone', tr: 'Mikrofon' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: {
    en: ['mic', 'voice search', 'voice input', 'record audio', 'speak'],
    tr: ['sesli arama', 'sesle yaz', 'konuşarak ara', 'ses kaydı'],
  },
  aliases: { sfSymbols: ['mic', 'microphone'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const r = 7 - half;
  return {
    body: [path(rect(8, 2, 8, 13, { radius: 4 }), p)],
    lines: [
      `M${5 + half} 11A${round(r)} ${round(r)} 0 0 0 ${19 - half} 11`,
      `M12 ${round(18 - half)}V${22 - half}M${p.roundCaps ? 8 + half : 8} ${22 - half}H${p.roundCaps ? 16 - half : 16}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'i dont want to type', 'cant hear me', 'hold to talk', 'dictate', 'dictation', 'voice note',
    'voice message', 'speech to text', 'thing you talk into', 'unmute', 'ask out loud',
    'karaoke night', 'microphone', 'mic', 'sing', 'singer', 'record voice', 'voice search',
    'vocals', 'speak', 'voice input', 'recording', 'interview',
  ],
  tr: [
    'yazmak istemiyorum', 'elim dolu yazamıyorum', 'söyleyeyim sen yaz', 'sesli mesaj bırak',
    'sesimi duymuyorlar', 'sesim gitmiyor', 'ağza tutulan alet', 'dikte et', 'sesli not',
    'bas konuş', 'seslenerek bul', 'sesini kaydet', 'dinle beni', 'anons', 'sesli sor',
    'mikrofon', 'sahne mikrofonu', 'şarkı söyle', 'karaoke', 'ses kaydet', 'sesli arama',
    'konuşarak ara', 'şarkıcı', 'vokal', 'sunucu mikrofonu', 'sesli komut', 'konuş',
    'mikrofonu aç', 'röportaj', 'söyleşi yap',
  ],
};

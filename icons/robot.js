import { circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Robot', tr: 'Robot' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['chatbot', 'bot', 'ai assistant', 'automated reply'],
    tr: ['sohbet botu', 'yapay zekâ asistanı', 'otomatik yanıt', 'asistan'],
  },
  aliases: { lucide: ['bot-message-square'] },
};

export function draw(p) {
  return {
    body: [path(rect(5.2, 7, 13.6, 14), evenRadius(p, 3.2))],
    dots: [circle(9.3, 12.4, 1.4), circle(14.7, 12.4, 1.4)],
    details: ['M9.4 17H14.6'],
    lines: ['M12 7V4.4', `M${round(2 + p.weight / 2)} 12V16M${round(22 - p.weight / 2)} 12V16`],
    solid: [circle(12, 3.4, 1.6)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'talk to a real human', 'talk to ai', 'ask ai', 'artificial intelligence', 'smart assistant',
    'metal head', 'im not a robot', 'auto reply', 'chat with bot', 'answers automatically',
    'digital worker', 'robot vacuum', 'chatbot', 'automation', 'machine', 'virtual assistant',
    'droid', 'automated', 'robot face', 'ai agent', 'bot reply', 'mechanical',
  ],
  tr: [
    'gerçek insan mı', 'botla konuşmak istemiyorum', 'yapay zekaya sor', 'otomatik cevap veren',
    'yapay zeka', 'akıllı asistan', 'bana yardım eden program', 'bilgisayarla sohbet',
    'dijital çalışan', 'metal kafa', 'makine adam', 'insan olduğunu doğrula', '7 gün 24 saat yanıt',
    'robot süpürge', 'kendi kendine yapan', 'robot', 'robot kafası', 'bot', 'yapay asistan',
    'sohbet botu', 'otomasyon', 'otomatik yanıt', 'makine', 'android', 'insan mısın',
    'robot değilim', 'otomatik', 'antenli yüz', 'dijital asistan', 'mekanik',
  ],
};

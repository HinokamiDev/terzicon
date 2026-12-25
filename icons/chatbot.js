import { circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Chatbot', tr: 'Sohbet robotu' },
  topic: 'Contact',
  sectors: ['software'],
  words: {
    en: ['chat bot', 'support bot', 'conversational ai', 'virtual agent'],
    tr: ['sohbet botu', 'destek botu', 'yazışan robot', 'sanal temsilci'],
  },
};

export function draw(p) {
  // At 16 pixels the ears need more air.
  const x = p.simple ? 5.6 : 5;
  return {
    // The head of `robot` is a speech bubble here.
    body: [
      path(
        [
          [x, 6.4],
          [24 - x, 6.4],
          [24 - x, 18.4],
          [12.4, 18.4, 0.2],
          [8.2, 22, 0.3],
          [8.2, 18.4, 0.2],
          [x, 18.4],
        ],
        evenRadius(p, 3.2),
      ),
    ],
    dots: [circle(9.5, 12.4, 1.4), circle(14.5, 12.4, 1.4)],
    lines: [
      'M12 6.4V4.4',
      `M${round(2 + p.weight / 2)} 10.6V14.2M${round(22 - p.weight / 2)} 10.6V14.2`,
    ],
    solid: [circle(12, 3.4, 1.6)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'talking robot', 'robot speech bubble', 'bot that answers questions', 'ask the bot',
    'chat with ai', 'automated chat', 'customer service bot', 'messaging bot', 'live chat bot',
    'robot in a bubble', 'help bot', 'chat with the assistant', 'website assistant',
    'bot conversation', 'instant answers', 'faq bot', 'little robot in the corner',
    'is this a real person', 'get me a human', 'answers even at night', 'how can i help you',
    'build a bot', 'add bot to my site', 'whatsapp bot', '24 7 auto reply', 'virtual helper',
    'chatterbot',
  ],
  tr: [
    'konuşan robot', 'konuşma balonu olan robot', 'soruları cevaplayan bot', 'bota sor',
    'yapay zekayla sohbet', 'otomatik sohbet', 'müşteri hizmetleri botu', 'mesaj botu',
    'canlı destek botu', 'yardım botu', 'sitedeki asistan', 'botla yazış', 'anında cevap',
    'sık sorulanlar botu', 'robot temsilci', 'yapay zeka sohbeti', 'sitede köşeden çıkan robot',
    'insana bağlanamıyorum', 'makineyle konuşuyorum', 'robot cevap veriyor',
    'gece bile cevap versin', 'çetbot', 'çet bot', 'whatsapp botu', 'bana yardımcı olacak robot',
    'sanal asistana sor', 'size nasıl yardımcı olabilirim', 'siteme bot ekle', 'bot kurulumu',
    '7 24 otomatik yanıt', 'konuşan makine', 'robotla dertleşmek',
  ],
};

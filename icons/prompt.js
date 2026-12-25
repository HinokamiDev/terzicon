import { capInset, circle, evenRadius, path, rect, round, sparkle } from '#draw';

export const about = {
  name: { en: 'Prompt', tr: 'Yönerge' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['ai prompt', 'write a prompt', 'instruction for ai', 'ask ai to write'],
    tr: ['prompt', 'komut metni', 'yapay zekâ istemi', 'istem'],
  },
};

export function draw(p) {
  return {
    // A field with a request in it; the sparkle says who reads it.
    body: [path(rect(2, 7.4, 20, 14.2), evenRadius(p, 3))],
    details: [
      `M${round(5.8 + capInset(p))} 12.4H${round(10.8 - capInset(p))}`,
      `M${round(5.8 + capInset(p))} 16.6H${round(15.4 - capInset(p))}`,
    ],
    solid: [sparkle(17.8, 6.4, 4.6)],
    gap: [circle(17.8, 6.4, 5.6)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'prompt box', 'text box with a sparkle', 'describe what you want', 'tell ai what to do',
    'generate from text', 'text to image', 'prompt template', 'prompt library', 'saved prompts',
    'improve my prompt', 'type your request', 'ai input', 'system prompt', 'generate with ai',
    'message to ai', 'prompt engineering', 'what should i ask ai', 'ai doesnt understand me',
    'dont know what to type', 'make me a picture of', 'write me an email', 'promt',
    'type box with stars', 'describe your idea', 'try these examples', 'give it instructions',
    'magic input', 'prompt engineer', 'what should we create',
  ],
  tr: [
    'prompt yaz', 'parıltılı yazı kutusu', 'ne istediğini yaz', 'yapay zekaya ne yapacağını söyle',
    'yazıdan üret', 'metinden görsel', 'hazır promptlar', 'kayıtlı istemler', 'isteğini yaz',
    'yapay zekaya yazılan istek', 'yapay zeka ile oluştur', 'yönerge şablonu', 'yapay zeka komutu',
    'istemi iyileştir', 'yapay zekaya yaz', 'ne sorsam', 'yapay zekâ beni anlamıyor',
    'ne yazacağımı bilemedim', 'çizim yaptırmak istiyorum', 'ona ne demem lazım',
    'yıldızlı mesaj kutusu', 'prompt mühendisliği', 'pırompt', 'sihirli yazı kutusu',
    'buraya isteğinizi yazın', 'örnek yönergeler', 'komut ver', 'bana bir metin yaz',
    'sistem talimatı',
  ],
};

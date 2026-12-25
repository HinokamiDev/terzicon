import { circle, dot } from '#draw';

export const about = {
  name: { en: 'Question', tr: 'Soru' },
  label: { en: 'Help', tr: 'Yardım' },
  hint: { en: 'Help or an explanation will open.', tr: 'Yardım ya da açıklama açılacak.' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['faq', 'frequently asked questions', 'help'],
    tr: [
      'sss',
      'sorular',
      'sorularım',
      'sıkça sorulan sorular',
      'sık sorulan sorular',
      'soru işareti',
    ],
  },
  aliases: {
    sfSymbols: ['questionmark.circle', 'questionmark'],
    lucide: ['circle-question-mark', 'help-circle'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [
      !p.sharp
        ? 'M8.9 9.3A3.1 3.1 0 1 1 13.5 12C12.5 12.6 12 13.1 12 14'
        : 'M8.9 9.6V8L10.3 6.6H13.7L15.1 8V10.4L12 12.4V14',
    ],
    dots: [dot(p, 12, 17.1)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'question', 'question mark', 'help', 'faq', 'ask a question', 'help center', 'i need help',
    'how to', 'support', 'frequently asked questions', 'what is this', 'circle question',
    'im confused', 'im stuck', 'got a question', 'not sure what to do', 'common questions',
    'need a hand', 'find answers', 'ask us anything', 'how does this work', 'query',
    'curly mark with dot', 'why is this happening',
  ],
  tr: [
    'soru', 'soru işareti', 'sık sorulan sorular', 'yardım', 'sss', 'sorular', 'sorum var',
    'yardım istiyorum', 'bir şey soracağım', 'nasıl yapılır', 'anlamadım', 'merak ettim',
    'yardım merkezi', 'destek al', 'soru sor', 'cevap', 'yuvarlak içinde soru işareti',
    'kafam karıştı', 'takıldım kaldım', 'bilmediğim bir şey var', 'aklıma takılan', 'sual',
    'sualim var', 'danışmak istiyorum', 'size soralım', 'merak edilenler', 'en çok sorulanlar',
    'nedir bu', 'niye böyle oldu', 'çengelli işaret', 'kime sorsam', 'yol gösterin',
    'bunu nasıl kullanacağım', 'cevabını bul',
  ],
};

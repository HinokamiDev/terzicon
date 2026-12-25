import { capInset, ground, round } from '#draw';

export const about = {
  name: { en: 'Tea', tr: 'Çay' },
  topic: 'Food and drink',
  sectors: ['home', 'food'],
  words: {
    en: ['hot drink', 'cup of tea', 'tea time', 'teacup'],
    tr: ['sıcak içecek', 'fincan', 'demlik', 'çay saati', 'bardak çay'],
  },
  aliases: { sfSymbols: ['cup.and.saucer'] },
};

export function draw(p) {
  return {
    body: ['M2.4 8H17V13.4A5.2 5.2 0 0 1 11.8 18.6H7.6A5.2 5.2 0 0 1 2.4 13.4z'],
    lines: [
      'M17 9.6H18.2A2.8 2.8 0 0 1 18.2 15.2H16.6',
      `M7.4 ${round(2 + capInset(p))}V5.4M12 ${round(2 + capInset(p))}V5.4`,
      ground(p, 2.4, 19),
    ],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  cup: {
    name: { en: 'Tea, cup', tr: 'Çay, fincan' },
    words: { en: ['steaming cup'], tr: ['buharlı fincan'] },
    draw,
  },
  'turkish-glass': {
    name: { en: 'Tea, Turkish glass', tr: 'Çay, ince belli' },
    words: {
      en: ['turkish tea', 'tulip glass'],
      tr: ['ince belli bardak', 'türk çayı', 'tavşan kanı'],
    },
    draw: (p) => ({
      body: [
        'M6.4 2H17.6C17.6 5.4 15.8 7 15.8 9.4C15.8 11.8 17.8 13 17.8 15.7C17.8 17.9 16.2 19 14.2 19H9.8C7.8 19 6.2 17.9 6.2 15.7C6.2 13 8.2 11.8 8.2 9.4C8.2 7 6.4 5.4 6.4 2z',
      ],
      details: ['M6 5.8H18'],
      lines: [
        `M${round(4 + (p.roundCaps ? p.weight / 2 : 0))} ${round(22 - p.weight / 2)}H${round(20 - (p.roundCaps ? p.weight / 2 : 0))}`,
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cuppa', 'afternoon tea', 'steaming cup', 'tea bag', 'green tea', 'tea house', 'fancy a brew',
    'cup and saucer', 'warm drink', 'black tea', 'tea break', 'chai', 'put the kettle on',
    'something hot to drink', 'herbal tea', 'earl grey', 'english breakfast', 'chamomile', 'brew',
    'tea room', 'high tea', 'builders tea', 'take a break', 'matcha',
  ],
  tr: [
    'çayınızı alın', 'bir bardak çay', 'demli çay', 'tavşan kanı', 'açık çay', 'ince belli bardak',
    'dumanı tüten fincan', 'çay içelim', 'beş çayı', 'çay bahçesi', 'kıraathane', 'yeşil çay',
    'poşet çay', 'ısınmak için içilen', 'sıcak bir şey içeyim', 'misafire ne ikram etsek',
    'sabah içilen', 'kaynar suyla demlenen', 'çaycı', 'çay ocağı', 'kahvehane', 'rize', 'çay koy',
    'şekersiz çay', 'çay molası', 'ıhlamur', 'adaçayı', 'papatya çayı', 'bitki çayı',
    'tabaklı fincan', 'çay partisi',
  ],
};

export const about = {
  name: { en: 'End call', tr: 'Aramayı bitir' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['hang up', 'decline call', 'missed call'],
    tr: ['telefonu kapat', 'görüşmeyi sonlandır', 'cevapsız', 'reddet'],
  },
  aliases: { sfSymbols: ['phone.down'], lucide: ['phone-off'] },
};

export const mark = { base: 'phone', sign: 'cross' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'end the call', 'hangup', 'red phone', 'disconnect call', 'reject call', 'finish call',
    'leave call', 'leave meeting', 'call ended', 'put the phone down', 'phone face down',
    'handset down', 'call dropped', 'not answering', 'ignore call', 'dismiss call', 'missed calls',
    'i missed a call', 'cut the call', 'cant talk now',
  ],
  tr: [
    'kapat telefonu', 'görüşmeyi bitir', 'çağrıyı sonlandır', 'konuşmayı bitir', 'kırmızı telefon',
    'yatık ahize', 'ters duran ahize', 'ahizeyi yerine koy', 'aramayı reddet', 'çağrıyı reddet',
    'meşgule at', 'açma telefonu', 'konuşmak istemiyorum', 'cevapsız arama', 'cevapsız çağrı',
    'kaçırdığım arama', 'görüntülü görüşmeden çık', 'toplantıdan ayrıl', 'görüşme sona erdi',
    'hat düştü', 'telefon yüzüme kapandı', 'arama kesildi', 'beni rahatsız etmesin',
    'çağrıyı bitir', 'şimdi müsait değilim', 'telefonu suratına kapat',
  ],
};

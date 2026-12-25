export const about = {
  name: { en: 'Incoming call', tr: 'Gelen arama' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['call received', 'someone is calling'],
    tr: ['beni arayan', 'arama geliyor', 'gelen çağrı'],
  },
  aliases: { sfSymbols: ['phone.arrow.down.left'] },
};

export const mark = { base: 'phone', sign: 'incoming' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'who called me', 'my phone is ringing', 'call me back', 'request a callback', 'caller',
    'caller id', 'take the call', 'incoming calls', 'customer called', 'they rang me',
    'answer the phone', 'received calls', 'incoming call', 'inbound call', 'receive call',
    'answer call', 'call received', 'incoming', 'someone is calling', 'call log inbound', 'inbound',
    'accept call', 'phone with arrow in',
  ],
  tr: [
    'telefonum çalıyor', 'telefon çaldı', 'kim aradı', 'beni kim aradı', 'telefonu aç',
    'aramayı kabul et', 'müşteri aradı', 'telefona cevap ver', 'zil çalıyor', 'sizi arayalım',
    'beni arayın', 'gelen numara', 'telefona bakar mısın', 'arayan numarayı göster',
    'biri bana ulaşmaya çalışıyor', 'gelen arama', 'gelen çağrı', 'biri arıyor', 'içe oklu telefon',
    'arandım', 'cevapla', 'aramayı yanıtla', 'aranma kaydı', 'gelen aramalar', 'beni aradılar',
    'çağrı alındı', 'telefona bak', 'arama geliyor', 'çağrı merkezi gelen', 'pick up',
  ],
};

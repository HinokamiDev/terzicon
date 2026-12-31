import { circle, round } from '#draw';

export const about = {
  name: { en: 'Voicemail', tr: 'Sesli mesaj' },
  topic: 'Contact',
  sectors: ['software', 'electronics'],
  words: {
    en: ['voice mail', 'answering machine', 'voice message'],
    tr: ['telesekreter', 'telefon mesajı', 'sesli posta'],
  },
};

export function draw(p) {
  const r = round(4.6 - p.weight / 2);
  const y = round(12 + r);
  return {
    // The two reels of an answering machine and the tape between them.
    lines: [circle(6.6, 12, r), circle(17.4, 12, r), `M6.6 ${y}H17.4`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'leave a message', 'after the beep', 'missed call message', 'listen to messages',
    'recorded message', 'call went to voicemail', 'check my voicemail', 'phone message',
    'message from a caller', 'nobody picked up', 'two circles with a line', 'tape reels',
    'mailbox is full', 'voicemail greeting', 'set up voicemail', 'two circles with line',
    'listen to message', 'could not reach you', 'looks like tape reels', 'phone inbox',
    'recorded greeting', 'unanswered call', 'two loops joined', 'hear who called',
  ],
  tr: [
    'mesaj bırak', 'bip sesinden sonra', 'sinyal sesinden sonra konuş', 'bıraktığı mesajı dinle',
    'sesli mesaj kutusu', 'mesaj kutusu dolu', 'telefonu açmadı', 'cevapsız arama mesajı',
    'kayıtlı mesaj', 'telesekretere düştü', 'bana mesaj bırakmış', 'sesli mesaj dinle',
    'iki daire bir çizgi', 'karşılama mesajı', 'ses kaydı bırak', 'sesli not bırak',
    'ulaşamadım mesaj bıraktım', 'iki halka altta çizgi', 'kaset makarası gibi işaret',
    'mesaj bırakın', 'aranan kişi ulaşılamıyor', 'yan yana iki daire', 'kaydedilmiş arama',
    'çağrı merkezi mesajı', 'yan yana iki yuvarlak', 'sesli mesaj bırakmak',
    'telefona not bırakmak', 'arayan mesaj bırakmış',
  ],
};

import { path, rotatePoints } from '#draw';

export const about = {
  name: { en: 'Phone', tr: 'Telefon' },
  hint: { en: 'A phone call.', tr: 'Telefonla arama.' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['call', 'contact', 'contact us', 'call us'],
    tr: ['bizi arayın', 'çağrı', 'iletişim', 'bize ulaşın', 'bize yazın'],
  },
  aliases: { sfSymbols: ['phone'] },
};

export function draw(p, behindSign) {
  // A sign sits between the two ends, so they move apart and the handset moves away from the corner.
  const [back, front, inner, ends] = behindSign ? [7.4, 12.2, 7.4, 15.8] : [8.2, 13.4, 8.6, 16.8];
  if (p.sharp) {
    const up = back - 0.4;
    const handset = [
      [2.4, up, { radius: 5 }],
      [21.6, up, { radius: 5 }],
      [21.6, ends],
      [24.2 - inner, ends],
      [24.2 - inner, front - 0.2, { radius: 2.6 }],
      [inner - 0.2, front - 0.2, { radius: 2.6 }],
      [inner - 0.2, ends],
      [2.4, ends],
    ];
    return { body: [path(rotatePoints(handset, -135), p)] };
  }
  const handset = [
    [2.4, back, 1.2],
    [21.6, back, 1.2],
    [21.6, ends, 0.7],
    [24 - inner, ends, 0.7],
    [24 - inner, front, 0.6],
    [inner, front, 0.6],
    [inner, ends, 0.7],
    [2.4, ends, 0.7],
  ];
  return { body: [path(rotatePoints(handset, -135), { ...p, radius: Math.max(p.radius, 2.4) })] };
}

export const options = { maxWeight: 2.1, signCorner: 'top' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'phone', 'telephone', 'call', 'call us', 'phone number', 'handset', 'phone call', 'dial',
    'contact number', 'ring', 'give us a call', 'phone receiver', 'hotline', 'speak to someone',
    'whats your number', 'call me back', 'landline', 'request a callback', 'order by phone',
    'give me a ring', 'old fashioned phone', 'tap to call', 'switchboard', 'call now', 'blower',
    'calling', 'ringing', 'voice call', 'ringing phone', 'make a call', 'give us a ring',
    'call in progress', 'desk phone', 'rotary phone', 'home phone', 'office phone', 'retro phone',
    'red phone',
  ],
  tr: [
    'telefon', 'telefon et', 'ahize', 'bizi arayın', 'çağrı', 'telefonla ara', 'telefon numarası',
    'iletişim telefonu', 'sizi aramak istiyorum', 'cep telefonu numarası', 'müşteri hattı',
    'hemen ara', 'arama yapmak', 'konuşmak istiyorum', 'telefon ahizesi',
    'biriyle sesli görüşmek istiyorum', 'size nasıl ulaşırım', 'numaranız kaç',
    'bizi arayabilirsiniz', 'sizi biz arayalım', 'tek tuşla arayın', 'telefon aç', 'alo', 'santral',
    'sabit hat', 'dahili numara', 'kırmızı eski telefon', 'kulağa tutulan alet', 'geri arama iste',
    'arayın konuşalım', 'telefonla sipariş', 'telefon araması', 'arıyor', 'çalan telefon',
    'sesli arama', 'ahize ve dalgalar', 'beni ara', 'görüşme başlat', 'telefon çalıyor', 'aranıyor',
    'müşteri hizmetlerini ara', 'hemen arayın', 'sabit telefon', 'ev telefonu', 'ahizeli telefon',
    'çevirmeli telefon', 'masa telefonu', 'kırmızı telefon', 'eski telefon', 'iletişim hattı',
    'müşteri hizmetleri hattı', 'ofis telefonu',
  ],
};

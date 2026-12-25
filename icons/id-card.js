import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'ID card', tr: 'Kimlik kartı' },
  hint: { en: 'An identity document is needed.', tr: 'Kimlik belgesi isteniyor.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: { en: ['identity'], tr: ['kimlik', 'tc kimlik'] },
  aliases: { sfSymbols: ['person.text.rectangle'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 4.4, 20, 15.2), p)],
    dots: [circle(8.2, 10, 1.9), 'M4.9 16C4.9 14 6.4 12.9 8.2 12.9S11.5 14 11.5 16z'],
    details: p.simple ? ['M14.4 12H18.6'] : ['M14.4 10H18.8M14.4 14H17.4'],
  };
}

export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'id card', 'identity card', 'identification', 'driver licence', 'driving license', 'badge',
    'identity verification', 'verify identity', 'id', 'id document', 'photo id', 'name badge',
    'upload id', 'prove who i am', 'card with my photo', 'are you over 18', 'show your papers',
    'national id', 'passport or licence', 'scan your id', 'staff pass', 'confirm your identity',
    'official document', 'know your customer', 'lanyard card',
  ],
  tr: [
    'kimlik', 'kimlik kartı', 'nüfus cüzdanı', 'sürücü belgesi', 'tc kimlik',
    'kimlik doğrulama', 'kimliğini göster', 'yaka kartı', 'personel kartı', 'fotoğraflı kart',
    'kimlik yükle', 'kim olduğunu kanıtla', 'kimlik belgesi', 'yaşımı kanıtlamam lazım',
    'cüzdandaki resimli kart', 'vatandaşlık numarası', 'nüfus kağıdı', 'hüviyet', 'kafa kağıdı',
    'on sekiz yaş kontrolü', 'ön ve arka yüzünü çek', 'ehliyetimi yükle', 'resmi belge',
    'vesikalıklı kart', 'kendini doğrula', 'belgeni yükle', 'pasaport ya da ehliyet',
    'kimlik fotokopisi', 'ziyaretçi kartı', 'adıma mı kayıtlı',
  ],
};

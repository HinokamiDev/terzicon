import { circle } from '#draw';

export const about = {
  name: { en: 'Block', tr: 'Engelle' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['ban', 'blocked', 'not allowed', 'forbidden', 'banned', 'unavailable'],
    tr: ['yasak', 'izin yok', 'engellenenler', 'kullanılamaz', 'dur'],
  },
  aliases: { sfSymbols: ['nosign'] },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M4.4 4.4L19.6 19.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stop messaging me', 'someone is bothering me', 'block user', 'block this number', 'blacklist',
    'no access', 'access denied', 'not permitted', 'cant do this', 'not shipped here', 'no smoking',
    'off limits', 'prohibited', 'forbidden', 'not allowed', 'no entry', 'banned', 'ban', 'block',
    'blocked', 'disallowed', 'circle with slash', 'restricted', 'do not',
  ],
  tr: [
    'bana yazmasın', 'bu kişiyi istemiyorum', 'rahatsız ediyor', 'mesaj atamasın',
    'numarayı engelle', 'kara liste', 'kullanıcıyı engelle', 'memnu', 'müsaade yok',
    'bu bölgeye gönderilmiyor', 'satışa kapalı', 'erişim yok', 'geçersiz', 'uygulanamaz',
    'sigara içilmez', 'yasak', 'yasaklı', 'girilmez', 'üstü çizili daire', 'yapılamaz', 'izin yok',
    'engelle', 'engellendi', 'giremezsin', 'kullanılamaz', 'yasak işareti', 'kısıtlandı', 'banla',
    'kırmızı çizgili yuvarlak',
  ],
};

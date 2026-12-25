export const about = {
  name: { en: 'Account verified', tr: 'Hesap doğrulandı' },
  topic: 'Account and security',
  sectors: ['core'],
  words: { en: ['verified user'], tr: ['onaylı üye', 'doğrulanmış hesap'] },
  aliases: {
    sfSymbols: ['person.badge.checkmark', 'person.crop.circle.badge.checkmark'],
    lucide: ['user-check'],
  },
};

export const mark = { base: 'account', sign: 'check' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'account verified', 'verified user', 'verified account', 'user with checkmark',
    'verified profile', 'approved member', 'identity confirmed', 'trusted user', 'account approved',
    'registration complete', 'verified member', 'person check', 'im a member now', 'blue tick',
    'real person', 'welcome aboard', 'account is active', 'friend accepted', 'following',
    'not a fake', 'official account', 'id accepted', 'signup succeeded', 'authorized user',
  ],
  tr: [
    'hesap doğrulandı', 'doğrulanmış hesap', 'onaylı üye', 'onaylı hesap', 'tikli kullanıcı',
    'kimlik doğrulandı', 'üyelik onaylandı', 'doğrulanmış kullanıcı', 'onaylı profil',
    'gerçek kişi', 'kayıt tamamlandı', 'hesabım onaylandı', 'güvenilir üye', 'tikli profil',
    'artık üyeyim', 'üye oldum', 'kaydım alındı', 'hesabım gerçek', 'mavi tik',
    'kimliğim kabul edildi', 'arkadaşlık isteğini kabul et', 'takip ediliyor', 'sahte değil',
    'aramıza hoş geldin', 'tc kimlik onayı', 'hesabınız aktif', 'kullanıcı aktifleştirildi',
    'kişi eklendi', 'resmi hesap', 'yetki verildi',
  ],
};

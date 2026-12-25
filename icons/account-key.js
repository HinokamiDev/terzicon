import { capInset, circle, path, round } from '#draw';

export const about = {
  name: { en: 'Account key', tr: 'Kullanıcı anahtarı' },
  topic: 'Account and security',
  sectors: ['software'],
  words: {
    en: ['key', 'user key', 'user permissions', 'access rights', 'credentials'],
    tr: ['anahtar', 'kullanıcı yetkisi', 'erişim yetkisi', 'yetkilendirme', 'hesap anahtarı'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const bottom = round(22 - half);
  const tooth = round(22 - capInset(p));
  return {
    body: [
      circle(10, 7, 5),
      path(
        [
          [2, 22, 0.5],
          [2, 14, { radius: 6 }],
          [18, 14, { radius: 6 }],
          [18, 22, 0.5],
        ],
        p,
      ),
    ],
    gap: [circle(18.4, 12.8, 5.2), 'M15.6 12V24H24V12z'],
    lines: [
      circle(18.4, 12.8, round(3.4 - half)),
      `M18.4 ${round(16.2 - half)}V${bottom}H${tooth}` +
        (p.simple ? '' : `M18.4 17.6H${round(tooth - 1)}`),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'access', 'permissions', 'authentication', 'authorization', 'sign in key', 'roles',
    'grant access', 'person with a key', 'admin rights', 'who has access', 'manage user roles',
    'account owner', 'make someone admin', 'passkey', 'user privileges', 'access management',
    'i dont have permission', 'access denied for me', 'staff access', 'moderator rights',
    'transfer account ownership', 'user access control', 'give an employee access', 'dealer login',
    'privileged user', 'assign a role', 'man and a key', 'delegate access',
  ],
  tr: [
    'giriş yetkisi', 'anahtarlı kullanıcı', 'roller ve izinler', 'erişim ver', 'yetkili kişi',
    'yanında anahtar olan kişi', 'yönetici yetkisi', 'kimlerin erişimi var', 'kullanıcı rolleri',
    'yetki ver', 'yönetici yap', 'hesap sahibi', 'erişim yönetimi', 'geçiş anahtarı',
    'yetkisini al', 'sayfaya girmeye yetkim yok', 'bu işlem için yetkiniz yok',
    'erişimim kısıtlandı', 'bayi girişi', 'adminlik ver', 'moderatör yap',
    'personele yetki tanımla', 'kullanıcı izinleri', 'hesabı başkasına devret', 'insan ve anahtar',
    'yetki seviyesi', 'yetki devri', 'eleman şifresi tanımla', 'özel erişimli üye',
    'vekil kullanıcı',
  ],
};

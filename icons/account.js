import { circle, path } from '#draw';

export const about = {
  name: { en: 'Account', tr: 'Hesap' },
  label: { en: 'Account', tr: 'Hesabım' },
  hint: { en: 'The person’s own account.', tr: 'Kişinin kendi hesabı.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['user', 'profile', 'person', 'avatar', 'my account'],
    tr: [
      'insan',
      'kişi',
      'profil',
      'üye',
      'üyelik',
      'kullanıcı',
      'kişi',
      'hesabım',
      'kullanıcı bilgileri',
      'kişisel bilgiler',
      'bilgilerim',
      'hesap bilgileri',
      'profili düzenle',
    ],
  },
  aliases: { sfSymbols: ['person'] },
};

export function draw(p) {
  return {
    body: [
      circle(12, 7, 5),
      path(
        [
          [3, 22, 0.5],
          [3, 14, { radius: 6 }],
          [21, 14, { radius: 6 }],
          [21, 22, 0.5],
        ],
        p,
      ),
    ],
  };
}

export const options = { notification: true };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  bust: {
    name: { en: 'Account, bust', tr: 'Hesap, büst' },
    words: { en: ['user outline'], tr: ['büst'] },
    draw,
  },
  circle: {
    name: { en: 'Account, circle', tr: 'Hesap, daire' },
    words: { en: ['user circle'], tr: ['daire içinde kişi', 'avatar circle'] },
    draw: () => ({
      body: [circle(12, 12, 10)],
      dots: [circle(12, 9.2, 3.1), 'M5.9 17.5A6.9 6.9 0 0 1 18.1 17.5A8.2 8.2 0 0 1 5.9 17.5z'],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'account', 'my account', 'profile', 'user', 'person', 'avatar', 'user profile', 'member',
    'membership', 'personal details', 'my profile', 'account settings page', 'user silhouette',
    'my page', 'about me', 'change my name', 'update my details', 'personal area',
    'little person shape', 'my info', 'customer portal', 'head and shoulders', 'edit my email',
    'single person', 'who am i logged as',
  ],
  tr: [
    'hesap', 'hesabım', 'profil', 'profilim', 'kullanıcı', 'üyelik', 'üye', 'kişi', 'insan silueti',
    'kafa ve omuz', 'bilgilerim', 'kişisel bilgilerim', 'hesap bilgileri', 'üyelik bilgilerim',
    'hesabıma bakmak istiyorum', 'benim sayfam', 'adımı değiştirmek istiyorum',
    'telefon numaramı güncelle', 'ayarlarım nerede', 'kendi alanım', 'adres bilgimi düzelt',
    'kimim ben', 'müşteri paneli', 'üye sayfası', 'bana ait bölüm', 'kişisel sayfa', 'adam şekli',
    'vesikalık gibi resim', 'tek kişi', 'isim soyisim değiştir', 'müşteri bilgileri',
  ],
};

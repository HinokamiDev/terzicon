import { circle, cog } from '#draw';

export const about = {
  name: { en: 'Cookie settings', tr: 'Çerez ayarı' },
  topic: 'Account and security',
  sectors: ['shopping', 'software'],
  words: {
    en: ['cookie preferences', 'cookie consent', 'manage cookies', 'privacy choices'],
    tr: ['çerez tercihleri', 'çerez yönetimi', 'çerez izni', 'çerez onayı'],
  },
};

/** The bitten cookie of the cookie icon with a gear in front of it. */
export function draw(p) {
  return {
    body: [
      'M12.6 2A10 10 0 1 0 22 11.4A3.6 3.6 0 0 1 17.6 8.4A3.4 3.4 0 0 1 14 5.4A3.6 3.6 0 0 1 12.6 2z',
    ],
    dots: p.simple ? [circle(8.4, 10.4, 1.5)] : [circle(9, 8.4, 1.3), circle(7.4, 13.6, 1.3)],
    // The second part takes away the thin end of the bite above the gear.
    gap: [circle(17, 17, 6.4), 'M16.9 8.2V17H24V8.2z'],
    solid: [cog(p, 17, 17, 5) + circle(17, 17, 1.7)],
  };
}

export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cookie settings', 'cookie preferences', 'manage cookies', 'change my cookie choices',
    'cookie consent', 'reject cookies', 'accept only necessary', 'gdpr settings',
    'tracking preferences', 'turn off tracking', 'privacy choices', 'cookie banner',
    'which cookies are used', 'customize cookies', 'withdraw consent', 'cookie with gear',
    'stop following me around', 'i accepted by mistake', 'reopen the cookie popup',
    'marketing cookies', 'analytics cookies', 'functional cookies', 'opt out of tracking',
    'biscuit with a cog', 'consent manager', 'do not sell my data', 'cookie policy',
    'accept all or reject',
  ],
  tr: [
    'çerez ayarı', 'çerez ayarları', 'çerez tercihleri', 'çerezleri yönet', 'çerezleri reddet',
    'sadece zorunlu çerezler', 'çerez izni', 'çerez onayımı değiştir', 'kvkk tercihleri',
    'takibi kapat', 'çerezleri özelleştir', 'çerez paneli', 'gizlilik tercihleri',
    'çerez bildirimi', 'izni geri çek', 'hangi çerezler var', 'dişlili kurabiye',
    'bu çerez penceresi nereden açılır', 'çerezlere yanlışlıkla izin verdim',
    'beni takip etmesinler', 'reklam çerezlerini kapat', 'analitik çerezler', 'pazarlama çerezleri',
    'kuki ayarları', 'kukileri kapat', 'cookie ayarı', 'tanımlama bilgisi ayarı', 'çarklı bisküvi',
    'kurabiyenin yanında çark', 'tümünü kabul et', 'çerez politikası', 'işlevsel çerezler',
    'rıza yönetimi',
  ],
};

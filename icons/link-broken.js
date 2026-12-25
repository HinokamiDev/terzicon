import { round } from '#draw';

export const about = {
  name: { en: 'Link broken', tr: 'Kopuk bağlantı' },
  topic: 'Contact',
  sectors: ['software'],
  words: {
    en: ['broken link', 'unlink', 'dead link', 'broken chain', 'remove link'],
    tr: ['kırık bağlantı', 'bağlantıyı kaldır', 'kopuk zincir', 'ölü bağlantı'],
  },
};

export function draw() {
  // Two rays on each side fly off the place where the bar of the link was.
  const ray = (degrees) => {
    const cos = Math.cos((degrees * Math.PI) / 180);
    const sin = Math.sin((degrees * Math.PI) / 180);
    return `M${round(12 + 6.6 * cos)} ${round(12 + 6.6 * sin)}L${round(12 + 9 * cos)} ${round(12 + 9 * sin)}`;
  };
  return {
    lines: [
      'M11.9 7L14.7 4.2A3.6 3.6 0 0 1 19.8 9.3L17 12.1',
      'M12.1 17L9.3 19.8A3.6 3.6 0 0 1 4.2 14.7L7 11.9',
      [30, 60, 210, 240].map(ray).join(''),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'link not working', 'link expired', 'this link is dead', 'disconnect accounts', 'detach',
    'chain came apart', 'separated chain', 'url doesnt open', 'remove hyperlink', 'broken url',
    'unlink account', 'cut the connection', 'link is no longer valid', 'snapped chain', 'bad link',
    '404', 'page not found link', 'clicked and nothing happened', 'linkrot', 'broken link report',
    'revoke access link', 'two chain halves', 'disconnect social account',
    'make it plain text again', 'unchain', 'old address goes nowhere', 'separate linked items',
  ],
  tr: [
    'bağlantı çalışmıyor', 'link açılmıyor', 'linkin süresi dolmuş', 'bağlantı geçersiz',
    'linki kaldır', 'hesap bağlantısını kaldır', 'hesapları ayır', 'zincir kopmuş', 'kopan zincir',
    'kırık link', 'ölü link', 'bağı kopar', 'ilişkisini kes', 'link bozuk', 'iki parçayı ayır',
    'bağlantısını çöz', 'yanlış link', 'sayfa bulunamadı linki', 'dört yüz dört hatası',
    'tıklıyorum bir şey olmuyor', 'kopmuş halka', 'zincirin halkası ayrılmış', 'bozuk url',
    'linki sil', 'sosyal medya hesabını ayır', 'metinden linki çıkar', 'attığın adres boş çıkıyor',
    'köprüyü kaldır', 'açılmayan adres', 'kırık link raporu',
  ],
};

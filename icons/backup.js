import { ellipse, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Backup', tr: 'Yedekleme' },
  topic: 'Software and work',
  sectors: ['software', 'electronics'],
  words: {
    en: ['back up', 'restore', 'data backup', 'recovery'],
    tr: ['yedek', 'yedek al', 'yedekten dön', 'geri yükle'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const radius = 9.8 - half;
  const at = (degrees) =>
    `${round(12 + radius * Math.cos((degrees * Math.PI) / 180))} ${round(12 + radius * Math.sin((degrees * Math.PI) / 180))}`;
  return {
    // The arrow of `history` around the database that comes back.
    lines: [
      `M${at(-150)}A${radius} ${radius} 0 1 1 ${at(165)}`,
      line(
        [
          [2.2 + half, 3.2],
          [2.2 + half, 7.8],
          [7, 7.8],
        ],
        noRadius(p),
      ),
    ],
    solid: [
      ellipse(3.8, 1.6, 0, 12.8, 9.2),
      'M9 11.3C9.7 12.4 11 12.8 12.8 12.8S15.9 12.4 16.6 11.3V15.2C16.6 16.4 14.9 17.1 12.8 17.1S9 16.4 9 15.2z',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'backup and restore', 'restore from backup', 'save a copy', 'safety copy', 'recover my data',
    'lost my data', 'last backup', 'automatic backup', 'daily backup', 'roll back',
    'arrow around a database', 'disaster recovery', 'bring back old version', 'restore point',
    'backup settings', 'copy of everything', 'undo data loss', 'computer crashed',
    'phone stolen lost photos', 'just in case copy', 'ransomware', 'move to new phone',
    'external hard drive copy', 'snapshot', 'cloud backup', 'restore deleted files', 'backup plan',
    'spare copy', 'database dump',
  ],
  tr: [
    'yedekle', 'yedekleme ve geri yükleme', 'yedekten geri yükle', 'kopyasını sakla',
    'güvenlik kopyası', 'verilerimi kurtar', 'verilerim silindi', 'son yedek', 'otomatik yedekleme',
    'günlük yedek', 'eski haline döndür', 'geri yükleme noktası', 'yedekleme ayarları',
    'her şeyin kopyası', 'veri kurtarma', 'telefonu yedekle', 'etrafında ok olan silindir',
    'bilgisayarım çöktü', 'telefonum çalındı fotoğraflarım gitti', 'fidye yazılımı',
    'harici diske kopyala', 'ne olur ne olmaz', 'bekap', 'yedeksiz kaldım', 'arşivini koru',
    'yeni telefona aktar', 'sigorta gibi kopya', 'bulut yedek', 'veri kaybını önle',
    'silineni geri getir', 'sunucu yedeği', 'veritabanını yedekle', 'imaj al',
  ],
};

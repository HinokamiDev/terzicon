import { circle, cloud, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Cloud sync', tr: 'Bulut eşitleme' },
  topic: 'Software and work',
  sectors: ['software', 'electronics'],
  words: {
    en: ['sync to cloud', 'cloud refresh', 'online sync', 'cloud backup sync'],
    tr: ['bulutla eşitle', 'bulut senkronizasyonu', 'çevrimiçi eşitleme', 'buluta eşitle'],
  },
};

export function draw(p) {
  const [x, y, r] = [16.4, 16.2, 4.2];
  const at = (degrees, from = [x, y], reach = r) => {
    const a = (degrees * Math.PI) / 180;
    return [round(from[0] + reach * Math.cos(a)), round(from[1] + reach * Math.sin(a))];
  };
  const arrow = (turn) => {
    const end = at(turn - 20);
    return [
      `M${at(turn - 158).join(' ')}A${r} ${r} 0 0 1 ${end.join(' ')}`,
      line([at(turn - 74, end, 3), end, at(turn - 168, end, 3)], noRadius(p)),
    ];
  };
  return {
    // The two arrows of `sync` in front of the cloud: inside it they would melt together.
    body: [cloud(11.6, 10.4, 0.95)],
    // The straight cut keeps the edge of the cloud from ending in a splinter.
    gap: [circle(x, y, r + p.weight / 2 + 1.7), 'M19.2 0V24H24V0z'],
    lines: [...arrow(0), ...arrow(180)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cloud with arrows', 'cloud with two arrows', 'syncing with the cloud', 'saving to cloud',
    'cloud drive sync', 'sync photos to cloud', 'files kept online', 'update cloud copy',
    'cloud sync on', 'cloud sync failed', 'automatic cloud sync', 'same files everywhere',
    'online storage sync', 'cloud updating', 'resync cloud', 'keep my photos somewhere online',
    'spinning arrows in a cloud', 'icloud', 'same file home and office',
    'photos wont upload to cloud', 'connect cloud account', 'cloud services', 'remote file access',
    'cloud storage full', 'continue on another computer',
  ],
  tr: [
    'oklu bulut', 'iki oklu bulut', 'bulutla eşitleniyor', 'buluta kaydediliyor',
    'fotoğrafları bulutla eşitle', 'dosyalar internette dursun', 'buluttaki kopyayı güncelle',
    'bulut eşitlemesi açık', 'bulut eşitlenemedi', 'otomatik bulut eşitleme',
    'dosyalarım her yerde olsun', 'bulut güncelleniyor', 'internet deposu eşitleme',
    'buluttan güncelle', 'bulut senkron', 'telefonum kırıldı fotoğraflar dursun',
    'her cihazdan aynı dosyayı göreyim', 'bulutun içinde dönen oklar',
    'bulut etrafında dönen oklar', 'klaud senkron', 'internette yedek dursun',
    'fotoğraflar buluta gitmiyor', 'bulut hesabı bağla', 'ofisle ev aynı dosya',
    'uzaktan dosya erişimi', 'bulut hizmetleri', 'kayıtlarım internete işlensin',
    'bulut deposu doldu',
  ],
};

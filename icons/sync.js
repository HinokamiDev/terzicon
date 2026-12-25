import { line, noRadius, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Sync', tr: 'Eşitleme' },
  topic: 'Software and work',
  sectors: ['software', 'electronics'],
  words: {
    en: ['synchronize', 'synced', 'keep in sync', 'two arrows in a circle'],
    tr: ['senkronizasyon', 'senkronize et', 'eşitle', 'eş zamanla'],
  },
};

export function draw(p) {
  const at = (r, degrees) => {
    const a = (degrees * Math.PI) / 180;
    return [round(12 + r * Math.cos(a)), round(12 + r * Math.sin(a))];
  };
  const [from, end] = [at(8.2, -166), at(8.2, -22)];
  const back = (degrees) => {
    const a = (degrees * Math.PI) / 180;
    return [round(end[0] + 5.2 * Math.cos(a)), round(end[1] + 5.2 * Math.sin(a))];
  };
  const half = [
    `M${from.join(' ')}A8.2 8.2 0 0 1 ${end.join(' ')}`,
    line([back(-72), end, back(-168)], noRadius(p)),
  ];
  return { lines: [...half, ...half.map((data) => rotatePath(data, 180))] };
}

export const options = { accent: 'lines 1 3', maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sync now', 'syncing', 'synchronise', 'sync devices', 'sync contacts', 'sync calendar',
    'same on every device', 'last synced', 'out of sync', 'auto sync', 'two way sync',
    'match both sides', 'two curved arrows', 'update both', 'sync settings', 'pair and sync',
    'keep devices up to date', 'not on my other phone', 'make both phones the same',
    'calendars dont match', 'two arrows chasing each other', 'sync error', 'pair my watch',
    'stock matches the store', 'waiting to sync', 'conflict while syncing',
    'real time update between devices', 'mirror my data',
  ],
  tr: [
    'şimdi eşitle', 'eşitleniyor', 'senkron', 'cihazları eşitle', 'rehberi eşitle',
    'takvimi eşitle', 'her cihazda aynı olsun', 'son eşitleme', 'eşitlenmedi', 'otomatik eşitleme',
    'çift yönlü eşitleme', 'telefonla bilgisayarı eşitle', 'birbirini kovalayan iki ok',
    'iki kavisli ok', 'eşitleme ayarları', 'ikisi de güncel kalsın', 'senkronize oluyor',
    'telefonumdaki tablette yok', 'iki telefon aynı olsun', 'takvimler tutmuyor',
    'birbirinin peşinden dönen oklar', 'daire olan iki ok', 'sinkronize', 'senkronizasyon hatası',
    'eş zamanlı çalışsın', 'saatle telefonu eşle', 'stoklar mağazayla aynı olsun',
    'pazaryeri entegrasyonu', 'eşitleme beklemede', 'veriler güncel değil', 'çakışma var eşitle',
    'entegre et',
  ],
};

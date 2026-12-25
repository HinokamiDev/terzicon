import { capInset, circle, line, maxRadius, round } from '#draw';

export const about = {
  name: { en: 'Logs', tr: 'Kayıt günlüğü' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['log', 'log file', 'event log', 'activity log'],
    tr: ['log', 'log dosyası', 'olay günlüğü', 'işlem kaydı'],
  },
};

export function draw(p) {
  // The frame stays open below: the entries keep running out of it.
  const half = p.weight / 2;
  const foot = 15 - capInset(p);
  const rows = p.simple ? [8.4, 14.4, 20.4] : [7.3, 11.8, 16.3, 20.8];
  return {
    lines: [
      line(
        [
          [2 + half, foot],
          [2 + half, 2 + half],
          [22 - half, 2 + half],
          [22 - half, foot],
        ],
        maxRadius(p, 3),
      ),
      ...rows.map((y, i) => `M10.4 ${y}H${round((i % 2 ? 14.8 : 17.8) - capInset(p))}`),
    ],
    solid: rows.map((y) => circle(6.9, y, 1.2)),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'logs', 'view logs', 'server logs', 'error log', 'system log', 'audit log',
    'what happened when', 'event history', 'live log', 'scrolling lines', 'log viewer',
    'build output', 'access log', 'application logs', 'activity records', 'recent events', 'trace',
    'why did it crash', 'who logged in', 'find out what broke', 'lines with timestamps',
    'captains log', 'debug output', 'console output', 'log management', 'session history',
    'sign in activity', 'deployment log', 'record of everything',
  ],
  tr: [
    'günlük', 'loglar', 'logları göster', 'sunucu kayıtları', 'hata kaydı', 'sistem kaydı',
    'işlem geçmişi', 'olay kayıtları', 'kim ne yapmış', 'erişim kaydı', 'akan satırlar',
    'son olaylar', 'denetim kaydı', 'canlı kayıt', 'uygulama günlüğü', 'kayıtları incele',
    'neler olmuş', 'site neden çöktü', 'ne zaman bozuldu', 'hata nerede çıktı', 'satır satır kayıt',
    'tarih saat yazan satırlar', 'seyir defteri', 'jurnal', 'işlem dökümü', 'giriş çıkış kayıtları',
    'hesabıma kim girdi', 'log kaydı', 'log yönetimi', '5651 kayıtları', 'konsol çıktısı',
    'son girişler', 'sistem ne yapmış',
  ],
};

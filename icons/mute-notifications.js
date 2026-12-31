export const about = {
  name: { en: 'Mute notifications', tr: 'Bildirimi kapat' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['turn off notifications', 'do not disturb', 'unsubscribe alerts'],
    tr: ['sessize al', 'bildirim istemiyorum', 'rahatsız etme'],
  },
  aliases: { sfSymbols: ['bell.slash'], lucide: ['bell-off'] },
};

export const mark = { base: 'notification', sign: 'cross' };

/** The combination that this drawing stands for. */
export const stands = 'notification off';

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'muted bell', 'bell with slash', 'silence alerts', 'stop notifications', 'mute',
    'snooze alerts', 'quiet mode', 'leave me alone', 'no more reminders', 'disable push',
    'notifications off', 'stop buzzing me', 'silent mode', 'mute this thread',
    'turn off alarms bell', 'opt out of alerts', 'i am in a meeting', 'hush', 'stop pinging me',
    'silenced',
  ],
  tr: [
    'bildirimleri kapat', 'çizgili zil', 'üstü çizik çan', 'sessize alınmış', 'zili sustur',
    'uyarı gelmesin', 'sürekli bildirim geliyor', 'telefonum ötmesin', 'rahat bırakın beni',
    'bildirimlerden çık', 'anlık bildirimi durdur', 'uyarıları kapat', 'sessiz mod',
    'toplantıdayım sessiz', 'bildirim ayarını kapalı', 'sesi kesilmiş zil',
    'hatırlatma istemiyorum', 'sustur', 'takibi sessize al', 'haber vermesin artık',
    'bildirim aboneliğini iptal', 'gece ses çıkmasın', 'susturuldu', 'bu konuyu sustur',
    'zil kapalı', 'artık uyarma',
  ],
};

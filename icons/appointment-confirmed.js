export const about = {
  name: { en: 'Appointment confirmed', tr: 'Randevu onaylandı' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: { en: ['booking confirmed'], tr: ['randevunuz alındı', 'onaylı randevu'] },
  aliases: { lucide: ['calendar-check'] },
};

export const mark = { base: 'appointment', sign: 'check' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'appointment confirmed', 'booking confirmed', 'calendar with checkmark',
    'reservation confirmed', 'date confirmed', 'confirmed appointment', 'booked', 'you are booked',
    'event confirmed', 'scheduled successfully', 'booking success', 'slot reserved', 'see you then',
    'we expect you', 'im coming', 'your spot is held', 'date is set', 'all set for that day',
    'that day is available', 'you are registered', 'rsvp yes', 'attending', 'meeting is on',
    'visit confirmed',
  ],
  tr: [
    'randevu onaylandı', 'randevunuz alındı', 'onaylı randevu', 'randevu kesinleşti',
    'tikli takvim', 'rezervasyon onaylandı', 'tarih onaylandı', 'randevum tamam', 'günüm ayrıldı',
    'randevu teyidi', 'onaylanan rezervasyon', 'etkinlik onaylandı', 'yerim ayrıldı',
    'randevu başarılı', 'tamam o gün geliyorum', 'sizi bekliyoruz', 'saatim belli oldu',
    'görüşmek üzere o gün', 'gün kesin', 'kayıt oldum etkinliğe', 'yeriniz hazır',
    'takvimde işaretli gün', 'katılacağım', 'rezervem var', 'o tarih müsait', 'geleceğimi bildir',
    'günü geldi tamamlandı', 'servis randevum alındı', 'buluşma ayarlandı', 'müsait gün',
  ],
};

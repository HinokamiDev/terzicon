export const about = {
  name: { en: 'Appointment canceled', tr: 'Randevu iptali' },
  label: { en: 'Cancel appointment', tr: 'Randevu iptali' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['booking canceled', 'appointment cancelled', 'cancel appointment', 'booking cancelled'],
    tr: ['randevuyu iptal et'],
  },
  aliases: { lucide: ['calendar-x'] },
};

export const mark = { base: 'appointment', sign: 'cross' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cancel appointment', 'booking cancelled', 'appointment cancelled', 'cancel booking',
    'calendar with x', 'cancel reservation', 'cancel event', 'cant make it', 'appointment canceled',
    'unbook', 'date cancelled', 'remove appointment', 'something came up', 'im not coming',
    'that day is full', 'no free slots', 'meeting is off', 'give up my slot', 'closed on this day',
    'event called off', 'not attending', 'rsvp no', 'remove from calendar', 'day unavailable',
  ],
  tr: [
    'randevu iptali', 'randevuyu iptal et', 'iptal edilen randevu', 'çarpılı takvim',
    'rezervasyon iptali', 'randevuya gelemeyeceğim', 'randevumu iptal etmek istiyorum',
    'tarih iptali', 'etkinlik iptali', 'randevu reddedildi', 'rezervasyonu boz', 'gün iptal oldu',
    'randevudan vazgeç', 'iptal edilen rezervasyon', 'o gün işim çıktı', 'gelemiyorum',
    'saatimi başkasına verin', 'o tarih dolu', 'müsait gün yok', 'toplantı olmayacak',
    'buluşmayı ertelemek zorundayım', 'yerimi iptal edin', 'takvimden sil', 'etkinlik yapılmayacak',
    'kapalı günler', 'tatildeyiz', 'katılamayacağım', 'ayırttığım yeri bırakıyorum',
    'randevum düşmüş', 'bu gün hizmet yok',
  ],
};

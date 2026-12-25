import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Handshake', tr: 'Anlaşma' },
  topic: 'Software and work',
  sectors: ['logistics', 'finance', 'software'],
  words: {
    en: ['deal', 'partnership', 'agreement', 'business partner'],
    tr: ['el sıkışma', 'iş ortaklığı', 'iş birliği', 'tokalaşma', 'anlaştık'],
  },
};

export function draw(p) {
  return {
    solid: [
      path(rect(2, 5.4, 3, 10.8), evenRadius(p, 0.6)),
      path(rect(19, 5.4, 3, 10.8), evenRadius(p, 0.6)),
    ],
    lines: [
      'M5 7.4L8.6 6.6L11 7.4',
      'M5 14.6L10.2 19A2.4 2.4 0 0 0 13.4 19L19 14.6',
      'M19 7.4L14.4 6.2L9 10.2A1.9 1.9 0 0 0 11.4 13.2L14 11.6L17.4 14.6',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'handshake', 'agreement', 'deal', 'partnership', 'partners', 'cooperation', 'collaboration',
    'shake hands', 'contract', 'trust', 'become a partner', 'business deal', 'friendship',
    'nice to meet you', 'work with us', 'we shook on it', 'two hands clasped', 'sealed the deal',
    'joint venture', 'partner program', 'settle it', 'mutual understanding', 'our partners',
    'closing a sale', 'terms agreed',
  ],
  tr: [
    'el sıkışma', 'anlaşma', 'tokalaşma', 'iş birliği', 'ortaklık', 'sözleşme', 'uzlaşma',
    'iş ortakları', 'bayilik', 'tanışma', 'anlaştık', 'güven', 'iş ortağı ol', 'toplantı',
    'dostluk', 'el ele verdik', 'elini sıktım', 'pazarlık bitti', 'hayırlı olsun',
    'el sıkışan iki kişi', 'mutabakat', 'memnun oldum', 'aracı buldum', 'birlikte çalışalım',
    'bizimle çalışın', 'işbirlikçi firmalar', 'çözüm ortağımız', 'imzalar atıldı',
    'uzlaştık barıştık', 'referanslarımız', 'protokol',
  ],
};

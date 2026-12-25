import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Shared folder', tr: 'Ortak klasör' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['user folder', 'team folder', 'group folder', 'network folder', 'collaborative folder'],
    tr: ['paylaşılan klasör', 'ekip klasörü', 'ağ klasörü', 'paylaşımlı klasör'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3.6],
          [9.2, 3.6],
          [11.6, 6.6, 0.4],
          [22, 6.6],
          [22, 20.4],
          [2, 20.4],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    dots: [
      circle(8.8, 11.5, 1.65),
      circle(15.2, 11.5, 1.65),
      'M6.1 17A2.7 2.9 0 0 1 11.5 17z',
      'M12.5 17A2.7 2.9 0 0 1 17.9 17z',
    ],
  };
}

export const options = { maxWeight: 2.1, inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'folder with people', 'shared with me', 'share a folder', 'public folder', 'shared drive',
    'our files', 'work together on files', 'give my team access', 'everyone can see it',
    'common folder', 'shared documents', 'invite to folder', 'company files', 'family folder',
    'folder members', 'cant open the shared folder', 'request folder access',
    'wedding photos from everyone', 'client folder', 'project files for the team', 'collaborators',
    'team drive', 'two people on a folder', 'office network share', 'who can see this folder',
    'group files', 'sync with coworkers',
  ],
  tr: [
    'benimle paylaşılanlar', 'klasörü paylaş', 'içinde insanlar olan klasör', 'ekibin dosyaları',
    'ortak dosyalar', 'herkesin gördüğü klasör', 'birlikte çalıştığımız dosyalar', 'şirket klasörü',
    'paylaşılan belgeler', 'klasöre davet et', 'ekip arkadaşlarıma aç', 'aile klasörü',
    'klasör üyeleri', 'ortak sürücü', 'ortak arşiv', 'klasörü göremiyorum izin ver',
    'arkadaşlarla ortak fotoğraflar', 'drive klasörü', 'düğün fotoğraflarını toplayalım',
    'ekipçe kullandığımız dosya yeri', 'iş arkadaşımla dosya paylaşımı', 'müşteri klasörü',
    'proje dosyaları burada', 'iki kişilik klasör', 'imece klasör', 'üstünde kişi olan dosya kabı',
    'paylaşıma açık dizin', 'ofisin ortak alanı', 'share klasörü', 'kimler görebilir klasör',
  ],
};

import { evenRadius, path, rect, rotatePoints } from '#draw';

export const about = {
  name: { en: 'Blocks', tr: 'Bloklar' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['building blocks', 'modules', 'content blocks', 'add block'],
    tr: ['yapı taşları', 'modüller', 'parçalar', 'blok ekle'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(2.8, 13.2, 18.4, 8.8), evenRadius(p, 1.7)),
      path(rotatePoints(rect(9, 2.6, 8.4, 8.4), 11, 13.2, 6.8), evenRadius(p, 1.7)),
    ],
    details: ['M12 13.2V22'],
    cutouts: ['M12 12V23'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'blocks', 'stacked boxes', 'cubes', 'building bricks', 'put the pieces together', 'components',
    'page blocks', 'block editor', 'modular', 'extensions', 'add ons', 'assemble', 'toy blocks',
    'block falling into place', 'ready made sections', 'stack of squares', 'build from pieces',
    'build my own page', 'kids stack these', 'add a section', 'lego like', 'plugins',
    'mix and match parts', 'snap together', 'four squares one apart', 'starter kit pieces',
    'modular system', 'app integrations',
  ],
  tr: [
    'blok', 'üst üste kutular', 'küpler', 'parçaları birleştir', 'bileşenler', 'sayfa blokları',
    'blok düzenleyici', 'modüler', 'eklentiler', 'oyuncak küpler', 'tuğla gibi diz',
    'hazır bölümler', 'içerik bloğu', 'düşen kutu', 'yapı blokları', 'parça parça kur',
    'üst üste diz', 'kendi sayfamı kendim kurayım', 'çocuğun üst üste dizdiği',
    'sayfaya bölüm eklemek', 'lego gibi', 'kare kare parçalar', 'modül ekle', 'blog değil blok',
    'uygulama eklentileri', 'bileşen kitaplığı', 'sürükle yapıştır bölümler', 'inşa et',
    'sistemi parçalardan oluştur',
  ],
};

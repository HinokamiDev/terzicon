import { capInset, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Armchair', tr: 'Berjer' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['single sofa', 'wing chair', 'lounge chair'],
    tr: ['tekli koltuk', 'okuma koltuğu', 'kanatlı koltuk'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 10.6],
          [7.4, 10.6],
          [7.4, 14, 0.4],
          [16.6, 14, 0.4],
          [16.6, 10.6],
          [21.4, 10.6],
          [21.4, 19.4],
          [2.6, 19.4],
        ],
        evenRadius(p, 1.9),
      ),
    ],
    lines: [
      line(
        [
          [5.6, 8.4],
          [5.6, 2 + p.weight / 2, { radius: 4 }],
          [18.4, 2 + p.weight / 2, { radius: 4 }],
          [18.4, 8.4],
        ],
        p,
      ),
      `M6 19.4V${round(22 - capInset(p))}M18 19.4V${round(22 - capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'armchair', 'arm chair', 'easy chair', 'lounge chair', 'recliner', 'single seat sofa',
    'accent chair', 'reading chair', 'wing chair', 'comfy chair', 'interior furniture',
    'club chair', 'grandpas chair', 'seat for one with arms', 'nap in front of tv',
    'curl up with a book', 'fauteuil', 'bergere', 'footstool to match', 'reupholster',
    'waiting room seat', 'upholstered chair', 'therapist chair',
  ],
  tr: [
    'berjer', 'tekli koltuk', 'kollu koltuk', 'tek kişilik koltuk', 'rahat koltuk', 'okuma koltuğu',
    'baba koltuğu', 'dinlenme koltuğu', 'salon berjeri', 'yumuşak koltuk', 'kol dayamalı',
    'mobilya tekli', 'tv koltuğu', 'oturma köşesi', 'ayaklarımı uzatıp oturayım',
    'dedenin oturduğu koltuk', 'iki yanı kollu', 'tek başına oturulan', 'kitap okurken oturulan',
    'tv karşısında uyuklanan', 'berjer koltuk', 'fotöy', 'ayak pufu takımı', 'koltuk kaplama',
    'döşemeci', 'salon takımı', 'bekleme salonu koltuğu',
  ],
};

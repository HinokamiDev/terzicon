import { capInset, circle, ellipse, round } from '#draw';

export const about = {
  name: { en: 'UFO', tr: 'Uçan daire' },
  topic: 'School and science',
  sectors: ['education', 'books'],
  words: {
    en: ['flying saucer', 'alien ship', 'spaceship'],
    tr: ['uçan daire', 'uzaylı gemisi', 'uzay gemisi'],
  },
};

/** Saucer with a dome, a row of lights and a beam. */
export function draw(p) {
  const foot = round(21.6 - capInset(p));
  return {
    body: [
      ellipse(10, 4.4, 0, 12, 11.4),
      'M6.4 9A5.6 5.8 0 0 1 17.6 9C16 10 14 10.4 12 10.4S8 10 6.4 9z',
    ],
    dots: [6.6, 12, 17.4].map((x) => circle(x, x === 12 ? 13 : 11.8, 1)),
    lines: [`M7.6 17.4L6 ${foot}M12 18V${foot}M16.4 17.4L18 ${foot}`],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ufo', 'flying saucer', 'alien ship', 'aliens', 'alien', 'spaceship',
    'unidentified flying object', 'extraterrestrial', 'alien abduction', 'area 51', 'sci fi',
    'science fiction', 'outer space', 'space invaders', 'conspiracy', 'mystery', 'saucer',
    'strange light in the sky', 'disc in the sky', 'abducts cows', 'beam of light', 'x files',
    'dome on a disc', 'martian vehicle', 'roswell crash', '404 page', 'hovering disc',
    'they are here',
  ],
  tr: [
    'ufo', 'uçan daire', 'uzaylı', 'uzaylı gemisi', 'uzay gemisi', 'uzaylılar',
    'tanımlanamayan uçan cisim', 'bilim kurgu', 'dünya dışı', 'uzaylı kaçırması', 'ufo görmek',
    'gökte garip ışık', 'uçan tabak', 'uzaylı istilası', 'gizemli olay', 'komplo teorisi',
    'başka gezegenden gelen', 'yıldızlararası yolcu', 'gökte uçan tabak', 'kubbeli yassı gemi',
    'ışık saçan disk', 'ineği kaçıran', 'ışın huzmesiyle çeken', 'tepsi gibi uçan',
    'ışıklı uçan disk', 'marslıların aracı', '51. bölge', 'x files', 'sayfa bulunamadı 404',
    'uçan disk', 'kimliği belirsiz', 'gökyüzünde görülen cisim',
  ],
};

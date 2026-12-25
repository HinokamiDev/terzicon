import { circle, evenRadius, line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Factory robot', tr: 'Fabrika robotu' },
  topic: 'Software and work',
  sectors: ['logistics', 'automotive', 'electronics'],
  words: {
    en: ['robot arm', 'industrial robot', 'robotic arm', 'automation'],
    tr: ['robot kol', 'robot kolu', 'endüstriyel robot', 'otomasyon'],
  },
};

export function draw(p) {
  return {
    body: [circle(6.6, 16, 2.8), circle(9.2, 5, 2.8)],
    solid: [
      path(
        [
          [3.4, 19.2],
          [9.8, 19.2],
          [11.2, 22, 0.4],
          [2, 22, 0.4],
        ],
        evenRadius(p, 1),
      ),
    ],
    lines: [
      'M7.2 13.4L8.6 7.6',
      'M11.8 5.6L18 7.4V10.4',
      line(
        [
          [15.4, 14.6],
          [15.4, 10.8],
          [20.6, 10.8],
          [20.6, 14.6],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'assembly line', 'production line', 'manufacturing', 'smart factory', 'pick and place',
    'robotics', 'machine with a gripper', 'welding robot', 'mechanical arm', 'industry',
    'automated production', 'factory automation', 'arm that grabs things', 'made by machines',
    'machine tending', 'packing robot', 'replaces workers', 'arm in a car factory', 'cobot',
    'fourth industrial revolution', 'robot with an elbow', 'moves parts around', 'claw arm',
    'conveyor', 'automation solutions', 'mechatronics', 'robots taking jobs', 'six axis',
  ],
  tr: [
    'üretim hattı', 'montaj hattı', 'fabrika otomasyonu', 'akıllı fabrika', 'mekanik kol',
    'kaynak robotu', 'imalat', 'sanayi', 'seri üretim', 'tutucu kol', 'robotik',
    'fabrikada çalışan kol', 'otomatik üretim', 'eklemli kol', 'makineyle üretim',
    'paketleme robotu', 'sanayi robotu', 'insansız üretim', 'işçinin yerine çalışan',
    'bir yerden alıp öbürüne koyan', 'dirsekli makine', 'araba fabrikasındaki kol', 'kıskaçlı kol',
    'makine kolu', 'imalathane', 'dördüncü sanayi devrimi', 'endüstriyel otomasyon', 'kobot',
    'robotlu kaynak', 'otomasyon çözümleri', 'üretim tesisimiz', 'robotlar işimizi alacak',
    'manipülatör', 'montaj robotu',
  ],
};

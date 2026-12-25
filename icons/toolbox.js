import { evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Toolbox', tr: 'Alet çantası' },
  topic: 'Home and electronics',
  sectors: ['home', 'automotive'],
  words: {
    en: ['tool kit', 'repair', 'assembly service', 'handyman'],
    tr: ['takım çantası', 'montaj hizmeti', 'tamir', 'usta'],
  },
  aliases: { sfSymbols: ['wrench.and.screwdriver'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 7.4],
          [19, 7.4],
          [22, 11.6],
          [22, 21],
          [2, 21],
          [2, 11.6],
        ],
        evenRadius(p, 1.7),
      ),
    ],
    lines: [
      line(
        [
          [8, 7.4],
          [8, 3 + p.weight / 2],
          [16, 3 + p.weight / 2],
          [16, 7.4],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: ['M2 13.2H22', 'M7.6 11.4V15.4M16.4 11.4V15.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'toolbox', 'tool box', 'toolkit', 'tools', 'tool chest', 'tool kit', 'repair kit', 'mechanic',
    'maintenance', 'utilities', 'developer tools', 'handyman', 'hardware',
    'something broke at home', 'box a plumber carries', 'where the wrench goes',
    'metal case with a handle', 'socket set', 'spanner set', 'fix it yourself', 'call a handyman',
    'plumber bag', 'garage tools',
  ],
  tr: [
    'alet çantası', 'alet kutusu', 'takım çantası', 'aletler', 'tamir takımı', 'avadanlık',
    'tamirci', 'bakım onarım', 'araçlar', 'takım sandığı', 'kırmızı alet kutusu', 'usta',
    'tamir etmek', 'hırdavat', 'geliştirici araçları', 'evde bir şey bozuldu',
    'ustanın elinde taşıdığı sandık', 'içinde pense tornavida olan', 'saplı demir sandık',
    'çekiç anahtar takımı', 'lokma takımı', 'takım taklavat', 'alet edevat', 'tuls',
    'servis çantası', 'tesisatçı çantası', 'elektrikçi çantası', 'eve usta çağır',
    'kurulum ve montaj', 'araç gereçler', 'nalbur',
  ],
};

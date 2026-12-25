import { circle, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Trailer', tr: 'Römork' },
  topic: 'Vans and cargo',
  sectors: ['automotive'],
  words: { en: ['towing capacity', 'towing'], tr: ['çekme kapasitesi', 'treyler', 'karavan'] },
};

export function draw(p) {
  return {
    body: [path(rect(6, 4.4, 16, 13.2), p)],
    lines: [
      circle(14, 18, 3 - p.weight / 2),
      `M6 15.4H${round(p.roundCaps ? 2 + p.weight / 2 : 2)}`,
      `M${round(2 + p.weight / 2)} 12.8V15.4`,
    ],
    details: p.simple ? [] : ['M6 9.4H22'],
    gap: [circle(14, 18, 4)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'trailer', 'towing', 'tow', 'towing capacity', 'caravan', 'haulage', 'tow bar', 'hitch',
    'pull a trailer', 'utility trailer', 'tow hitch', 'boat trailer', 'can it pull a caravan',
    'attach behind the car', 'carry my boat', 'box on wheels', 'extra load behind', 'horse box',
    'pull heavy things', 'thing towed behind', 'camping trailer', 'hook up to car', 'braked towing',
    'how much can it pull',
  ],
  tr: [
    'römork', 'treyler', 'çekme kapasitesi', 'karavan', 'çekici', 'römork çekme',
    'arkaya takılan kasa', 'çeki demiri', 'tekne çekmek', 'dorse', 'yedekte çekmek',
    'tekerlekli kasa', 'taşıma römorku', 'ne kadar çeker', 'arabanın arkasına takayım',
    'kamp için arkada taşı', 'tekneyi nasıl götürürüm', 'tekerlekli yük kutusu', 'arabaya ek kasa',
    'motosiklet taşımak', 'çeker mi bu araba', 'at arabası gibi arkadan gelen', 'ek yük taşıma',
    'topuz bağlantı', 'frenli çekme', 'karavanı çekebilir mi', 'arkadan sürüklenen',
    'traktör arkası', 'römorka uygun mu', 'kanca ile bağlı kasa',
  ],
};

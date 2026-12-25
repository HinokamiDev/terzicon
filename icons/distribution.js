import { line, maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Distribution', tr: 'Dağıtım' },
  hint: { en: 'The distribution network.', tr: 'Dağıtım ağı.' },
  topic: 'Orders and delivery',
  sectors: ['automotive', 'logistics'],
  words: {
    en: ['network', 'hierarchy'],
    tr: ['dağıtım ağı', 'distribütör', 'organizasyon şeması'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(8.4, 2, 7.2, 6.4, 0.5), p),
      path(rect(2, 15.6, 6.4, 6.4, 0.5), p),
      path(rect(15.6, 15.6, 6.4, 6.4, 0.5), p),
    ],
    lines: [
      line(
        [
          [5.2, 15.6],
          [5.2, 12],
          [18.8, 12],
          [18.8, 15.6],
        ],
        maxRadius(p, 1),
      ),
      'M12 8.4V12',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  boxes: {
    name: { en: 'Distribution, boxes', tr: 'Dağıtım, kutular' },
    words: { en: [], tr: ['dallanan kutular', 'network boxes'] },
    draw,
  },
  globe: {
    name: { en: 'Distribution, globe', tr: 'Dağıtım, küre' },
    words: { en: ['global distribution'], tr: ['küre ve araç', 'dünya geneli dağıtım'] },
    mark: { base: 'language', sign: 'truck' },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'distribution', 'distribution network', 'distributor', 'hierarchy', 'org chart',
    'organization chart', 'tree structure', 'sitemap', 'network', 'branches', 'supply chain',
    'flowchart tree', 'become a distributor', 'who reports to whom', 'from one to many',
    'family tree shape', 'boxes joined by lines', 'wholesale network', 'reaching all regions',
    'company structure', 'branching out', 'parent and child', 'spread out', 'reseller network',
  ],
  tr: [
    'dağıtım', 'dağıtım ağı', 'distribütör', 'organizasyon şeması', 'hiyerarşi', 'ağaç yapısı',
    'bayilik ağı', 'bağlı kutular', 'teşkilat', 'şema', 'alt birimler', 'yapı ağacı',
    'merkezden dallanma', 'tedarik ağı', 'bayiniz olmak istiyorum', 'kim kime bağlı',
    'ürün nereye ulaşıyor', 'tek merkezden her yere', 'soy ağacı gibi', 'üst ast ilişkisi',
    'birimlere bölünme', 'kutudan kutuya çizgi', 'kurum yapısı', 'toptancı ağı', 'yayılım',
    'kollara ayrılmak', 'site haritası', 'müdür ve ekibi', 'şube yapısı', 'merkez ve kolları',
  ],
};

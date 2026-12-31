import { circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Filter off', tr: 'Filtreyi kaldır' },
  topic: 'Search and navigation',
  sectors: ['software', 'shopping'],
  words: {
    en: ['clear filters', 'remove filter', 'reset filters', 'no filter'],
    tr: ['filtreyi temizle', 'filtreleri sıfırla', 'filtresiz göster', 'filtreyi kapat'],
  },
};

/** The combination that this drawing stands for. */
export const stands = 'filter off';

export function draw(p) {
  const half = p.weight / 2;
  const b = p.roundCaps ? 22 - half : 22;
  const r = 3.3;
  // The slash takes the short ends of both lines. The other ends stop before it.
  const c = (half * (p.roundCaps ? 2 : 1.7) + 1.3) * 1.41;
  const near = round(Math.min(7 + c, 15.6 - r + half));
  return {
    lines: [
      `M${near} 7H${15.6 - r + half}M${15.6 + r - half} 7H${b}`,
      `M${24 - near} 17H${round(8.4 + r - half)}M${round(8.4 - r + half)} 17H${24 - b}`,
      p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6',
    ],
    body: [circle(15.6, 7, r), circle(8.4, 17, r)],
    selected: { body: [circle(15.6, 7, 4), circle(8.4, 17, 4)] },
  };
}

function drawFunnel(p) {
  // Never narrower than this, or a hair of the slanted side stays along the slash.
  const d = round(Math.max(2.2, p.weight / 2 + 1.3) * 0.71);
  return {
    body: [
      path(
        [
          [2.2, 3.2],
          [21.8, 3.2],
          [14.7, 12.2, 0.4],
          [14.7, 18.9, 0.4],
          [9.3, 21.8, 0.4],
          [9.3, 12.2, 0.4],
        ],
        evenRadius(p, 1.7),
      ),
    ],
    gap: [`M${1 - d} ${1 + d}L${1 + d} ${1 - d}L${21 + d} ${21 - d}L${21 - d} ${21 + d}z`],
    lines: [p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  funnel: {
    name: { en: 'Filter off, funnel', tr: 'Filtreyi kaldır, huni' },
    words: { en: ['crossed funnel'], tr: ['üstü çizili huni'] },
    draw: drawFunnel,
  },
  sliders: {
    name: { en: 'Filter off, sliders', tr: 'Filtreyi kaldır, sürgü' },
    words: { en: ['crossed sliders'], tr: ['üstü çizili sürgü'] },
    draw,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'clear all filters', 'remove all filters', 'show everything', 'show all products again',
    'too few results', 'undo my filters', 'turn off filtering', 'filter is off', 'unfiltered list',
    'no results with these filters', 'start filtering over', 'back to the full list',
    'filter with a slash', 'drop the criteria', 'delete selected filters',
    'nothing matches my search', 'picked the wrong filter', 'crossed out funnel',
    'funnel with a line', 'take the filters away', 'unfilter', 'disable filter',
    'cancel the size filter', 'widen the results', 'view all items', 'no criteria',
  ],
  tr: [
    'tüm filtreleri temizle', 'filtreleri kaldır', 'seçimleri temizle', 'hepsini göster',
    'bütün ürünler gelsin', 'çok az sonuç çıktı', 'filtreye uygun ürün yok', 'filtre kapalı',
    'filtreleri sil', 'süzmeyi bırak', 'listenin tamamı', 'baştan filtrele', 'çizik filtre',
    'kriterleri kaldır', 'filtresiz liste', 'seçtiğim özellikleri kaldır', 'aradığım ürün çıkmıyor',
    'yanlış filtre seçmişim', 'baştan bakayım hepsine', 'üstü çizili huni', 'hunideki çizgi',
    'beden ve renk seçimini kaldır', 'süzgeci kaldır', 'filitreyi kaldır', 'filtre iptal',
    'filtre yok', 'tüm ürünleri listele', 'daraltmayı kaldır', 'fiyat aralığını sıfırla',
  ],
};

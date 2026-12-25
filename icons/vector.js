import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Vector', tr: 'Vektör' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['bezier curve', 'anchor point', 'path tool'],
    tr: ['bezier eğrisi', 'eğri tutamacı', 'yol aracı'],
  },
};

/** A curve between two points. */
export function draw(p) {
  const soft = evenRadius(p, 1.2);
  return {
    body: [path(rect(2, 15.4, 6.6, 6.6), soft), path(rect(15.4, 2, 6.6, 6.6), soft)],
    lines: ['M7.8 18.9C16.6 18.9 7.4 5.1 16.2 5.1'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'vector graphic', 'vector drawing', 'edit points', 'curve handles', 'curve with handles',
    'edit path', 'node tool', 'curve tool', 'pen tool path', 'svg', 'scalable graphic',
    'vector file', 'illustration tool', 'smooth curve', 'adjust the curve', 'control points',
    'draw a curve', 'convert to vector', 'logo gets blurry when enlarged', 'printer wants my logo',
    'curve with two handles', 'line with square ends', 'eps', 'ai file', 'sharp at any size',
    'trace my logo', 'cutting machine file', 'spline', 'sign maker file', 'line art',
  ],
  tr: [
    'vektörel çizim', 'vektör grafik', 'eğri çiz', 'eğri aracı', 'çapa noktası', 'düğüm noktası',
    'noktaları düzenle', 'yolu düzenle', 'eğri tutamaçları', 'kontrol noktaları', 'svg',
    'ölçeklenebilir çizim', 'vektöre çevir', 'vektörel logo', 'eğriyi ayarla', 'kavis ver',
    'illüstrasyon aracı', 'büyütünce bozulmayan', 'kalem aracı', 'logom büyütünce bozuluyor',
    'afişte bulanık çıktı', 'noktalı eğri çizgi', 'iki ucunda kare olan eğri', 'kulaklı eğri',
    'kavisli çizgi ve tutamaklar', 'vektörel dosya', 'illustrator dosyası', 'matbaa logoyu istiyor',
    'tabelacıya verilecek dosya', 'kesim makinesi dosyası', 'çizgisel çizim', 'logoyu yeniden çiz',
    'vektörel çeviri hizmeti',
  ],
};

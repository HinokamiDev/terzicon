import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Shredder', tr: 'Evrak imha makinesi' },
  topic: 'Time and documents',
  sectors: ['finance', 'software'],
  words: {
    en: ['paper shredder', 'shred', 'document destruction', 'data destruction'],
    tr: ['evrak imha', 'kâğıt öğütücü', 'belge imhası', 'veri imhası'],
  },
};

export function draw(p) {
  const c = capInset(p);
  // The sheet keeps its width below the slot, but only as strips of uneven length.
  const left = 5 + p.weight / 2;
  const step = (14 - p.weight) / 3;
  const strips = [20.4, 22, 19.4, 21.4].map(
    (end, i) => `M${round(left + step * i)} ${round(13.8 + c)}V${round(end - c)}`,
  );
  return {
    body: [path(rect(5, 2, 14, 9.6), evenRadius(p, 1))],
    details: [p.simple ? 'M10 6.6H14' : 'M9.4 6.2H14.6'],
    lines: [strips.join('')],
    solid: [path(rect(2, 9.8, 20, 2.6), evenRadius(p, 1.2))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'destroy documents', 'confidential waste', 'shredding', 'office machine', 'dispose securely',
    'cross cut', 'wipe documents', 'cut paper into strips', 'permanently erase', 'secure disposal',
    'get rid of old papers', 'privacy at work', 'erase my data', 'strip cut', 'sensitive documents',
    'old invoices', 'machine that eats paper', 'paper strips', 'destroy the evidence',
    'bank statements to destroy', 'file shredding service', 'right to be forgotten',
    'delete securely', 'cut up documents', 'tear to pieces', 'gdpr erasure', 'unrecoverable',
    'document disposal',
  ],
  tr: [
    'kağıt öğütücü', 'imha makinesi', 'belge parçalama', 'kağıt kesme makinesi', 'gizli evrak',
    'parçala', 'şerit şerit kesmek', 'kalıcı olarak yok et', 'ofis makinesi', 'belgeyi imha et',
    'kimse okuyamasın', 'arşiv temizliği', 'eski faturalar', 'kişisel verileri imha',
    'geri getirilemez', 'kağıdı şerit yapan', 'verilerimi yok et', 'eski evraklardan kurtulmak',
    'banka ekstresini çöpe atmasam', 'kağıdı lime lime eden', 'kağıt yiyen makine',
    'içinden şerit çıkan kutu', 'kırpıntı makinesi', 'kağıt kıyma makinesi', 'şıredır',
    'kağıt parçalayıcı', 'evrak kırpma', 'delilleri yok et', 'güvenli silme', 'unutulma hakkı',
    'kırpılmış kağıt', 'evrak imha hizmeti',
  ],
};

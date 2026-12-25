import { line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Broken screen', tr: 'Ekran kırılması' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: { en: ['cracked screen', 'damage'], tr: ['kırık ekran', 'kırık'] },
};

export function draw(p) {
  return {
    body: [path(rect(5, 2, 14, 20), p)],
    details: [
      line(
        [
          [13.4, 2],
          [10, 8.4],
          [14, 11.4],
          [10.6, 15.4],
        ],
        noRadius(p),
      ) + (p.simple ? '' : 'M14 11.4L19 9.4'),
    ],
    cutouts: [
      line(
        [
          [14, 0.6],
          [10, 8.4],
          [14, 11.4],
          [10.6, 15.4],
        ],
        noRadius(p),
      ) + 'M14 11.4L21 8.6',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'broken screen', 'cracked screen', 'cracked phone', 'screen damage', 'broken glass',
    'i dropped my phone', 'screen repair', 'accidental damage', 'shattered screen', 'crack',
    'damaged device', 'screen protection plan', 'dropped it on the floor', 'touch not working',
    'smashed', 'spider web glass', 'glass replacement cost', 'fix my display', 'fell and broke',
    'scratched display', 'insure my phone screen', 'split glass', 'drop damage', 'front glass gone',
  ],
  tr: [
    'ekran kırılması', 'kırık ekran', 'ekran çatlağı', 'çatlak', 'telefon kırıldı',
    'ekranım kırıldı', 'kırık', 'camı çatladı', 'ekran hasarı', 'cihaz hasarı', 'düşürdüm kırıldı',
    'ekran değişimi', 'çatlak telefon', 'kırılma teminatı', 'telefonum yere düştü',
    'dokunmatik çalışmıyor', 'camı tuzla buz', 'örümcek ağı gibi oldu', 'ön cam gitti',
    'ekran tamiri kaç para', 'tablet camı kırık', 'düşme hasarı', 'ekran sigortası',
    'kırılan ekran için ödeme', 'parçalandı', 'görüntü gitti', 'kaza ile zarar',
    'cihazıma bir şey olursa', 'yarık', 'ekranda çizik var',
  ],
};

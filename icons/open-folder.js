import { evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Open folder', tr: 'Açık klasör' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['folder open', 'browse files', 'open directory', 'opened folder'],
    tr: ['klasörü aç', 'dosyalara göz at', 'açılmış klasör', 'dizini aç'],
  },
};

export function draw(p) {
  const top = round(10.4 + p.weight / 2);
  const flap = (points) => line(points, evenRadius(p, 1.4));
  return {
    // One outline for both parts, so that the front and the back share a clean corner.
    body: [
      path(
        [
          [2, 3.6],
          [9.2, 3.6],
          [11.6, 6.6, 0.4],
          [19.2, 6.6],
          [19.2, 10.4, 0],
          [22.6, 10.4, 0.6],
          [18.8, 20.4],
          [2, 20.4],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    details: [
      flap([
        [3, 19.6],
        [6.3, top],
        [21, top],
      ]),
    ],
    cutouts: [
      flap([
        [2, 22.4],
        [6.3, top - 0.4],
        [25, top - 0.4],
      ]),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'open file', 'choose a file', 'browse', 'pick from my computer', 'look inside the folder',
    'show in folder', 'file explorer', 'file manager', 'expanded folder', 'folder contents',
    'current folder', 'view files', 'open project', 'where is it saved',
    'folder with a lifted cover', 'load from disk', 'cannot find my download',
    'where did my file go', 'yellow folder open', 'open file location', 'manila folder',
    'go through the files', 'finder', 'project files', 'unfold the folder', 'selected folder',
    'reveal in finder',
  ],
  tr: [
    'dosya aç', 'dosya seç', 'gözat', 'bilgisayarımdan seç', 'klasörün içine bak',
    'klasörde göster', 'dosya gezgini', 'dosya yöneticisi', 'klasör içeriği', 'bulunduğum klasör',
    'dosyaları gör', 'projeyi aç', 'nereye kaydedildi', 'kapağı açık klasör', 'içindekileri göster',
    'diskten yükle', 'açık dosya', 'indirdiğim şeyi bulamıyorum', 'dosyam nereye gitti',
    'dosyaları karıştır', 'kapağı kalkmış dosya', 'sarı dosya açık', 'içi görünen klasör',
    'karton dosya', 'evrak dosyasını açmak', 'folder aç', 'foldır', 'dosya konumunu aç',
    'seçili klasör', 'proje dosyaları', 'evraklarıma bak', 'dosyalarımı göster',
  ],
};

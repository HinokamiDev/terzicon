import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Camera off', tr: 'Kamera kapalı' },
  topic: 'Sound and video',
  sectors: ['software', 'electronics', 'travel'],
  words: {
    en: ['no photos', 'photography not allowed', 'disable camera', 'crossed out camera'],
    tr: [
      'fotoğraf çekmek yasak',
      'kamerayı devre dışı bırak',
      'üstü çizili fotoğraf makinesi',
      'fotoğraf çekilmez',
    ],
  },
};

/** The combination that this drawing stands for. */
export const stands = 'camera off';

export function draw(p) {
  const half = p.weight / 2;
  const d = round((half + 1.3) * 0.71);
  // What the slash leaves of the lens: the arc on its lower left.
  const turn = Math.acos((half * (p.roundCaps ? 2 : 1.7) + 1.3 - 0.71) / 3.9);
  const at = (angle) => `${round(12 + 3.9 * Math.cos(angle))} ${round(13 + 3.9 * Math.sin(angle))}`;
  const middle = Math.PI * 0.75;
  return {
    body: [
      path(
        [
          [2, 6.4],
          [7, 6.4, 0.3],
          [8.8, 3.4, 0.6],
          [15.2, 3.4, 0.6],
          [17, 6.4, 0.3],
          [22, 6.4],
          [22, 20.4],
          [2, 20.4],
        ],
        p,
      ),
    ],
    details: [`M${at(middle - turn)}A3.9 3.9 0 0 1 ${at(middle + turn)}`],
    gap: [`M${3 - d} ${3 + d}L${3 + d} ${3 - d}L${21 + d} ${21 - d}L${21 - d} ${21 + d}z`],
    lines: [p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6'],
    selected: { details: null, holes: [circle(12, 13, 3.6)] },
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'no photography', 'no pictures allowed', 'do not take photos', 'camera blocked',
    'camera access denied', 'camera not available', 'camera permission', 'camera with a slash',
    'photos are forbidden here', 'no cameras in the museum', 'put your camera away',
    'camera disabled', 'cant take a photo', 'no flash photography', 'camera not found',
    'dont take my picture', 'camera wont open', 'my camera is broken', 'line through a camera',
    'no snapping', 'phones down please', 'unplugged wedding', 'gallery rules', 'no filming sign',
    'camera shy', 'enable camera access', 'no selfies',
  ],
  tr: [
    'fotoğraf yasak', 'burada fotoğraf çekmeyin', 'çekim yasak', 'flaş kullanmayın',
    'müzede fotoğraf çekilmez', 'kamera izni yok', 'kameraya erişilemiyor', 'kamera izni verilmedi',
    'kamera engellendi', 'kamera bulunamadı', 'çizik fotoğraf makinesi', 'kamera devre dışı',
    'fotoğraf çekemiyorum', 'makineyi kaldırın', 'görüntü almak yasak', 'kamerayı engelle',
    'resmimi çekme', 'çekilmek istemiyorum', 'kamera açılmıyor', 'kameram bozuldu',
    'üstüne çizgi çekilmiş makine', 'telefonla çekim yapmayın', 'foto yasak',
    'çekim yapılmaz levhası', 'düğünde telefonsuz tören', 'sergide çekim yok',
    'ziyaretçi kuralları çekim', 'mahremiyet için kamera kapalı', 'kamera erişimini aç',
    'poz vermem', 'görüntü alınamaz',
  ],
};

import { around, circle, round } from '#draw';

export const about = {
  name: { en: 'Aperture', tr: 'Diyafram' },
  topic: 'Sound and video',
  sectors: ['electronics', 'software'],
  words: {
    en: ['iris', 'shutter', 'f stop'],
    tr: ['objektif diyaframı', 'diyafram açıklığı', 'f değeri'],
  },
};

/** Six blades; every edge of the opening runs on to the ring. */
export function draw() {
  const corner = around(6, (a) => [12 + 4.4 * Math.cos(a), 12 + 4.4 * Math.sin(a)]);
  const blades = corner.map(([x, y], i) => {
    const [nx, ny] = corner[(i + 1) % 6];
    return `M${round(x)} ${round(y)}L${round(x + (nx - x) * 2.9)} ${round(y + (ny - y) * 2.9)}`;
  });
  return { body: [circle(12, 12, 10)], details: blades };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'aperture', 'shutter', 'iris', 'diaphragm', 'photography', 'f stop', 'f number', 'camera lens',
    'exposure', 'depth of field', 'lens opening', 'photo studio', 'shutter blades',
    'blurred background', 'camera settings', 'wide open', 'manual mode', 'let in more light',
    'photographer', 'photo too dark', 'photo too bright', 'bokeh', 'blades inside a lens',
    'hole in the lens', 'spiral of blades', 'photography services', 'portrait shoot', 'lens blades',
    'light coming in', 'fstop setting', 'camera iris',
  ],
  tr: [
    'diyafram', 'objektif diyaframı', 'diyafram açıklığı', 'f değeri', 'deklanşör', 'enstantane',
    'objektif', 'kamera merceği', 'fotoğrafçılık', 'alan derinliği', 'altıgen perde', 'çekim ayarı',
    'fotoğraf stüdyosu', 'ışık açıklığı', 'pozlama', 'arka planı bulanık', 'kamera ayarları',
    'elle çekim ayarı', 'fotoğrafçı', 'fotoğraf karanlık çıktı', 'fotoğraf çok parlak çıktı',
    'arkası flu olsun', 'içe kapanan bıçaklar', 'merceğin içindeki delik', 'göz bebeği gibi açılan',
    'dönerek kapanan kapak', 'fotoğraf makinesinin içi', 'apertür', 'diyafram bıçakları',
    'stop değeri', 'düğün fotoğrafçısı', 'çekim hizmeti', 'portre çekimi', 'lens ayarı',
  ],
};

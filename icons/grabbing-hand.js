import { round } from '#draw';

export const about = {
  name: { en: 'Grabbing hand', tr: 'Tutan el' },
  topic: 'Search and navigation',
  sectors: ['software'],
  words: {
    en: ['grab', 'closed hand', 'drag cursor'],
    tr: ['kavrayan el', 'kapalı el', 'sürükleme imleci'],
  },
};

const FIST =
  'M6 9.2V7.6A2 2 0 0 1 10 7.2V6.4A2 2 0 0 1 14 6.2V6.6A2 2 0 0 1 18 6.6V8.4A2 2 0 0 1 22 8.4V13.6C22 16.4 20.3 17 20.2 18.8C20.1 20.2 19.2 20.8 17.8 20.8H10.4C9 20.8 8.2 20.2 7.6 19C6.4 16.6 2 15.6 2 11.8C2 10 3.6 8.8 6 9.2z';

/** The hand of the sign language icon, closed around something. */
export function draw(p) {
  const half = p.weight / 2;
  // Neighboring fingers share one line, so that there is air inside each of them.
  const pitch = (16 - p.weight) / 4;
  const wall = (i) => round(6 + half + pitch * i);
  const r = round(pitch / 2);
  const tops = [5.4, 4.2, 4.6, 6.4].map((top) => round(top + half + r));
  const fingers = tops.map(
    (top, i) => `M${wall(i)} ${i ? 10.6 : 12.4}V${top}A${r} ${r} 0 0 1 ${wall(i + 1)} ${top}V10.6`,
  );
  const bottom = round(20.8 - half);
  const left = round(2 + half);
  const palm =
    `M${wall(4)} 10V13.6C${wall(4)} 15.8 19.3 16.6 19.2 18.6C19.1 19.4 18.6 ${bottom} 17.8 ${bottom}H10.4` +
    `C9.4 ${bottom} 8.9 19.4 8.5 18.6C7.3 16.2 ${left} 15 ${left} 11.8C${left} 10.4 4.6 9.6 ${wall(0)} 10`;
  return {
    lines: [fingers.join('') + palm],
    selected: {
      body: [FIST],
      details: ['M10 8.2V11.4M14 8.2V11.4M18 9.8V11.4'],
      lines: null,
    },
  };
}

export const options = { maxWeight: 1.9, tintOutline: () => [FIST] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'grabbing hand', 'grab', 'grabbing', 'closed hand', 'hand cursor', 'drag', 'drag and drop',
    'drag to move', 'pan the map', 'hold and drag', 'move the canvas', 'hand tool', 'pan tool',
    'fist', 'clenched hand', 'grip', 'hold on', 'catch', 'pull the page', 'fingers curled in',
    'snatch', 'clutch', 'grasp', 'seize', 'click and hold to move', 'move around the board',
    'dont let go', 'spacebar drag', 'pull it over here', 'panning',
  ],
  tr: [
    'tutan el', 'kavrayan el', 'kapalı el', 'tutmak', 'yakalamak', 'kavramak', 'sürükle',
    'sürükle bırak', 'basılı tutup sürükle', 'el imleci', 'el aracı', 'haritayı kaydır',
    'sayfayı tutup kaydır', 'tuvali kaydır', 'tut ve taşı', 'yumruk', 'sıkılı el', 'avucunu kapat',
    'elinde tut', 'el ile çekip götür', 'avuçla kavra', 'bırakma tut', 'kapanmış parmaklar',
    'taşımak için yakala', 'sayfa elimle kaymıyor', 'basılı tutup çek', 'yakala bırak',
    'kapanan avuç içi', 'kapıp almak', 'sıkıca tut', 'elle gezdir', 'sarılıp tutan parmaklar',
  ],
};

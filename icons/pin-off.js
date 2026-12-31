import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Pin off', tr: 'Sabitlemeyi kaldır' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: {
    en: ['unpin', 'remove pin', 'crossed out pushpin', 'no longer pinned'],
    tr: ['sabitlemeyi bırak', 'iğneyi çıkar', 'üstü çizili raptiye', 'baştan kaldır'],
  },
};

/** The combination that this drawing stands for. */
export const stands = 'pin off';

export function draw(p) {
  const half = p.weight / 2;
  const air = half + 1.3;
  const d = round(air * 0.71);
  const top = round(12.05 + air * 1.41);
  return {
    body: [
      path(
        [
          [7.4, 2],
          [16.6, 2],
          [15.4, 8.8, 0.4],
          [19, 13],
          [19, 15.4],
          [5, 15.4],
          [5, 13],
          [8.6, 8.8, 0.4],
        ],
        evenRadius(p, 1.3),
      ),
    ],
    // The needle ends along the slash.
    solid: [
      `M${12 - half} ${round(Math.max(top - half, 15.4 - p.weight))}L${12 + half} ${round(top + half)}` +
        (p.roundCaps
          ? `V${22 - half}A${half} ${half} 0 0 1 ${12 - half} ${22 - half}z`
          : `V22H${12 - half}z`),
    ],
    gap: [`M${3 - d} ${3 + d}L${3 + d} ${3 - d}L${21 + d} ${21 - d}L${21 - d} ${21 + d}z`],
    lines: [p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'unpin message', 'unpin chat', 'unpin from top', 'unpin tab', 'take the pin out', 'unstick',
    'stop keeping on top', 'remove from top', 'let it scroll away', 'unpin note',
    'pushpin with a slash', 'dont keep this here', 'unpin window', 'not pinned', 'stuck at the top',
    'thumbtack crossed out', 'unpin post from profile', 'remove from taskbar',
    'take down from board', 'unfix', 'release from top', 'pin removed', 'stop pinning',
    'detach the note', 'no pushpin', 'unpin comment',
  ],
  tr: [
    'sabitlenmiş mesajı kaldır', 'sohbeti sabitten çıkar', 'sabitten kaldır', 'üstten kaldır',
    'iğneyi sök', 'raptiyeyi çıkar', 'artık en üstte durmasın', 'başa tutturmayı bırak',
    'sekmeyi sabitten çıkar', 'notu yerinden sök', 'çizik raptiye', 'çizik toplu iğne',
    'sabit kalmasın', 'pencereyi serbest bırak', 'sabitlenenlerden çıkar',
    'bu mesaj hep üstte duruyor', 'panodan indir', 'mantar pano iğnesi iptal', 'yapışıp kalmasın',
    'pini kaldır', 'öne çıkandan çıkar', 'gönderiyi profilin başından al', 'raptiye iptal',
    'görev çubuğundan çıkar', 'haritadaki pini sil', 'listenin tepesinden indir',
    'tutturmayı iptal et', 'çivisini sök', 'yeri değişebilsin',
  ],
};

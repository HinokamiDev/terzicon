import { maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Video off', tr: 'Video kapalı' },
  topic: 'Sound and video',
  sectors: ['software', 'electronics'],
  words: {
    en: ['stop video', 'turn off video', 'camera off in a call', 'crossed out video camera'],
    tr: ['videoyu kapat', 'görüntüyü kapat', 'kamerasız katıl', 'üstü çizili video kamera'],
  },
};

/** The combination that this drawing stands for. */
export const stands = 'video off';

export function draw(p) {
  const d = round((p.weight / 2 + 1.3) * 0.71);
  return {
    body: [path(rect(2, 5.4, 13.6, 13.2), p)],
    solid: [
      path(
        [
          [17.2, 10.4, 0.3],
          [22, 7, 0.4],
          [22, 17, 0.4],
          [17.2, 13.6, 0.3],
        ],
        maxRadius(p, 1.6),
      ),
    ],
    gap: [`M${3 - d} ${3 + d}L${3 + d} ${3 - d}L${21 + d} ${21 - d}L${21 - d} ${21 + d}z`],
    lines: [p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stop my video', 'turn my camera off', 'hide my face', 'join without video', 'audio only call',
    'they cant see me', 'video is off', 'webcam off', 'disable webcam',
    'video paused by participant', 'video camera with a slash', 'no video',
    'im not dressed for this', 'video call without picture', 'dont show me', 'no recording allowed',
    'in pajamas on a call', 'zoom camera off', 'bad hair day call', 'black square in meeting',
    'slow internet turn off video', 'cant see the other person', 'camera shy', 'stop filming me',
    'video unavailable', 'no filming', 'voice only meeting', 'stop sharing my camera',
  ],
  tr: [
    'görüntümü kapat', 'kameramı kapat', 'beni görmesinler', 'toplantıya kamerasız gir',
    'sadece sesle katıl', 'görüntüsüz görüşme', 'web kamerasını kapat', 'görüntü yok',
    'videom kapalı', 'yüzümü gösterme', 'çizik video kamera', 'karşı taraf görüntüsünü kapattı',
    'saçım başım dağınık', 'görüntü gitmesin', 'video çekmek yasak', 'kamera kaydı yok',
    'görüntülü değil sesli', 'pijamayla toplantı', 'kamerasız toplantı', 'zoomda kameramı kapat',
    'üstü çizik kamera', 'kendimi görmek istemiyorum', 'internet yavaş görüntüyü kapat',
    'siyah ekranla katıl', 'yalnızca ses', 'kamera bozuk görüntü gelmiyor',
    'karşıdakini göremiyorum', 'görüntüm donuyor kapat', 'derste kamera açmam',
    'video izni verilmedi', 'görüntü paylaşımını durdur',
  ],
};

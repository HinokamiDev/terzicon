import { path, rect, round } from '#draw';

export const about = {
  name: { en: 'Microphone off', tr: 'Mikrofon kapalı' },
  topic: 'Sound and video',
  sectors: ['software', 'electronics'],
  words: {
    en: ['mic off', 'mute microphone', 'muted mic', 'crossed out microphone'],
    tr: [
      'mikrofonu kapat',
      'sessize alınmış mikrofon',
      'üstü çizili mikrofon',
      'mikrofon sessizde',
    ],
  },
};

/** The combination that this drawing stands for. */
export const stands = 'microphone off';

export function draw(p) {
  const half = p.weight / 2;
  const r = 7 - half;
  const d = round((half + 1.3) * 0.71);
  // The holder ends where the slash passes. `at` is a point on it, in degrees.
  const at = (degrees) =>
    `${round(12 + r * Math.cos((degrees * Math.PI) / 180))} ${round(11 + r * Math.sin((degrees * Math.PI) / 180))}`;
  // It never ends short of the stem.
  const stem = 90 - (p.roundCaps ? 0 : (half / 7) * 57.3);
  const turn = ((half * (p.roundCaps ? 2 : 1.7) + 1.3) / r) * 57.3;
  return {
    body: [path(rect(8, 2, 8, 13, { radius: 4 }), p)],
    gap: [`M${3 - d} ${3 + d}L${3 + d} ${3 - d}L${21 + d} ${21 - d}L${21 - d} ${21 + d}z`],
    lines: [
      `M${5 + half} 11A${round(r)} ${round(r)} 0 0 0 ${at(Math.max(stem, 52 + turn))}M${at(52 - turn)}A${round(r)} ${round(r)} 0 0 0 ${19 - half} 11`,
      `M12 ${round(18 - half)}V${22 - half}M${p.roundCaps ? 8 + half : 8} ${22 - half}H${p.roundCaps ? 16 - half : 16}`,
      p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6',
    ],
  };
}

export const options = { accent: 'lines 4', maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mute me', 'mute myself', 'you are on mute', 'you are muted', 'mic is muted',
    'nobody can hear me', 'turn off mic', 'stop recording voice', 'microphone blocked',
    'no mic access', 'mute participant', 'mute everyone', 'silence my side',
    'microphone with a slash', 'voice input off', 'dont listen to me', 'mic disabled',
    'push to mute', 'they cant hear me', 'can you hear me now', 'dog barking cut my sound',
    'line through a mic', 'mic is broken', 'unmute yourself', 'listen only mode',
    'join without audio', 'phone is listening to me', 'no audio recording', 'hot mic',
    'mic muted by host',
  ],
  tr: [
    'beni sessize al', 'kendini sessize al', 'mikrofonun kapalı', 'sesin kapalı kalmış',
    'kimse beni duymasın', 'mikrofonu sustur', 'toplantıda sessize al', 'herkesi sessize al',
    'katılımcıyı sustur', 'mikrofon izni yok', 'mikrofona erişim engellendi', 'çizik mikrofon',
    'konuşma kapalı', 'sesli giriş kapalı', 'beni dinlemesin', 'mikrofonum açık kalmış',
    'ses gitmesin', 'mikrofon devre dışı', 'söz hakkı yok', 'sesim gitmiyor',
    'beni duyuyor musunuz', 'sesimi kestiler', 'arka ses geliyor kapat',
    'köpek havlıyor sesi kapat', 'üstüne çizgi çekilmiş mikrofon', 'mayk kapalı', 'mikrofon bozuk',
    'mütlemek', 'kaydı ses olmadan yap', 'dinleyici olarak katıl', 'telefon beni dinliyor',
    'ses kaydı alınmaz',
  ],
};

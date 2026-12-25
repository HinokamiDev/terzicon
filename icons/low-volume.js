import { speakerCone } from '#draw';

export const about = {
  name: { en: 'Low volume', tr: 'Kısık ses' },
  topic: 'Sound and video',
  sectors: ['electronics', 'software'],
  words: {
    en: ['volume down', 'quieter', 'turn it down', 'soft sound'],
    tr: ['sesi kıs', 'az ses', 'sesi azalt', 'düşük ses'],
  },
};

/** The speaker stays where it is in the sound icon, so that nothing jumps when the volume changes. */
export function draw(p) {
  return {
    body: [speakerCone(p)],
    lines: ['M16.2 8A5.6 5.6 0 0 1 16.2 16'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lower the volume', 'make it quieter', 'too loud', 'not so loud', 'speaker with one wave',
    'sound is too low', 'barely hear it', 'keep it down', 'reduce volume', 'decrease sound',
    'a bit quieter', 'whisper level', 'half volume', 'background volume', 'baby is sleeping',
    'hurts my ears', 'turn the tv down', 'low sound level', 'volume minus', 'one bar of sound',
    'softly', 'hush', 'library quiet', 'cant hear it well', 'minimum volume', 'lower speaker',
  ],
  tr: [
    'sesini kıs', 'biraz kıs şunu', 'çok ses var', 'ses çok yüksek', 'daha sessiz',
    'tek dalgalı hoparlör', 'ses az geliyor', 'zor duyuluyor', 'ses kısık kalmış', 'sesi düşür',
    'hafif ses', 'fısıltı gibi', 'komşular rahatsız olmasın', 'gece modu sesi', 'kısık sesle dinle',
    'sesi alçalt', 'bebek uyuyor kıs', 'kulağımı ağrıtıyor', 'bangır bangır çalma',
    'sesi bir tık indir', 'hoparlörden cızırdamadan kısık', 'televizyonun sesini alçalt',
    'volüm düşük', 'ses seviyesi az', 'alçak sesle', 'mırıltı gibi', 'kütüphane sessizliği',
    'volümü kıs', 'ses kısma tuşu', 'duyamıyorum ses az', 'tek çizgili hoparlör', 'ses eksi',
  ],
};

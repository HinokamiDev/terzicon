import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Equalizer', tr: 'Ekolayzer' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['eq', 'mixer', 'faders', 'sound settings'],
    tr: ['eq ayarı', 'mikser', 'ses ayarları', 'ekolayzır'],
  },
};

export function draw(p) {
  const a = round(2 + capInset(p));
  const b = round(22 - capInset(p));
  const soft = evenRadius(p, 1.2);
  return {
    // The faders of a graphic equalizer.
    lines: [5, 12, 19].map((x) => `M${x} ${a}V${b}`),
    solid: [
      [5, 13],
      [12, 5.4],
      [19, 10.4],
    ].map(([x, y]) => path(rect(x - 3, y, 6, 4.4), soft)),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bass and treble', 'adjust bass', 'more bass', 'treble', 'audio settings', 'sliders',
    'sound mixer', 'tune the sound', 'dj mixer', 'sound levels', 'volume sliders', 'audio presets',
    'three sliders', 'vertical sliders', 'music settings', 'fine tune', 'frequency bands',
    'sound studio', 'mixing desk', 'boost the bass', 'audio tuning', 'tone control', 'studio knobs',
    'adjust frequencies', 'dj panel', 'fine tune sound', 'knobs on vertical lines',
    'change the tone',
  ],
  tr: [
    'bas ve tiz', 'bası artır', 'tiz ayarı', 'ses seviyeleri', 'ses mikseri', 'kaydırmalı ayar',
    'dj masası', 'müzik ayarları', 'sesi ayarla', 'frekans ayarı', 'sürgülü ayar', 'dikey sürgüler',
    'ses dengesi', 'ses profili', 'ince ayar', 'stüdyo masası', 'bas güçlendirme', 'ton ayarı',
    'kaydırmalı ses ayarı', 'bas tiz ayarı', 'yukarı aşağı sürgüler', 'bas artır', 'tiz ayarla',
    'stüdyo paneli', 'müzik uygulaması ayarı', 'hoparlör ayarı', 'sesi güzelleştirmek',
    'üç dikey çubuk ayarı', 'ses düğmelerini oynatmak', 'kulaklık ses ayarı',
  ],
};

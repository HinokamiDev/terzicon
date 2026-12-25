import { round } from '#draw';

export const about = {
  name: { en: 'Sign language', tr: 'İşaret dili' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['deaf support', 'hand wave', 'wave', 'hand', 'hello', 'hearing impaired'],
    tr: ['işitme engelli', 'el sallama', 'işaret diliyle görüşme', 'el', 'merhaba', 'selam'],
  },
};

const HAND =
  'M2 14.6V8.2A1.95 1.95 0 0 1 5.9 8.2V4.9A1.95 1.95 0 0 1 9.8 4.9V3.95A1.95 1.95 0 0 1 13.7 3.95V5.6A1.95 1.95 0 0 1 17.6 5.6V12.4L18.8 11.3A1.9 1.9 0 0 1 21.6 13.8L17.4 19.4A6.6 6.6 0 0 1 12.2 22H9.4A7.4 7.4 0 0 1 2 14.6z';

export function draw(p) {
  const half = p.weight / 2;
  // Neighboring fingers share one line, so that there is air inside each of them.
  const pitch = (15.6 - p.weight) / 4;
  const wall = (i) => round(2 + half + pitch * i);
  const r = round(pitch / 2);
  const tops = [6.2, 2.9, 2, 3.6].map((top) => round(top + half + r));
  const fingers = tops.map(
    (top, i) => `M${wall(i)} 12.6V${top}A${r} ${r} 0 0 1 ${wall(i + 1)} ${top}V12.6`,
  );
  const bottom = round(22 - half);
  const palm =
    `M${wall(4)} 12.2V13.4L18.9 11.7A1.2 1.2 0 0 1 20.8 13.2L16.9 18.6` +
    `C15.8 20.1 14.2 ${bottom} 12.2 ${bottom}H9.4C5.6 ${bottom} ${wall(0)} 18.4 ${wall(0)} 14.6V12.2`;
  return {
    lines: [palm + fingers.join('')],
    selected: { body: [HAND], details: ['M5.9 4V12.6M9.8 1.6V12.6M13.7 1.6V12.6'], lines: null },
  };
}

export const options = { maxWeight: 1.9, tintOutline: () => [HAND] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'deaf', 'hard of hearing', 'cant hear', 'hearing loss', 'talk with hands', 'hand gestures',
    'hand signs', 'asl', 'bsl', 'interpreter', 'sign language interpreter', 'accessible support',
    'accessibility', 'video call for deaf', 'speech impaired', 'talking with fingers', 'open palm',
    'hi there', 'say hello', 'greeting', 'welcome', 'five fingers',
  ],
  tr: [
    'sağırlar için', 'duyamıyorum', 'işitme kaybı', 'duyma engeli', 'konuşma engelli',
    'ellerle konuşma', 'el hareketleriyle anlatma', 'ellerle anlaşma', 'tercümanla görüşme',
    'işaret dili tercümanı', 'engelsiz müşteri hizmetleri', 'engelsiz iletişim',
    'erişilebilir destek', 'görüntülü engelsiz çağrı', 'sesli konuşamıyorum', 'parmaklarla konuşma',
    'açık avuç', 'beş parmak', 'el işareti', 'selam ver', 'hoş geldiniz', 'engelliler için hizmet',
    'altyazı yerine işaret', 'erişilebilirlik', 'işitme cihazı kullananlar',
  ],
};

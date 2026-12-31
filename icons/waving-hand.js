import { movePath, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Waving hand', tr: 'El sallama' },
  topic: 'Contact',
  sectors: ['software'],
  words: {
    en: ['hello', 'goodbye', 'greeting'],
    tr: ['merhaba', 'güle güle', 'selam verme'],
  },
};

const HAND =
  'M2 14.6L2 8.86A2.66 2.66 0 0 1 5.54 6.35A2.66 2.66 0 0 1 9.29 3.19A2.66 2.66 0 0 1 14.02 3.76A2.66 2.66 0 0 1 17.6 6.26L17.6 12.4L18.8 11.3A1.9 1.9 0 0 1 21.6 13.8L17.4 19.4A6.6 6.6 0 0 1 12.2 22L9.4 22A7.4 7.4 0 0 1 2 14.6z';
const HAND_SMALL = HAND.replace(
  /L18\.8.*L17\.4 19\.4/,
  'L18.6 10.6A2.83 2.83 0 0 1 22.6 14.6L18 19.6',
);

/** The open hand of the sign language icon, tilted, with the swing around it. */
export function draw(p) {
  const s = p.simple ? 1 : 0.9;
  const place = (data) =>
    rotatePath(movePath(data, p.simple ? 0.1 : 1.4, p.simple ? 0.2 : 0.8, s), -20);
  const w = p.weight / s;
  const half = w / 2;
  // Neighboring fingers share one line, so that there is air inside each of them.
  const pitch = (15.6 - w) / 4;
  const wall = (i) => round(2 + half + pitch * i);
  const r = round(pitch / 2);
  const tops = [6.2, 2.9, 2, 3.6].map((top) => round(top + half + r));
  const fingers = tops.map(
    (top, i) =>
      `M${wall(i)} 11.6L${wall(i)} ${top}A${r} ${r} 0 0 1 ${wall(i + 1)} ${top}L${wall(i + 1)} 11.6`,
  );
  const bottom = round(22 - half);
  // The thumb of small drawings is thicker and stands farther out, so that its inside stays open.
  const thumb = p.simple
    ? `L19.4 11.4A1.7 1.7 0 0 1 21.8 13.8L17.2 18.8`
    : 'L18.9 11.7A1.2 1.2 0 0 1 20.8 13.2L16.9 18.6';
  const palm =
    `M${wall(4)} 11.2L${wall(4)} 13.4${thumb}` +
    `C15.8 20.1 14.2 ${bottom} 12.2 ${bottom}L9.4 ${bottom}C5.6 ${bottom} ${wall(0)} 18.4 ${wall(0)} 14.6L${wall(0)} 11.2`;
  // Small drawings keep one of the two arcs, so that the fingers stay open.
  const swing = p.simple
    ? ['M17.8 2.4C19.2 2.6 20.4 3.4 21.2 4.6']
    : ['M17.8 2.8C19.6 3.4 20.8 4.6 21.2 6.4M2.8 17.6C3.2 19.4 4.4 20.6 6 21.2'];
  return {
    lines: [place(palm + fingers.join('')), ...swing],
    selected: {
      body: [place(p.simple ? HAND_SMALL : HAND)],
      details: [place('M6.3 7.4L6.3 11.6M9.8 5.2L9.8 11.6M13.3 5.4L13.3 11.6')],
      lines: swing,
    },
  };
}

export const options = { maxWeight: 1.8 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'waving hand', 'wave', 'waving', 'hello', 'hi', 'hey there', 'bye', 'bye bye', 'goodbye',
    'farewell', 'welcome', 'welcome back', 'greetings', 'see you', 'say hi', 'nice to meet you',
    'first message', 'hi there', 'welcome screen', 'see you later', 'wave back', 'start a chat',
    'hey', 'open palm moving', 'hand saying hello', 'greet a user',
  ],
  tr: [
    'el sallama', 'el sallayan', 'el salla', 'sallanan el', 'merhaba', 'selam', 'selam ver',
    'hoş geldin', 'tekrar hoş geldin', 'güle güle', 'görüşürüz', 'bay bay', 'hoşça kal', 'veda',
    'karşılama', 'tanışalım', 'elini sallamak', 'selam vermek', 'karşılama ekranı', 'ilk mesaj',
    'merhaba demek', 'uğurlamak', 'sohbet başlat', 'naber', 'sallanan avuç içi', 'selamlaşmak',
    'hoşgeldiniz', 'merhabalaşmak',
  ],
};

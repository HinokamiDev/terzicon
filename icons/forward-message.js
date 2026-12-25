import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Forward message', tr: 'İlet' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['forward', 'forward email', 'pass on', 'redirect'],
    tr: ['başkasına ilet', 'yönlendir', 'iletiyi gönder'],
  },
  aliases: { sfSymbols: ['arrowshape.turn.up.right'] },
};

export function draw(p) {
  const x = round(2 + tipInset(p));
  return {
    lines: [
      line(
        [
          [24 - x - 5.8, 4],
          [24 - x, 9.8],
          [24 - x - 5.8, 15.6],
        ],
        noRadius(p),
      ),
      `M${round(23.6 - x)} 9.8H10A7 7 0 0 0 3 16.8V${round(20 - capInset(p))}`,
    ],
  };
}

export const options = { accent: 'lines 0' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fwd', 'forward email', 'forward to', 'forward to a colleague', 'send to someone else',
    'send this on', 'curved arrow right', 'relay', 'relay message', 'hand over', 'transfer request',
    'route to team', 'forwarded', 'share this message', 'pass along', 'let them see this email',
    'escalate', 'pass it to support', 'redirect mail', 'forwarding',
  ],
  tr: [
    'iletiyi ilet', 'maili ilet', 'mesajı ilet', 'başkasına gönder', 'bunu ona da gönder',
    'birine yolla', 'iletilen mesaj', 'sağa kıvrılan ok', 'gelen maili yolla', 'postayı aktar',
    'aktar', 'havale et', 'müdüre ilet', 'ilgili birime ilet', 'iş arkadaşıma yolla',
    'talebi yönlendir', 'ekibe aktar', 'bu mesajı herkes görsün', 'gelen mesajı paylaş',
    'ona da haber ver', 'gruba at', 'ilgilisine gönder', 'çağrıyı yönlendir', 'elden ele geçir',
    'aldığım maili başkası görsün',
  ],
};

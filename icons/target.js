import { circle } from '#draw';

export const about = {
  name: { en: 'Target', tr: 'Hedef' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['goal', 'aim', 'bullseye', 'target audience'],
    tr: ['amaç', 'nişan', 'tam isabet', 'hedef kitle'],
  },
  aliases: { sfSymbols: ['target', 'scope'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: p.simple ? null : [circle(12, 12, 5.4)],
    dots: [circle(12, 12, p.simple ? 3 : 1.9)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'what i want to reach', 'our vision', 'purpose', 'set a goal', 'my goals',
    'rings with a red center', 'archery', 'arrow in the middle', 'shooting target',
    'reach the right people', 'ad targeting', 'hit the mark', 'target', 'bullseye', 'goal', 'aim',
    'objective', 'focus', 'mission', 'target audience', 'dartboard', 'on point', 'milestone',
    'concentric circles', 'direct hit', 'on target', 'sales target', 'accuracy',
  ],
  tr: [
    'ulaşmak istediğim yer', 'bu ay ne kadar satmalıyım', 'nereye varmak istiyoruz',
    'hedefimiz nedir', 'vizyonumuz', 'ortası kırmızı halka', 'ok atılan yuvarlak', 'atış tahtası',
    'okçuluk', 'doğru müşteriye ulaş', 'reklam hedefleme', 'tam bana göre', 'hedef koy', 'gaye',
    'hedef', 'hedef tahtası', 'amaç', 'odak', 'tam isabet', 'on ikiden vur', 'iç içe daireler',
    'hedefim', 'misyon', 'nişan', 'hedef kitle', 'odaklan', 'isabet', 'satış hedefi',
    'on ikiden vurmak', 'dart', 'iç içe halkalar', 'ortadan vur', 'nişan al', 'okla vurulan merkez',
  ],
};

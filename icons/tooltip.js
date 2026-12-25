import { capInset, path, round } from '#draw';

export const about = {
  name: { en: 'Tooltip', tr: 'İpucu balonu' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['hint bubble', 'info bubble', 'hover text'],
    tr: ['açıklama balonu', 'bilgi balonu', 'üzerine gelince çıkan yazı'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    // The balloon points straight down at the thing it explains.
    body: [
      path(
        [
          [2, 2],
          [22, 2],
          [22, 13.4],
          [15, 13.4, 0.2],
          [12, 17, 0.3],
          [9, 13.4, 0.2],
          [2, 13.4],
        ],
        p,
      ),
    ],
    details: [`M${round(5.8 + c)} 7.7H${round(18.2 - c)}`],
    lines: [`M${round(6 + c)} ${round(22 - p.weight / 2)}H${round(18 - c)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hover hint', 'small explanation', 'popup hint', 'what does this button do', 'help bubble',
    'label on hover', 'onboarding tip', 'feature tip', 'bubble pointing down', 'callout',
    'mouse over text', 'quick tip', 'show hint', 'coach mark', 'short help text',
    'what does this mean', 'little black label', 'product tour', 'guided tour', 'next tip',
    'explain this field', 'pops up when you hover', 'got it button', 'small speech box',
    'helper text', 'whats this', 'new feature hint',
  ],
  tr: [
    'ipucu göster', 'küçük açıklama', 'bu düğme ne yapıyor', 'yardım balonu',
    'fareyle üstüne gelince', 'aşağı bakan balon', 'düğme açıklaması', 'kısa bilgi',
    'tanıtım ipucu', 'minik açıklama kutusu', 'özellik ipucu', 'üstünde beliren not',
    'açılır ipucu', 'kısa yardım yazısı', 'ipucu kutusu', 'bu işaret ne demek',
    'anlamadım açıklasın', 'fareyi tutunca yazı çıkıyor', 'soru işaretinin üstüne gel',
    'minik konuşma baloncuğu', 'tultip', 'ipucunu kapat', 'rehber turu', 'ilk kullanım turu',
    'sonraki ipucu', 'alan ne işe yarar', 'açıklamasını oku', 'kara kutucukta yazı',
    'yeni özelliği tanıt', 'form yardım notu',
  ],
};

import { around, capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Regular expression', tr: 'Düzenli ifade' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['regex', 'regexp', 'pattern match', 'wildcard'],
    tr: ['regex', 'desen eşleştirme', 'arama deseni', 'joker karakter'],
  },
};

export function draw(p) {
  const r = 8.4 - capInset(p);
  const arm = (angle) => {
    const [x, y] = [r * Math.cos(angle), r * Math.sin(angle)];
    return `M${round(14.4 + x)} ${round(10.4 + y)}L${round(14.4 - x)} ${round(10.4 - y)}`;
  };
  return {
    lines: around(6, arm).slice(0, 3),
    solid: [circle(4.6, 19.2, 2.6)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'regular expression', 'dot star', 'dot and asterisk', 'use regular expression', 'match pattern',
    'advanced search', 'search pattern', 'any character', 'find by pattern', 'validation rule',
    'text pattern', 'match everything', 'filter by pattern', 'asterisk', 'search with wildcards',
    'input format rule', 'grep', 'extract emails from text', 'find and replace pattern',
    'check email is valid', 'period and star', 'reg ex', 'parse text', 'match rule', 'sed',
    'search like a programmer', 'pattern syntax', 'capture group',
  ],
  tr: [
    'düzenli ifade kullan', 'nokta yıldız', 'desenle ara', 'kalıba göre bul', 'gelişmiş arama',
    'arama kalıbı', 'metin deseni', 'her karakter', 'doğrulama kuralı', 'biçim kuralı',
    'desene uyanlar', 'yıldız işareti', 'kalıp eşleştir', 'metin kalıbı', 'regex ile bul',
    'joker arama', 'nokta ve yıldız yan yana', 'toplu bul değiştir',
    'telefon numaralarını metinden ayıkla', 'eposta doğru mu kontrol', 'regeks',
    'programcı araması', 'şablona uyan yazıları bul', 'ne olursa olsun eşleşsin',
    'dosyada desen ara', 'karakter kalıbı', 'metin ayıklama', 'alan doğrulama', 'eşleşen satırlar',
    'yazılımcının arama kutusu',
  ],
};

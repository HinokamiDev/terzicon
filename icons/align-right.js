import { textLines } from '#draw';

export const about = {
  name: { en: 'Align right', tr: 'Sağa hizala' },
  topic: 'Software and work',
  sectors: ['software'],
  words: { en: ['right align', 'text right'], tr: ['metni sağa yasla', 'sağa daya'] },
  aliases: { sfSymbols: ['text.alignright'] },
};

export function draw(p) {
  return {
    lines: textLines(p, [
      [4.6, 2.6, 21.4],
      [9.5, 9.4, 21.4],
      [14.5, 2.6, 21.4],
      [19.4, 9.4, 21.4],
    ]),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'align text right', 'flush right', 'ragged left', 'right justified', 'lines stuck to the right',
    'move text to the right side', 'right aligned paragraph', 'align to right edge',
    'right alignment', 'push text right', 'numbers aligned right', 'put date on the right',
    'right side text', 'align right button', 'lines ending at right', 'text alignment right',
    'shift text rightwards', 'set right align',
  ],
  tr: [
    'sağa yasla', 'sağa hizalama', 'yazıyı sağa al', 'sağ tarafa diz', 'sağdan hizalı',
    'satırlar sağda bitsin', 'sağa dayalı metin', 'sağa yaslı çizgiler',
    'sağ kenarda toplanan çizgiler', 'sağ kenar düz olsun', 'yazı sağdan başlasın',
    'metin hizası sağ', 'sağa çek yazıyı', 'paragrafı sağa yasla', 'sağ hizalı', 'imzayı sağa koy',
    'tarihi sağ köşeye yaz', 'rakamları sağa hizala', 'sağa yanaştır', 'solu girintili çıkıntılı',
    'arapça gibi sağdan', 'sağa daya paragrafı', 'sütunu sağa yasla', 'sağ yasla düğmesi',
    'yazı sağ tarafta dursun', 'sağa it metni',
  ],
};

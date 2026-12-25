import { line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Checkbox', tr: 'Onay kutusu' },
  label: { en: 'Select', tr: 'Seç' },
  hint: { en: 'The person can turn it on and off.', tr: 'Kişi bunu açıp kapatabilir.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['check box', 'tick box', 'select'],
    tr: ['seçim kutusu', 'işaretle', 'kabul ediyorum'],
  },
  aliases: { sfSymbols: ['square'] },
};

export function draw(p) {
  return {
    body: [path(rect(3, 3, 18, 18), p)],
    selected: {
      details: [
        line(
          [
            [7.2, 12.4],
            [10.6, 15.8],
            [16.8, 8.8],
          ],
          noRadius(p),
        ),
      ],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'checkbox', 'check box', 'tick box', 'checked box', 'select box', 'agree to terms', 'i agree',
    'todo box', 'multi select', 'toggle selection', 'consent box', 'square check', 'mark item',
    'remember me', 'select all', 'put a tick here', 'empty square', 'terms and conditions box',
    'pick several', 'opt in', 'form box', 'yes i accept', 'checklist square', 'on or off box',
    'cross off a task',
  ],
  tr: [
    'onay kutusu', 'seçim kutusu', 'işaretleme kutusu', 'kutucuk', 'işaretle', 'kutuyu işaretle',
    'kabul ediyorum', 'okudum onaylıyorum', 'tikli kutu', 'kare kutu', 'seçimi aç kapat',
    'yapılacaklar kutusu', 'birden fazla seç', 'sözleşmeyi kabul et', 'şartları kabul etmem lazım',
    'kutucuğa bas', 'buraya çarpı koy', 'istediklerimi tek tek seç', 'hepsini seç', 'beni hatırla',
    'kampanyalardan haberdar olayım', 'listeden yapılanı çiz', 'kvkk metnini onayla',
    'anketteki kare', 'içi boş kare', 'kareye tik at', 'ticari ileti izni',
    'bitirdiğim işi işaretle', 'çoklu seçim', 'evet hayır kutusu',
  ],
};

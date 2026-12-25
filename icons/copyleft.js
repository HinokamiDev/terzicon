import { circle } from '#draw';

export const about = {
  name: { en: 'Copyleft', tr: 'Copyleft' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['reversed c', 'share alike', 'free license'],
    tr: ['ters c', 'özgür lisans', 'aynı lisansla paylaş'],
  },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M8.8 8.8A4.5 4.5 0 1 1 8.8 15.2'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'copyleft', 'backwards c in a circle', 'mirrored copyright', 'open source license',
    'free software', 'free to copy', 'free to share and change', 'keep it free',
    'opposite of copyright', 'public license', 'free culture', 'open license', 'modify and share',
    'reciprocal license', 'c facing left', 'gpl', 'gnu license', 'creative commons',
    'use it without asking me', 'let everyone reuse my work', 'copyright sign flipped',
    'c facing the wrong way', 'derivatives must stay open', 'linux style license', 'left copy',
    'no rights withheld', 'share under same terms',
  ],
  tr: [
    'ters telif işareti', 'daire içinde ters c', 'özgür yazılım', 'açık kaynak lisansı',
    'serbestçe kopyala', 'kopyalamak serbest', 'telifin tersi', 'açık lisans', 'paylaşmak serbest',
    'değiştir ve paylaş', 'özgür içerik', 'kamu lisansı', 'sola bakan c', 'herkes kullanabilir',
    'lisans koşulu', 'herkes alıp kullansın', 'izin istemeden kullan',
    'eserimi serbest bırakıyorum', 'benimkini değiştiren de paylaşsın',
    'copyright işaretinin tersi', 'aynadan görünen c', 'gnu lisansı', 'kopileft',
    'telif istemiyorum', 'linux lisansı', 'aynı koşullarla dağıt', 'türev çalışma serbest',
    'topluluk projesi', 'telifsiz paylaşım',
  ],
};

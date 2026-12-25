import { round } from '#draw';

export const about = {
  name: { en: 'Attachment', tr: 'Ek dosya' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['attach file', 'paperclip', 'add attachment', 'attach'],
    tr: ['ataş', 'ataç', 'dosya iliştir', 'ek ekle', 'dosya ekle'],
  },
  aliases: { sfSymbols: ['paperclip'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [
      `M19.6 11.9L12.3 19.2A${round(5.4 - half)} ${round(5.4 - half)} 0 0 1 4.7 11.6L12.6 3.7A3.6 3.6 0 0 1 17.7 8.8L10.2 16.3A1.5 1.5 0 0 1 8 14.1L14.4 7.7`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'send a file with message', 'add a photo to message', 'attach receipt', 'attach resume',
    'add document', 'choose file', 'bent wire', 'holds papers together', 'include a file',
    'see attached', 'email attachment', 'add screenshot', 'paperclip', 'attachment', 'attach',
    'attach file', 'paper clip', 'clip', 'enclosure', 'add attachment', 'upload file',
    'office supply', 'attached', 'fasten papers',
  ],
  tr: [
    'fatura fotoğrafı ekleyeceğim', 'mesaja resim koy', 'belgemi göndereceğim', 'özgeçmiş yükle',
    'evrak ekle', 'kağıtları bir arada tutan', 'telden tutturgaç', 'kırtasiye teli', 'dekont ekle',
    'dosya seçin', 'ekran görüntüsü ekle', 'yanına dosya koy', 'ilave belge', 'eki aç',
    'ekli belge', 'ataş', 'dosya ekle', 'ek', 'eklenti', 'klips', 'dosya iliştir', 'belge tuttur',
    'ekteki dosya', 'maile dosya koy', 'kağıt tutacağı', 'bükülmüş tel', 'ekler', 'iliştir',
    'cv ekle',
  ],
};

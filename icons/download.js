import { line, noRadius, tray } from '#draw';

export const about = {
  name: { en: 'Download', tr: 'İndir' },
  hint: { en: 'A file comes to the device.', tr: 'Dosya cihaza iniyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['archive'], tr: ['indir', 'indirme', 'uygulamayı indir', 'arşivle'] },
  aliases: { sfSymbols: ['square.and.arrow.down', 'arrow.down.to.line'] },
};

export function draw(p) {
  return {
    lines: [
      tray(p),
      `M12 ${p.roundCaps ? 2 + p.weight / 2 : 2}V${15.8 - p.weight * 0.3}`,
      line(
        [
          [6.9, 10.2],
          [12, 15.8],
          [17.1, 10.2],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'download', 'arrow down', 'download file', 'save to device', 'get file', 'downloads',
    'download app', 'download pdf', 'save as', 'download arrow', 'install', 'get a copy',
    'save it to my phone', 'get the app', 'grab the file', 'pull the file', 'take offline',
    'save to computer', 'get the brochure', 'keep a local copy', 'download now', 'arrow to tray',
    'fetch', 'save for offline',
  ],
  tr: [
    'indir', 'aşağı ok', 'indirme', 'dosyayı indir', 'telefona indir', 'bilgisayara kaydet',
    'uygulamayı indir', 'pdf indir', 'katalog indir', 'cihaza al', 'indirilenler',
    'indirmek istiyorum', 'tepsiye inen ok', 'dosyayı al', 'bilgisayarıma almak istiyorum',
    'telefonuma insin', 'dosya bende dursun', 'çevrimdışı kullanmak için',
    'bu belgeyi nasıl alırım', 'cihaza kaydet', 'kataloğu almak istiyorum', 'yazılımı kur',
    'dosyayı çek', 'çizgiye inen ok', 'internetsiz bakacağım', 'kopyasını bilgisayara al',
    'broşürü al', 'faturamı bilgisayara kaydet', 'uygulamayı telefona kur', 'dosyayı edin',
  ],
};

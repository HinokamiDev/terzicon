// Everything the command line says, in English and Turkish.

const list = (values) => values.join(', ');

export const messages = {
  en: {
    help: (canAdapt) => `Usage: terzicon <command>

${
  canAdapt
    ? `  adapt <site> --sector <sector,...>   builds an icon set that matches your website
      --ink "#1A1A1A"  --accent "#0A6F95"  --corner 0-3.6  --weight 1.2-2.9
                       your own choice wins over the measurement
      --add "camera+off, folder+plus"
                       icons made of two: an icon and a sign
                       (plus minus check cross lock search clock alert heart pencil off ...)
      --name <name>    name of the set        --out <folder>
      --theme dark     measures the dark theme of the site
      --refresh        measures the site again
  skill                                writes SKILL.md for your AI tool
`
    : ''
}  search "profile, log out"            finds icons; separate several with commas
  get <name...>                        writes icons to ./icons and prints the paths
      --size 48|24|20|16  --state two-tone|selected|badge|selected-badge|half
      --format svg|react|unity         --out <folder>   --overwrite
      --format element|sprite          these icons in one file, for pages without a framework
      --format swiftui|android|react-native|flutter|uitoolkit
                       a folder for your app, with every state and size
      --text 400       next to text: the font-weight of that text
      --color "#00573F"
  list                                 all icons

  --json   machine-readable output     --lang en|tr     --version`,
    unknownCommand: (name, guess) =>
      `No command "${name}".${guess ? ` Did you mean "${guess}"?` : ''} Run "terzicon help" for the list.`,
    unknownOption: (name, known) => `Unknown option --${name}. Available: ${list(known)}`,
    missingValue: (name) => `--${name} needs a value`,
    notANumber: (name, from, to) => `--${name} must be between ${from} and ${to}`,
    notAColor: (value) => `Not a color: ${value}. Example: "#1A1A1A"`,
    notOneOf: (name, value, known) =>
      `--${name} ${value} does not exist. Available: ${list(known)}`,

    nothingToSearch: 'What do you need? Example: terzicon search "test drive"',
    none: 'No such icon.',
    notDrawn: (title, hasClosest) => `${title}: not drawn yet.${hasClosest ? ' Closest:' : ''}`,
    ambiguous: 'Several icons fit:',
    noExact: 'No exact match. Closest:',
    short: { none: 'none', notDrawn: 'not drawn yet', closest: (name) => ` (closest ${name})` },
    alsoDrawn: (names) => `. Also drawn as: ${list(names)}`,
    otherSector: (name, title, sectors) =>
      `${name} (${title}) is not in the sector of this set; add ${sectors.join(' or ')} to get it.`,

    canCombine: (name, command) => `${name} can be made: ${command}`,
    noCombination: (name) =>
      `Nothing to make "${name}" from. Write an icon and a sign: camera+off, folder+plus, card+lock`,
    doesNotSuit: (name, other) =>
      `${name}: with this sign the icon cannot be recognized any more.${other ? ` This works: ${other}` : ''}`,
    added: (names) => `Added: ${list(names)}`,

    nothingToGet: 'Which icon? Example: terzicon get cart',
    noIcon: (name, closest) =>
      `No icon "${name}".${closest.length ? ` Closest: ${list(closest)}` : ''}`,
    noState: (name, state, known) =>
      `${name} has no ${state} state. ${known.length ? `Available: ${list(known)}` : 'It has one state.'}`,
    twoToneOnly: 'Two colors work for icons that stand alone, with --format svg or react',
    noAccent: 'This set has one color. Choose the second one: --accent "#B11F24"',
    accentIsForTwoTone: '--accent goes with --state two-tone',
    onePiece: (names) => `Made of one piece, so in one color: ${list(names)}`,
    textAndSize:
      '--text and --size cannot be combined; next to text the size follows the font size',
    wholeIcon: (format, spelled) =>
      `${format} gets every state, size and text weight at once; leave out ${list(spelled)}`,
    notWithFormat: (option, format) =>
      `--${option} does not go with ${format}: one file holds every size and state, in the colors of the page`,
    howToUse: {
      element: (name, weight) =>
        `<script src="terzicon-icon.js" defer></script>\n<terzicon-icon name="${name}"></terzicon-icon>${weight ? `\nNext to text: <terzicon-icon name="${name}" weight="${weight}"></terzicon-icon>` : ''}`,
      sprite: (name, weight) =>
        `Paste the file into the page once, after <body>, and add terzicon.css.\n<svg class="terzicon" aria-hidden="true"><use href="#${name}"/></svg>${weight ? `\nNext to text: <svg class="terzicon-text" aria-hidden="true"><use href="#${name}-text-${weight}"/></svg>` : ''}`,
    },
    fileDiffers: (files) =>
      `Left alone, because it differs: ${list(files)}. Use --overwrite to replace.`,
    textSize: ({ family, em, align }, weight) =>
      `${family} ${weight}: width and height ${em}em, vertical-align ${align}em`,
    notYourBrand:
      'These come from the plain set. For the corners and line weight of your site: terzicon adapt <site> --sector <sector>',
    imageColor: 'Note: inside <img> an icon stays black. Pass --color to give it a color.',

    siteMissing: (sectors) =>
      `Give the address of your site. Example: terzicon adapt example.com --sector cosmetics\nSectors: ${sectors}`,
    notAnAddress: (text) => `Not an address: ${text}`,
    sectorMissing: (sectors) =>
      `Give a sector: --sector cosmetics (separate several with commas).\nSectors: ${sectors}`,
    noSector: (names, sectors) => `No sector: ${list(names)}.\nSectors: ${sectors}`,
    folderInUse: (folder) =>
      `${folder} is not empty and was not made by this command, so it was left alone. Choose another place with --out.`,
    measuring: (site) =>
      `Measuring ${site}. Nothing is sent anywhere, your own browser opens the page.`,
    otherSite: (folder, site) =>
      `${folder} belongs to ${site}. Give this site a name of its own with --name.`,
    unreadable: (file) => `${file} is not valid JSON. Nothing was changed.`,
    noName: 'The name needs at least one letter or digit: --name shop',
    failed: (detail) => `That did not work: ${detail}`,
    notMeasured:
      'Corners and line weight are the plain ones, not those of the site. To choose them: --corner 1 --weight 2. In a sandbox allow the browser and run the command again.',
    byHand:
      'You can give the settings yourself and build without measuring:\n--ink "#1A1A1A" --accent "#0A6F95" --corner 1 --weight 2',
    errors: {
      'no-browser':
        'No browser found. Install Chrome, Edge or Chromium, or point CHROME_PATH to yours.',
      'old-node': 'Measuring a site needs Node 22 or later.',
      'browser-start': 'The browser did not start.',
      'browser-closed': 'The browser closed while measuring. Try again.',
      'not-found': 'The site was not found, or it does not answer. Check the address.',
      timeout: 'The site did not open within 35 seconds. Try again later.',
      'no-page': 'That page does not exist (404). Give the address of the home page.',
      'bot-check': 'The site shows a bot check, which is not bypassed.',
      failed: 'The site could not be measured.',
    },
    ready: (count, total, folder) =>
      `${count} of ${total} icons ready: ${folder}${count < total ? ' (--sector all gives every icon)' : ''}`,
    ask: (question) => `Ask: ${question}`,
    usage: (file) => `How to use them: ${file}`,
  },

  tr: {
    help: (canAdapt) => `Kullanım: terzicon <komut>

${
  canAdapt
    ? `  uyarla <adres> --sektor <sektör,...>   sitene uyan ikon setini kurar
      --murekkep "#1A1A1A"  --vurgu "#0A6F95"  --kose 0-3.6  --kalinlik 1.2-2.9
                       senin seçimin ölçümün üstüne yazılır
      --ekle "camera+off, folder+plus"
                       iki parçadan ikon: bir ikon ve bir işaret
                       (plus minus check cross lock search clock alert heart pencil off ...)
      --ad <ad>        setin adı              --yer <klasör>
      --tema koyu      sitenin koyu temasını ölçer
      --yeniden        siteyi baştan ölçer
  beceri                                 yapay zekâ aracın için SKILL.md yazar
`
    : ''
}  ara "profil, çıkış"                    ikon bulur; virgülle birden çok
  al <ad...>                             ikonları ./icons içine yazar, yollarını söyler
      --boy 48|24|20|16   --hal iki-renk|secili|rozet|secili-rozet|yarim
      --bicim svg|react|unity            --yer <klasör>   --uzerine
      --bicim element|sprite             seçilen ikonlar tek dosyada, çatısız sayfalar için
      --bicim swiftui|android|react-native|flutter|uitoolkit
                       uygulaman için klasör, bütün hâller ve boylarla
      --yazi 400       yazının yanında: o yazının font-weight değeri
      --renk "#00573F"
  liste                                  bütün ikonlar

  --json   programların okuyacağı çıktı  --dil en|tr      --surum`,
    unknownCommand: (name, guess) =>
      `"${name}" diye komut yok.${guess ? ` "${guess}" mi demek istedin?` : ''} Liste için: terzicon yardim`,
    unknownOption: (name, known) => `--${name} yok. Olanlar: ${list(known)}`,
    missingValue: (name) => `--${name} bir değer ister`,
    notANumber: (name, from, to) => `--${name} ${from} ile ${to} arasında olmalı`,
    notAColor: (value) => `Renk anlaşılmadı: ${value}. Örnek: "#1A1A1A"`,
    notOneOf: (name, value, known) => `--${name} ${value} yok. Olanlar: ${list(known)}`,

    nothingToSearch: 'Ne arıyorsun? Örnek: terzicon ara "test sürüşü"',
    none: 'Bu ikon yok.',
    notDrawn: (title, hasClosest) => `${title}: henüz çizilmedi.${hasClosest ? ' Yakını:' : ''}`,
    ambiguous: 'Birkaç ikon uyuyor:',
    noExact: 'Tam karşılığı yok. Yakını:',
    short: { none: 'yok', notDrawn: 'henüz çizilmedi', closest: (name) => ` (yakını ${name})` },
    alsoDrawn: (names) => `. Başka çizimi: ${list(names)}`,
    otherSector: (name, title, sectors) =>
      `${name} (${title}) bu setin sektöründe değil; ${sectors.join(' ya da ')} seçilirse gelir.`,

    canCombine: (name, command) => `${name} kurulabilir: ${command}`,
    noCombination: (name) =>
      `"${name}" kurulamadı. İkon ve işaret yaz: camera+off, folder+plus, card+lock`,
    doesNotSuit: (name, other) =>
      `${name}: bu işaretle ikon tanınmaz hâle geliyor.${other ? ` Bu olur: ${other}` : ''}`,
    added: (names) => `Eklenen: ${list(names)}`,

    nothingToGet: 'Hangi ikon? Örnek: terzicon al cart',
    noIcon: (name, closest) =>
      `"${name}" diye ikon yok.${closest.length ? ` Yakını: ${list(closest)}` : ''}`,
    noState: (name, state, known) =>
      `${name} için ${state} hâli yok. ${known.length ? `Olanlar: ${list(known)}` : 'Tek hâli var.'}`,
    twoToneOnly: 'İki renk tek başına duran ikonda olur, --bicim svg ya da react ile',
    noAccent: 'Bu sette tek renk var. İkincisini seç: --vurgu "#B11F24"',
    accentIsForTwoTone: '--vurgu yalnız --hal iki-renk ile kullanılır',
    onePiece: (names) => `Tek parça olduğu için tek renk: ${list(names)}`,
    textAndSize: '--yazi ile --boy birlikte olmaz; yazının yanında boy puntodan gelir',
    wholeIcon: (format, spelled) =>
      `${format} bütün hâlleri, boyları ve yazı kalınlıklarını birlikte alır; ${list(spelled)} yazma`,
    notWithFormat: (option, format) =>
      `--${option}, ${format} ile birlikte olmaz: tek dosyada bütün boylar ve hâller var, renk sayfadan gelir`,
    howToUse: {
      element: (name, weight) =>
        `<script src="terzicon-icon.js" defer></script>\n<terzicon-icon name="${name}"></terzicon-icon>${weight ? `\nYazının yanında: <terzicon-icon name="${name}" weight="${weight}"></terzicon-icon>` : ''}`,
      sprite: (name, weight) =>
        `Dosyanın içini sayfaya bir kez, <body>'nin hemen altına yapıştır ve terzicon.css'i ekle.\n<svg class="terzicon" aria-hidden="true"><use href="#${name}"/></svg>${weight ? `\nYazının yanında: <svg class="terzicon-text" aria-hidden="true"><use href="#${name}-text-${weight}"/></svg>` : ''}`,
    },
    fileDiffers: (files) =>
      `Farklı olduğu için dokunulmadı: ${list(files)}. Değiştirmek için --uzerine`,
    textSize: ({ family, em, align }, weight) =>
      `${family} ${weight}: genişlik ve yükseklik ${em}em, vertical-align ${align}em`,
    notYourBrand:
      'Bunlar markasız setten. Sitenin köşesi ve çizgi kalınlığı için: terzicon uyarla <site> --sektor <sektör>',
    imageColor: 'Not: <img> içindeki ikon siyah kalır. Renk vermek için --renk kullan.',

    siteMissing: (sectors) =>
      `Sitenin adresini yaz. Örnek: terzicon uyarla ornek.com --sektor kozmetik\nSektörler: ${sectors}`,
    notAnAddress: (text) => `Adres anlaşılmadı: ${text}`,
    sectorMissing: (sectors) =>
      `Sektör yaz: --sektor kozmetik (birden çoksa virgülle).\nSektörler: ${sectors}`,
    noSector: (names, sectors) => `Sektör yok: ${list(names)}.\nSektörler: ${sectors}`,
    folderInUse: (folder) =>
      `${folder} dolu ve bu komutun kurduğu bir klasör değil, dokunulmadı. Başka yer için --yer`,
    measuring: (site) =>
      `${site} ölçülüyor. Hiçbir yere veri gönderilmez, sayfayı kendi tarayıcın açar.`,
    otherSite: (folder, site) =>
      `${folder} klasörü ${site} için kurulmuş. Bu siteye --ad ile ayrı bir ad ver.`,
    unreadable: (file) => `${file} geçerli bir JSON değil. Hiçbir şey değişmedi.`,
    noName: 'Adda en az bir harf ya da rakam olmalı: --ad dukkan',
    failed: (detail) => `Olmadı: ${detail}`,
    notMeasured:
      'Köşe ve çizgi kalınlığı sitenin değil, düz setin. Seçmek için: --kose 1 --kalinlik 2. Korumalı ortamdaysan tarayıcıya izin verip komutu yeniden çalıştır.',
    byHand:
      'Ayarları kendin verirsen ölçmeden kurar:\n--murekkep "#1A1A1A" --vurgu "#0A6F95" --kose 1 --kalinlik 2',
    errors: {
      'no-browser':
        'Tarayıcı bulunamadı. Chrome, Edge ya da Chromium kur; başka yerdeyse CHROME_PATH ile yolunu ver.',
      'old-node': 'Siteyi ölçmek için Node 22 ya da üstü gerekir.',
      'browser-start': 'Tarayıcı açılmadı.',
      'browser-closed': 'Tarayıcı ölçüm sırasında kapandı. Yeniden dene.',
      'not-found': 'Site bulunamadı ya da cevap vermiyor. Adresin yazımını kontrol et.',
      timeout: 'Site 35 saniyede açılmadı. Biraz sonra yeniden dene.',
      'no-page': 'Bu sayfa yok (404). Ana sayfanın adresini yaz.',
      'bot-check': 'Site robot kontrolü gösteriyor, bu kontrol aşılmaz.',
      failed: 'Site ölçülemedi.',
    },
    ready: (count, total, folder) =>
      `${total} ikondan ${count} tanesi hazır: ${folder}${count < total ? ' (--sektor hepsi bütün ikonları verir)' : ''}`,
    ask: (question) => `Sor: ${question}`,
    usage: (file) => `Kullanımı: ${file}`,
  },
};

// Every word of the interface, in both languages. The server and the browser use the same file.
import { sectors } from '../../packages/terzicon/data/sectors.js';
import { explainReason } from '../../packages/terzicon/src/measure/explain.js';

export const languages = ['en', 'tr'];

/** Address of a page in a language. English is at the root, Turkish under /tr/. */
export const address = (path, language) => (language === 'tr' ? `/tr${path}` : path);

/** The same page in the other language. */
export const translatedAddress = (path) =>
  path === '/tr/' || path.startsWith('/tr/') ? path.slice(3) : `/tr${path}`;

export const languageOf = (path) => (path.startsWith('/tr/') || path === '/tr' ? 'tr' : 'en');

export const sectorName = (key, language) => sectors[key][language];
export const sectorKey = (key, language) => (language === 'tr' ? sectors[key].alias : key);

const OPTION_NAMES = {
  en: { ink: 'ink', accent: 'accent', corner: 'corner', weight: 'weight' },
  tr: { ink: 'murekkep', accent: 'vurgu', corner: 'kose', weight: 'kalinlik' },
};

/** Settings that the person changed, as options. Without quotes a shell takes # for a comment. */
export const optionsFor = (overrides = {}, language) =>
  Object.entries(OPTION_NAMES[language])
    .filter(([key]) => overrides[key] !== undefined)
    .map(([key, name]) => {
      const value = overrides[key];
      return `--${name} ${typeof value === 'number' ? value : `"${value}"`}`;
    });

/** The command as pieces that must not break in the middle of a line. */
export const commandParts = (site, sector, overrides, language) => [
  language === 'tr' ? 'npx terzicon uyarla' : 'npx terzicon adapt',
  site,
  `${language === 'tr' ? '--sektor' : '--sector'} ${sector ? sectorKey(sector, language) : '…'}`,
  ...optionsFor(overrides, language),
];

const command = (...details) => commandParts(...details).join(' ');

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const texts = {
  en: {
    locale: 'en_US',
    otherLanguage: 'Türkçe',
    title: 'Terzicon: icons cut to fit your brand',
    description:
      'An open source icon set that takes on the color, corners and line weight of your brand. SVG and React, MIT license.',
    headline: 'Your brand|is somewhere|on this screen.',
    whatItIs: (n) =>
      `${n} open source icons, drawn again with the corners, line weight and color of your brand.`,
    moveAndClick: 'Move around and click where it looks like you.',
    slideAndLift: 'Drag the icon and let go where it looks like you.',
    seeThemLikeThis: 'See all icons like this',
    moveAgain: 'Move again',
    whoseItIs: (license, author) => `${license} license, made by ${author}.`,
    darkView: 'Dark view',
    notFound: 'This page does not exist.',
    goOn: 'The address may have a typo, or the page has moved.',
    home: 'Home page',
    skipIcons: 'Skip the icons',
    seeAll: (n) => `See all ${n} icons`,
    tryBrand: 'Try a brand',
    orTryBrand: 'Or try an example brand',
    principles: 'How they are drawn',
    figures: {
      grid: 'Three icons on the grid: a square one, a round one and a wide one',
      brands: 'The same three icons in five brands',
      states: 'One icon in its four states',
      sizes: 'One icon drawn for 24, 20 and 16 pixels, enlarged and in its real size',
    },
    changelog: 'Changes',
    requestIcon: 'Ask for an icon',
    madeBy: (author) => `Made by ${author}.`,
    license: (name) => `${name} license`,
    freeToUse: 'free, in commercial work too.',
    ownSite: 'On your own site',
    copyCommand: 'Copy command',
    sectorFirst: 'Choose your sector first.',
    reset: 'Reset',
    resetDone: 'Your changes are gone.',
    hardToSee: 'Hard to see on the paper of this shop.',
    commandNoteOwn: 'Paste it into the terminal, in the folder of your project.',
    commandNote:
      'Paste it into the terminal, in the folder of your project. Put your address in place of example.com.',
    mapChosen: 'Chosen. Everything below looks like this now.',
    mapEnds: ['thin, sharp', 'thin, round', 'heavy, sharp', 'heavy, round'],
    stitchTitle: 'Stop borrowing|your icons.',
    stitchLead: 'Pull the thread. The icons are drawn again for the shop they are in.',
    threadLabel: 'Thread between your icons and the ones that everybody has',
    yours: 'yours',
    everyones: 'everybody’s',
    shopName: 'Your shop',
    shopMenu: ['New', 'Hats', 'Sale'],
    shopProduct: 'Six panel cap',
    shopPrice: '$48',
    shopServices: ['Free delivery', 'Easy return', 'Pick up', 'Gift wrap'],
    shopBuy: 'Add to cart',
    ownBrandBelow: 'Start from my site',
    needsScript:
      'Trying a brand needs JavaScript. The icons, the docs and the command work without it.',
    navigation: 'Site',
    icons: 'Icons',
    docs: 'Docs',
    aiTools: 'AI tools',
    siteAddress: 'Address of your site',
    exampleSite: 'example.com',
    measure: 'Show my icons',
    whatItDoes: 'Measures color, corners and weight from your site.',
    sector: 'Sector',
    settings: 'Icon settings',
    line: 'Line color',
    color: 'Color',
    accent: 'Accent color',
    corner: 'Corners',
    weight: 'Line weight',
    cornerWords: ['sharp', 'slightly round', 'round'],
    weightWords: ['thin', 'medium', 'heavy'],
    giveToAi: 'Give it to an AI tool',
    copiedForAi: 'Copied, now paste it in the chat',
    aiNote:
      'Copies a ready message. Paste it into Claude, ChatGPT or Gemini, and it puts the icon into your project.',
    aiNoteSet:
      'Copies a ready message. Paste it into Claude, ChatGPT or Gemini, and it sets up the icons in your project.',
    shareLook: 'Share this look',
    shareNote: 'Copies a link. Whoever opens it sees the icons with these settings.',
    linkCopied: 'Link copied',
    accentUse: 'Buttons, selected and two-color icons',
    measuredFrom: (reason) => `On the site: ${reason}`,
    seeThemAll: 'See all icons',
    giveStar: 'Star on GitHub',
    noAccent: 'None. Add a second color here',
    none: 'none',
    logoOwner: (name) =>
      `The ${name} logo belongs to its owner. Its shape stays as it is, you choose the size and the color.`,
    logoRules: 'Rules of the owner',
    logoSource: 'Where it is from',
    iconsInSet: 'Icons in the set',
    setSize: (own, all) =>
      own
        ? `<b>${own}\u00a0of its\u00a0own,</b> first below, ${all}\u00a0in the\u00a0whole set`
        : `<b>Choose\u00a0yours.</b> Until\u00a0then ${all}\u00a0icons that every site\u00a0needs`,
    sectorChanged: (sector, n) => `${sector}: ${n} icons`,
    measuring: 'Measuring',
    pleaseWait: 'Opening and measuring your site. Takes about 10 seconds.',
    ready: (n) => `${n} icons ready for your brand.`,
    readyWithoutSector: 'Your site is measured. Now choose its sector below.',
    addressFirst: 'Type your site address first.',
    errors: {
      address: 'This address did not open. Check the spelling.',
      'bot-check': 'The site did not allow measuring. You can set it by hand.',
      failed: 'The site could not be measured. Try again in a while.',
      network: 'Your site cannot be measured right now. Set it by hand or use the command.',
    },
    copied: 'Copied',
    notCopied: 'Could not copy',
    notDownloaded: 'Could not download. Try again.',
    prompt: (...details) => `Set up our icons to match our brand.
1. Run: ${command(...details, 'en')}
2. If the command prints a line starting with "Ask:", ask me.
3. List what the icons in the project mean, search the set once for all of them, replace the ones that match.
4. Leave the ones without a match as they are and tell me. Do not invent icons.`,
    iconPrompt: (what, name, hint) =>
      `Use the "${name}" icon from the terzicon set for "${what}" in this project. If the set is not there yet, first run: {command}. Do not redraw the icon or take it from another set.${hint ? ` This icon means: ${hint}` : ''}`,
    iconTitle: (name) => `${name} icon`,
    iconDescription: (name, hasStates) =>
      `${name} icon as SVG and React${hasStates ? ', in outline and selected states' : ''}. Give your site address and it comes in your brand's color and corners.`,
    states: {
      default: 'Default',
      'two-tone': 'Two colors',
      text: 'Next to text',
      selected: 'Selected',
      badge: 'Badge',
      'selected-badge': 'Selected, badge',
      half: 'Half',
      own: 'Own color',
      plain: 'One color',
    },
    size: 'Size',
    textWeight: 'Weight of the text beside it',
    whatItShows: 'What the icon shows',
    format: 'Code',
    copyFormat: {
      svg: 'Copy SVG',
      react: 'Copy React',
      vue: 'Copy Vue',
      svelte: 'Copy Svelte',
      html: 'Copy HTML',
    },
    download: 'Download',
    formatHints: {
      svg: 'A file for Figma, a slide or a folder of images. Its colors stay as they are.',
      react: 'A component of its own. Put the file into your project and call it by its name.',
      vue: 'A component of its own. Put the file into your project and call it by its name.',
      svelte: 'A component of its own. Put the file into your project and call it by its name.',
      html: 'Paste it into a page or a theme. The line takes the color of the words around it.',
    },
    whichDrawing: 'Which drawing',
    addSign: 'Add a sign',
    noSign: 'No sign',
    signPlaces: { corner: 'In the corner', inside: 'Inside' },
    signs: {
      off: 'Off, crossed out',
      plus: 'Add',
      minus: 'Remove',
      check: 'Done',
      cross: 'Cancel',
      lock: 'Locked',
      search: 'Search',
      clock: 'Time',
      alert: 'Problem',
      heart: 'Favorite',
      pencil: 'Edit',
      arrow: 'Forward',
      down: 'Download',
      swap: 'Swap',
      incoming: 'Incoming',
      outgoing: 'Outgoing',
      truck: 'Delivery',
    },
    sizeNote: 'Drawn with a lighter line, because it is seen large.',
    sourceOwn: 'Look of Terzicon',
    sourceHand: 'Your own settings',
    sourceMap: 'The look you chose',
    changeSource: 'Change',
    sourceSite: (site) => `Measured from ${site}`,
    sourceExample: (name) => `Example brand: ${name}`,
    suggested: (value) => `suggested ${value}`,
    backToSuggested: 'Back to suggested',
    suggestedAgain: 'The suggested settings are back.',
    settingNames: (keys, isLogo) =>
      keys
        .map(
          (key) =>
            ({
              corner: 'corners',
              weight: 'line weight',
              ink: isLogo ? 'color' : 'line color',
              accent: 'accent color',
            })[key],
        )
        .join(', '),
    onlyHere: (names) => `Changed for this icon only: ${names}.`,
    forWholeSet: 'Use for the whole set',
    setChanged: (names) => `Done, the whole set has it now: ${names}.`,
    cornerPair: (value) => `${value}, two corners sharp`,
    setStillChanged: 'This icon went back. The set still has your settings.',
    setBackToo: 'Take the set back too',
    withWholeSet: 'With the whole set',
    withWholeSetHint: 'Then you call the icon by its name and copy no file.',
    howToInstall: 'How to install the set',
    commandHint: 'Writes this icon into your project as an SVG file.',
    selectIcons: 'Select icons',
    selectIconsWith: (n) => `Select icons (${n})`,
    stopSelecting: 'Done',
    selectShown: 'Select all of these',
    showSelected: 'Show selected',
    showAll: 'Back to the list',
    selected: (n) => (n ? `${n} selected` : 'Click the icons you want'),
    downloadAll: 'Download SVGs',
    preparing: (done, all) => `Preparing ${done} of ${all}`,
    downloaded: (n) => `${n} SVG files downloaded`,
    copySelection: 'Share selection',
    clear: 'Clear',
    fromList: (n) => `${count(n, 'icon', 'icons')} for your list`,
    notInList: (words) => `Not found: ${words.join(', ')}`,
    code: 'Code',
    withText: 'Next to text',
    command: 'Command',
    easyToMixUp: 'Easy to mix up',
    related: 'Related icons',
    foundBy: 'Found by these words',
    everySector: 'This icon is in the set of every sector.',
    inSectors: () => 'This icon is in the sets for ',
    listDescription: (n) => `${n} icons. Search in plain words, filter by sector.`,
    search: 'Search icons',
    sayWhatYouNeed: 'Say what you need',
    didYouMean: 'Did you mean',
    otherAnswers: 'Or one of these',
    adjustIcon: 'Set it up and download',
    searchExample: 'Try: where is my order',
    all: 'All',
    logos: 'Logos',
    results: (n, logos = 0) =>
      [n || !logos ? count(n, 'icon', 'icons') : '', logos ? count(logos, 'logo', 'logos') : '']
        .filter(Boolean)
        .join(' and '),
    ownResults: (n, sector) =>
      `${sector}: ${count(n, 'icon', 'icons')} of its own. A set also gets the ones that every site needs.`,
    everything: (n, logos) => `${n} icons and ${logos} logos`,
    notInFilter: (filter) => `Nothing under ${filter}.`,
    lookInAll: 'Look in all of them',
    noIcon: 'Nothing found. Try a shorter word, or what the icon is for.',
    several: (n) => `Several icons fit, ${n} results:`,
    closest: (n) => `No exact match. ${n} close ${n === 1 ? 'icon' : 'icons'}:`,
    notDrawn: (name, n) =>
      `${name ? `${name} is not in the set.` : 'The set has no icon for this yet.'}${n ? ` The closest ${n === 1 ? 'one' : n}:` : ''}`,
    enterBrand: 'Match your brand',
    yourBrand: (name) => `Brand: ${name}`,
  },

  tr: {
    locale: 'tr_TR',
    otherLanguage: 'English',
    title: 'Terzicon: markana uyan ikon seti',
    description:
      'Rengini, köşesini ve çizgi kalınlığını markandan alan açık kaynak ikon seti. SVG ve React, MIT lisanslı.',
    headline: 'Markan|bu ekranda|bir yerde.',
    whatItIs: (n) =>
      `${n} açık kaynak ikon. Hepsi markanın köşesine, çizgi kalınlığına ve rengine göre yeniden çizilir.`,
    moveAndClick: 'Gez, sana benzeyen yerde tıkla.',
    slideAndLift: 'İkonu sürükle, sana benzeyen yerde bırak.',
    seeThemLikeThis: 'Bütün ikonları böyle gör',
    moveAgain: 'Yeniden gez',
    whoseItIs: (license, author) => `${license} lisanslı. ${author} yaptı.`,
    darkView: 'Koyu görünüm',
    notFound: 'Böyle bir sayfa yok.',
    goOn: 'Adreste bir yazım hatası olabilir ya da sayfa taşınmıştır.',
    home: 'Ana sayfa',
    skipIcons: 'İkonları atla',
    seeAll: (n) => `${n} ikonun hepsini gör`,
    tryBrand: 'Bir marka dene',
    orTryBrand: 'Ya da örnek bir marka dene',
    principles: 'Nasıl çizilir',
    figures: {
      grid: 'Izgara üstünde üç ikon: kare, yuvarlak ve geniş',
      brands: 'Aynı üç ikon beş markada',
      states: 'Bir ikonun dört hâli',
      sizes: '24, 20 ve 16 piksel için çizilmiş aynı ikon, büyütülmüş ve gerçek boyunda',
    },
    changelog: 'Değişiklikler',
    requestIcon: 'İkon iste',
    madeBy: (author) => `${author} yaptı.`,
    license: (name) => `${name} lisansı`,
    freeToUse: 'ticari işte de ücretsiz.',
    ownSite: 'Kendi sitende',
    copyCommand: 'Komutu kopyala',
    sectorFirst: 'Önce sektörünü seç.',
    reset: 'Sıfırla',
    resetDone: 'Yaptığın değişiklikler geri alındı.',
    hardToSee: 'Bu renk mağazanın zemininde zor görünür.',
    commandNoteOwn: 'Projenin klasöründe terminale yapıştır.',
    commandNote: 'Projenin klasöründe terminale yapıştır. ornek.com yerine kendi adresini yaz.',
    mapChosen: 'Seçildi. Aşağıdaki her şey artık böyle.',
    mapEnds: ['ince, keskin', 'ince, yuvarlak', 'kalın, keskin', 'kalın, yuvarlak'],
    stitchTitle: 'İkonların|ödünç durmasın.',
    stitchLead: 'İpliği çek. İkonlar içinde durdukları mağazaya göre yeniden çizilir.',
    threadLabel: 'Senin ikonlarınla herkeste olanlar arasındaki iplik',
    yours: 'senin',
    everyones: 'herkesin',
    shopName: 'Dükkânın',
    shopMenu: ['Yeni', 'Şapka', 'İndirim'],
    shopProduct: 'Altı parçalı şapka',
    shopPrice: '1.250 ₺',
    shopServices: ['Ücretsiz kargo', 'Kolay iade', 'Mağazadan al', 'Hediye paketi'],
    shopBuy: 'Sepete ekle',
    ownBrandBelow: 'Kendi sitemden başla',
    needsScript:
      'Marka denemek için JavaScript gerekir. İkonlar, belgeler ve komut onsuz da çalışır.',
    navigation: 'Site',
    icons: 'İkonlar',
    docs: 'Belgeler',
    aiTools: 'Yapay zekâ',
    siteAddress: 'Kendi sitenin adresi',
    exampleSite: 'ornek.com',
    measure: 'İkonlarımı göster',
    whatItDoes: 'Rengi, köşeyi ve kalınlığı sitenden ölçer.',
    sector: 'Sektör',
    settings: 'İkon ayarları',
    line: 'Çizgi rengi',
    color: 'Renk',
    accent: 'Vurgu rengi',
    corner: 'Köşe',
    weight: 'Çizgi kalınlığı',
    cornerWords: ['keskin', 'az yuvarlak', 'yuvarlak'],
    weightWords: ['ince', 'orta', 'kalın'],
    giveToAi: 'Yapay zekâya ver',
    copiedForAi: 'Kopyalandı, sohbete yapıştır',
    aiNote:
      'Hazır bir mesaj kopyalar. Claude, ChatGPT ya da Gemini’ye yapıştır, ikonu projene o koysun.',
    aiNoteSet:
      'Hazır bir mesaj kopyalar. Claude, ChatGPT ya da Gemini’ye yapıştır, ikonları projene o kursun.',
    shareLook: 'Bu görünümü paylaş',
    shareNote: 'Bir bağlantı kopyalar. Açan kişi ikonları bu ayarlarla görür.',
    linkCopied: 'Bağlantı kopyalandı',
    accentUse: 'Düğmeler, seçili ve iki renkli ikonlar',
    measuredFrom: (reason) => `Sitede: ${reason}`,
    seeThemAll: 'Bütün ikonları gör',
    giveStar: 'GitHub’da yıldız ver',
    noAccent: 'Yok. İkinci rengi buradan ekle',
    none: 'yok',
    logoOwner: (name) =>
      `${name} logosu sahibine aittir. Şekli değişmez, boyunu ve rengini sen seçersin.`,
    logoRules: 'Sahibinin kuralları',
    logoSource: 'Alındığı yer',
    iconsInSet: 'Setteki ikonlar',
    setSize: (own, all) =>
      own
        ? `<b>${own}\u00a0özel\u00a0ikon,</b> aşağıda önce onlar gelir. Her siteye gerekenlerle ${all}`
        : `<b>Seninkini\u00a0seç.</b> Şimdilik her\u00a0siteye gereken ${all}\u00a0ikon`,
    sectorChanged: (sector, n) => `${sector}: ${n} ikon`,
    measuring: 'Ölçülüyor',
    pleaseWait: 'Siten açılıyor ve ölçülüyor. 10 saniye kadar sürer.',
    ready: (n) => `${n} ikon markana göre hazır.`,
    readyWithoutSector: 'Siten ölçüldü. Şimdi aşağıdan sektörünü seç.',
    addressFirst: 'Önce sitenin adresini yaz.',
    errors: {
      address: 'Bu adres açılmadı. Yazımını kontrol et.',
      'bot-check': 'Site ölçüme izin vermedi. Ayarları kendin seçebilirsin.',
      failed: 'Site ölçülemedi. Biraz sonra yeniden dene.',
      network: 'Siten şu an ölçülemiyor. Ayarları elle seç ya da komutu kullan.',
    },
    copied: 'Kopyalandı',
    notCopied: 'Kopyalanamadı',
    notDownloaded: 'İndirilemedi. Bir daha dene.',
    prompt: (...details) => `İkonlarımızı markamıza göre kur.
1. Çalıştır: ${command(...details, 'tr')}
2. Komut "Sor:" ile başlayan bir satır yazarsa bana sor.
3. Projedeki ikonların anlamlarını listele, setten toplu ara, karşılığı olanları değiştir.
4. Karşılığı olmayanı olduğu gibi bırak ve bana söyle. İkon uydurma.`,
    iconPrompt: (what, name, hint) =>
      `Projede "${what}" için terzicon setindeki "${name}" ikonunu kullan. Set kurulu değilse önce çalıştır: {command}. İkonu yeniden çizme, başka setten alma.${hint ? ` Bu ikon şunun içindir: ${hint}` : ''}`,
    iconTitle: (name) => `${name} ikonu`,
    iconDescription: (name, hasStates) =>
      `${name} ikonu: ${hasStates ? 'boş ve seçili hâliyle, ' : ''}SVG ve React olarak. Site adresini ver, markanın rengi ve köşesiyle gelsin.`,
    states: {
      default: 'Boş',
      'two-tone': 'İki renk',
      text: 'Yazı yanında',
      selected: 'Seçili',
      badge: 'Rozetli',
      'selected-badge': 'Seçili, rozetli',
      half: 'Yarım',
      own: 'Kendi rengi',
      plain: 'Tek renk',
    },
    size: 'Boy',
    textWeight: 'Yanındaki yazının kalınlığı',
    whatItShows: 'İkonun hâli',
    format: 'Kod dili',
    copyFormat: {
      svg: 'SVG’yi kopyala',
      react: 'React’i kopyala',
      vue: 'Vue’yu kopyala',
      svelte: 'Svelte’i kopyala',
      html: 'HTML’i kopyala',
    },
    download: 'İndir',
    formatHints: {
      svg: 'Figma, sunum ya da görsel klasörü için dosya. Renkleri olduğu gibi kalır.',
      react: 'Tek başına çalışan bileşen. Dosyayı projene koy, adıyla çağır.',
      vue: 'Tek başına çalışan bileşen. Dosyayı projene koy, adıyla çağır.',
      svelte: 'Tek başına çalışan bileşen. Dosyayı projene koy, adıyla çağır.',
      html: 'Sayfana ya da temana yapıştır. Çizgi, yanındaki yazının rengini alır.',
    },
    whichDrawing: 'Hangi çizim',
    addSign: 'İşaret ekle',
    noSign: 'İşaret yok',
    signPlaces: { corner: 'Köşede', inside: 'İçinde' },
    signs: {
      off: 'Kapalı, üstü çizili',
      plus: 'Ekle',
      minus: 'Çıkar',
      check: 'Tamam',
      cross: 'İptal',
      lock: 'Kilitli',
      search: 'Ara',
      clock: 'Zaman',
      alert: 'Sorun',
      heart: 'Favori',
      pencil: 'Düzenle',
      arrow: 'İlerle',
      down: 'İndir',
      swap: 'Değiştir',
      incoming: 'Gelen',
      outgoing: 'Giden',
      truck: 'Teslimat',
    },
    sizeNote: 'Büyük görüneceği için daha ince çizgiyle çizilir.',
    sourceOwn: 'Terzicon görünüşü',
    sourceHand: 'Senin ayarların',
    sourceMap: 'Seçtiğin görünüş',
    changeSource: 'Değiştir',
    sourceSite: (site) => `${site} sitesinden ölçüldü`,
    sourceExample: (name) => `Örnek marka: ${name}`,
    suggested: (value) => `öneri ${value}`,
    backToSuggested: 'Öneriye dön',
    suggestedAgain: 'Önerilen ayarlar geri geldi.',
    settingNames: (keys, isLogo) =>
      keys
        .map(
          (key) =>
            ({
              corner: 'köşe',
              weight: 'çizgi kalınlığı',
              ink: isLogo ? 'renk' : 'çizgi rengi',
              accent: 'vurgu rengi',
            })[key],
        )
        .join(', '),
    onlyHere: (names) => `Yalnız bu ikonda değişti: ${names}.`,
    forWholeSet: 'Bütün sete uygula',
    setChanged: (names) => `Tamam, bütün sete uygulandı: ${names}.`,
    cornerPair: (value) => `${value}, iki köşe keskin`,
    setStillChanged: 'Bu ikon öneriye döndü. Set hâlâ senin ayarında.',
    setBackToo: 'Seti de döndür',
    withWholeSet: 'Bütün set kuruluysa',
    withWholeSetHint: 'O zaman ikonu adıyla çağırırsın, dosya kopyalamazsın.',
    howToInstall: 'Set nasıl kurulur',
    commandHint: 'Bu ikonu SVG dosyası olarak projene yazar.',
    selectIcons: 'İkon seç',
    selectIconsWith: (n) => `İkon seç (${n})`,
    stopSelecting: 'Bitti',
    selectShown: 'Bunların hepsini seç',
    showSelected: 'Seçilenleri göster',
    showAll: 'Listeye dön',
    selected: (n) => (n ? `${n} seçildi` : 'İstediğin ikonlara tıkla'),
    downloadAll: 'SVG’leri indir',
    preparing: (done, all) => `Hazırlanıyor, ${done} / ${all}`,
    downloaded: (n) => `${n} SVG dosyası indi`,
    copySelection: 'Seçimi paylaş',
    clear: 'Temizle',
    fromList: (n) => `Listen için ${n} ikon`,
    notInList: (words) => `Bulunamadı: ${words.join(', ')}`,
    code: 'Kod',
    withText: 'Yazının yanında',
    command: 'Komut',
    easyToMixUp: 'Bunlarla karıştırma',
    related: 'Yakın ikonlar',
    foundBy: 'Bu sözlerle bulunur',
    everySector: 'Bu ikon her sektörün setinde var.',
    inSectors: (n) =>
      n > 1 ? 'Bu ikon şu sektörlerin setinde: ' : 'Bu ikon şu sektörün setinde: ',
    listDescription: (n) => `${n} ikon. Türkçe ya da İngilizce ara, sektöre göre süz.`,
    search: 'İkon ara',
    sayWhatYouNeed: 'Ne lazımsa yaz',
    didYouMean: 'Bunu mu arıyorsun?',
    otherAnswers: 'Ya da bunlardan biri',
    adjustIcon: 'Ayarla ve indir',
    searchExample: 'Örnek: kargom nerede',
    all: 'Hepsi',
    logos: 'Logolar',
    results: (n, logos = 0) =>
      [n || !logos ? `${n} ikon` : '', logos ? `${logos} logo` : ''].filter(Boolean).join(', '),
    ownResults: (n, sector) =>
      `${sector}: kendine özel ${n} ikon. Setine her siteye gereken ortak ikonlar da girer.`,
    everything: (n, logos) => `${n} ikon, ${logos} logo`,
    notInFilter: (filter) => `${filter} içinde yok.`,
    lookInAll: 'Hepsinde ara',
    noIcon: 'Bulunamadı. Daha kısa bir sözcük ya da ne işe yaradığını dene.',
    several: (n) => `Birkaç ikon uyuyor, ${n} sonuç:`,
    closest: (n) => `Tam karşılığı yok. Yakın ${n} ikon:`,
    notDrawn: (name, n) =>
      `${name ? `${name} sette yok.` : 'Bunun ikonu sette yok.'}${n ? ` En yakın ${n} ikon:` : ''}`,
    enterBrand: 'Markana uydur',
    yourBrand: (name) => `Marka: ${name}`,
  },
};

/** The reason for one setting without its name: "accent #F00: filled button" → "filled button" */
export const shortReason = (reason, language) =>
  explainReason(reason, language)
    .split(': ')
    .slice(1)
    .join(': ')
    .replace(/, button corner.*|, düğme boyunun yüzde \d+ kadarı/, '');

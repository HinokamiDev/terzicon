// Sectors decide which icons a brand gets. Core icons go to every brand.
// An icon names its sectors in its own file. `order` only decides which ones come first on the
// website; icons that are missing here follow in alphabetical order.
const list = (text) => text.trim().split(/\s+/);

export const sectors = {
  shopping: {
    en: 'Shopping',
    tr: 'Alışveriş',
    alias: 'alisveris',
    order: list(`
      cart add-to-cart favorite discount price price-drop flame crown return swap installments
      card cash turkish-lira wallet invoice gift reward-points warranty compare scan-code delivery
      fast-delivery package track-order 360-view made-in leave-with-neighbor contactless pallet
      barcode doorstep-delivery parcel-locker store-hours coins card-terminal cash-register
      find-a-store card-problem
    `),
  },
  fashion: {
    en: 'Fashion',
    tr: 'Moda',
    alias: 'moda',
    includes: ['shopping'],
    order: list(`
      size-guide clothing dress shoe cabinet glove beanie snowflake umbrella luggage backpack
      scissors pants handbag glasses hat sock tie jewelry ring step-counter high-heel boot
      flip-flops jacket skirt shorts belt hanger thread iron washing-instructions wristwatch
      necklace earrings foot-size swimsuit find-shoes running jersey skateboard
    `),
  },
  cosmetics: {
    en: 'Cosmetics',
    tr: 'Kozmetik',
    alias: 'kozmetik',
    includes: ['shopping'],
    order: list(`
      mascara foundation period-after-opening amount moisture paw bath flower medicine tooth
      scissors lipstick nail-polish perfume mirror experiment strawberry rabbit butterfly serum
      cream cream-tube eyeshadow-palette makeup-brush comb shampoo soap sunscreen skincare
      toothbrush razor lips spray spa cherry honey
    `),
  },
  baby: {
    en: 'Baby and kids',
    tr: 'Bebek ve çocuk',
    alias: 'bebek',
    includes: ['shopping'],
    order: list(`
      baby stroller baby-bottle pacifier toy diaper baby-clothes baby-food bath maternity
      size-guide clothing dress shoe glove beanie snowflake balloon puzzle dice soccer-ball school
      rainbow candy basketball rabbit butterfly ghost child-seat high-chair crib baby-bib swing
      playground-slide kite bucket-and-shovel kick-scooter drum skateboard milk
    `),
  },
  electronics: {
    en: 'Electronics',
    tr: 'Elektronik',
    alias: 'elektronik',
    includes: ['shopping'],
    order: list(`
      mobile-phone smartwatch laptop tv washing-machine air-conditioning vacuum-cleaner hair-dryer
      game-controller headphones music battery chip service insurance used-car broken-screen
      dropped-device theft moisture sports cabinet temperature router vr-headset devices fridge
      microwave bluetooth cast keyboard power plug previous-track next-track shuffle subtitles
      oven fan screwdriver security-camera iron wristwatch teapot dishwasher tablet screen-size
      charging-cable usb-drive memory-card drone projector blender speaker coffee-machine
      energy-rating signal audiobook vinyl-record power-outlet smart-home
    `),
  },
  books: {
    en: 'Books and culture',
    tr: 'Kitap ve kültür',
    alias: 'kitap',
    includes: ['shopping'],
    order: list(`
      book music headphones game-controller education toy ticket movie piano puzzle dice
      soccer-ball previous-track next-track shuffle subtitles school notebook library guitar
      theater basketball chess playing-card ghost jersey stadium whistle volleyball tennis
      seat-selection fireworks audiobook vinyl-record drum bowling golf yoga swimming skateboard
      boxing popcorn
    `),
  },
  home: {
    en: 'Home and living',
    tr: 'Ev ve yaşam',
    alias: 'ev',
    includes: ['shopping'],
    order: list(`
      coffee cabinet bath washing-machine air-conditioning vacuum-cleaner temperature amount tree
      flower bed wine-glass cooking-pot sofa lamp fridge microwave mirror door hammer cat dog plug
      stairs shower tea bottle chair plant candle faucet oven fan screwdriver paint-roller
      security-camera hanger iron washing-instructions corner-sofa-left corner-sofa-right armchair
      dining-table rug curtain pillow towel plate drinking-glass bowl pitcher teapot vase window
      nightstand dishwasher toolbox fragile blender coffee-machine energy-rating spoon
      paint-bucket ruler shampoo soap spray power-outlet toilet frying-pan radiator cleaning
      smart-home jar sink
    `),
  },
  automotive: {
    en: 'Automotive',
    tr: 'Otomotiv',
    alias: 'otomotiv',
    order: list(`
      car test-drive service spare-parts tire electric-vehicle plug-in-hybrid hybrid diesel fuel
      engine battery energy battery-range charging-station charging-time zero-emissions
      performance instrument-cluster touchscreen turning-circle seat traffic tow-truck used-car
      fleet rental warranty insurance 360-view price installments savings wallet delivery van
      warehouse distribution cargo-space height hook weight trailer checkered-flag chip train
      solar-panel temperature compare parking off-road-vehicle sedan pickup-truck engine-oil
      shock-absorber wiper brake car-battery headlight seat-belt child-seat gear-shift
      all-wheel-drive car-wash buy-a-car-online tire-pressure parking-sensor car-key toolbox
      kick-scooter camper bridge
    `),
  },
  logistics: {
    en: 'Logistics',
    tr: 'Lojistik',
    alias: 'lojistik',
    order: list(`
      delivery fast-delivery package track-order van warehouse distribution cargo-space weight
      height fleet train traffic price invoice cash card return leave-with-neighbor plane ship
      mailbox pickup-truck fax handshake running moped shipping-container forklift pallet barcode
      doorstep-delivery parcel-locker fragile rubber-stamp
    `),
  },
  finance: {
    en: 'Finance',
    tr: 'Finans',
    alias: 'finans',
    order: list(`
      card cash turkish-lira bank wallet invoice installments savings insurance price
      reward-points car gold-bars contactless pie-chart line-chart dollar euro safe fax handshake
      rubber-stamp dashboard sum stock-chart pound-sterling cryptocurrency money-transfer
      cash-withdrawal trending-down coins investment card-terminal money-bag bank-check
      cash-register protected-file card-problem
    `),
  },
  travel: {
    en: 'Travel',
    tr: 'Seyahat',
    alias: 'seyahat',
    order: list(`
      rain wind umbrella mountain tree plane hotel luggage ticket bed bus ship bicycle motorcycle
      taxi passport tent pool backpack elevator restaurant door dog parking restroom stairs
      wheelchair storm snowfall rainbow sunset helicopter sailboat anchor binoculars shower dollar
      euro safe seat-belt moped seat-selection pound-sterling cash-withdrawal sunscreen spa crib
      bucket-and-shovel kick-scooter golf swimming campfire beach subway departures arrivals
      camper mosque castle bridge cable-car
    `),
  },
  food: {
    en: 'Food',
    tr: 'Yeme içme',
    alias: 'gida',
    order: list(`
      motorcycle restaurant pizza bread apple cake ice-cream fish egg carrot wine-glass cheese
      cooking-pot burger fridge stopwatch balloon tea bottle meat chicken grapes lemon banana
      strawberry chef wheat candy oven plate drinking-glass bowl pitcher teapot moped
      coffee-machine chocolate coffee-bean tomato canned-food hazelnut chili takeout olive spoon
      cash-register high-chair frying-pan jar sandwich soup salad donut corn mushroom eggplant
      watermelon cherry pear pineapple honey milk fries popcorn soft-drink
    `),
  },
  software: {
    en: 'Software',
    tr: 'Yazılım',
    alias: 'yazilim',
    order: list(`
      devices medal cloud-upload cloud-download pulse clipboard keyboard code database rocket flag
      bug certificate presentation stopwatch target puzzle power pie-chart line-chart layers
      server terminal git-branch plug bold italic underline align-left align-center text
      numbered-list lesson chess community-care fax handshake name-badge overlap meeting
      rubber-stamp dashboard sidebar columns flip merge split align-right align-justify indent
      strikethrough heading sum eyedropper paint-bucket brush eraser magic-wand ruler timeline
      kanban-board signal workflow inbox trending-down online-course cleaning new-folder
      find-person protected-file new-email
    `),
  },
  health: {
    en: 'Health',
    tr: 'Sağlık',
    alias: 'saglik',
    order: list(`
      maternity baby temperature moisture sports insurance hospital checkup medicine vaccine
      ambulance pulse tooth bandage virus microscope apple glasses stopwatch experiment dna brain
      pharmacy wheelchair face-mask step-counter community-care doctor lungs bone ear lab-test
      blood-pressure blood fax running cream-tube soap toothbrush lips spa yoga swimming boxing
      salad
    `),
  },
  education: {
    en: 'Education',
    tr: 'Eğitim',
    alias: 'egitim',
    order: list(`
      education book medal backpack microscope certificate presentation target school notebook
      library atom experiment telescope dna brain desk-globe lesson lab-test fax name-badge
      meeting brush eraser ruler drawing-compass exam online-course
    `),
  },
};

/** Finds a sector by its English or Turkish key. */
export const findSector = (key) =>
  Object.keys(sectors).find((name) => name === key || sectors[name].alias === key);

/** Whether an icon belongs to a set made for these sectors. */
export function belongsTo(iconSectors, chosen) {
  const open = new Set(['core']);
  const add = (key) => {
    open.add(key);
    sectors[key].includes?.forEach(add);
  };
  chosen.forEach(add);
  return iconSectors.some((key) => open.has(key));
}

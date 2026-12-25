// Groups on the icon list of the website, and the order inside each group.
// An icon names its topic in its own file. Naming it here too only decides where it stands; an icon
// that is missing here goes to the end of its topic.
const list = (text) => text.trim().split(/\s+/);

export const topics = [
  {
    en: 'Cart and product',
    tr: 'Sepet ve ürün',
    order: list(`
      cart add-to-cart added-to-cart favorite add-to-favorites compare size-guide made-in
      period-after-opening amount 360-view scan-code barcode
    `),
  },
  {
    en: 'Price and offers',
    tr: 'Fiyat ve kampanya',
    order: list(`
      price discount price-drop reward-points gift crown flame megaphone celebration
    `),
  },
  {
    en: 'Payment',
    tr: 'Ödeme',
    order: list(`
      card add-card payment-received card-security secure-payment installments cash turkish-lira
      wallet add-funds bank invoice invoice-paid savings calculator gold-bars contactless dollar
      euro safe stock-chart pound-sterling cryptocurrency money-transfer cash-withdrawal coins
      investment card-terminal money-bag bank-check cash-register card-problem
    `),
  },
  {
    en: 'Orders and delivery',
    tr: 'Sipariş ve teslimat',
    order: list(`
      track-order package preparing-order shipped delivered damaged-package order-canceled
      delivery fast-delivery return swap warehouse distribution leave-with-neighbor moped
      doorstep-delivery parcel-locker fragile
    `),
  },
  {
    en: 'Stores and places',
    tr: 'Mağaza ve konum',
    order: list(`
      store available-in-store follow-store location add-address address-selected my-location
      directions map building elevator parking restroom stairs store-hours mosque bridge
      search-location find-a-store
    `),
  },
  {
    en: 'Account and security',
    tr: 'Hesap ve güvenlik',
    order: list(`
      account edit-account account-verified account-security log-in log-out lock unlock shield
      warranty insurance id-card theft cookie group invite verified woman young-person fingerprint
      block family password face-recognition find-person
    `),
  },
  {
    en: 'Contact',
    tr: 'İletişim',
    order: list(`
      support phone request-a-call message message-sent chat email email-verified video-call
      notification reminder send share question like star quote link sign-language dislike robot
      mention hash reply forward-message smile sad-face mailbox incoming-call outgoing-call
      end-call contacts donate fax inbox mute-notifications new-email new-message
    `),
  },
  {
    en: 'Search and navigation',
    tr: 'Arama ve gezinme',
    order: list(`
      search menu categories home filter sort grid more side-panel chevron-right chevron-left
      chevron-up chevron-down arrow-right arrow-left select back-to-top external-link zoom-in
      zoom-out full-screen mouse exit-full-screen last-page first-page nested-item tile-view
      compass qr-code arrow-down arrow-up cursor touch move
    `),
  },
  {
    en: 'Status and actions',
    tr: 'Durum ve işlem',
    order: list(`
      check checkbox success error warning info close plus minus delete edit save bookmark copy
      print download upload refresh loading settings eye language accessibility ai color eye-off
      radio-button pin under-construction undo redo drag-handle toggle crop rotate flip contrast
      offline signal font
    `),
  },
  {
    en: 'Time and documents',
    tr: 'Zaman ve belge',
    order: list(`
      clock appointment add-to-calendar appointment-confirmed appointment-canceled history
      hourglass document add-document document-approved document-issue look-up-document form
      checklist chart briefcase attachment table folder stopwatch alarm-clock news archive
      numbered-list signature legal rubber-stamp new-folder protected-file
    `),
  },
  {
    en: 'Sound and video',
    tr: 'Ses ve görüntü',
    order: list(`
      play pause sound sound-off camera music headphones microphone cast image previous-track
      next-track shuffle repeat subtitles live 3d-view audiobook vinyl-record add-photo
    `),
  },
  {
    en: 'Clothing and care',
    tr: 'Giyim ve bakım',
    order: list(`
      clothing dress shoe glove beanie snowflake mascara foundation moisture bath sports backpack
      scissors lipstick nail-polish perfume mirror pants handbag glasses hat sock tie jewelry ring
      high-heel boot flip-flops jacket skirt shorts belt hanger thread washing-instructions
      wristwatch necklace earrings foot-size swimsuit find-shoes serum cream cream-tube
      eyeshadow-palette makeup-brush comb shampoo soap sunscreen skincare toothbrush razor lips
      spray
    `),
  },
  {
    en: 'Baby and kids',
    tr: 'Bebek ve çocuk',
    order: list(`
      baby stroller baby-bottle pacifier baby-food diaper baby-clothes toy maternity high-chair
      crib baby-bib swing playground-slide kite bucket-and-shovel
    `),
  },
  {
    en: 'Home and electronics',
    tr: 'Ev ve elektronik',
    order: list(`
      washing-machine air-conditioning vacuum-cleaner hair-dryer cabinet coffee temperature
      mobile-phone smartwatch laptop tv game-controller chip dropped-device broken-screen paw book
      education router vr-headset devices light-bulb bed sofa lamp fridge microwave wi-fi
      bluetooth keyboard door hammer power plug shower chair candle faucet oven fan screwdriver
      paint-roller security-camera iron dishwasher toolbox tablet screen-size charging-cable
      usb-drive memory-card drone projector blender speaker coffee-machine power-outlet toilet
      radiator cleaning smart-home sink
    `),
  },
  {
    en: 'Vehicles',
    tr: 'Araç',
    order: list(`
      car find-a-car certified-car rental-period test-drive used-car rental service spare-parts
      tire engine seat instrument-cluster touchscreen turning-circle performance checkered-flag
      traffic tow-truck fleet off-road-vehicle sedan pickup-truck engine-oil shock-absorber wiper
      brake car-battery headlight seat-belt child-seat gear-shift all-wheel-drive car-wash
      buy-a-car-online tire-pressure parking-sensor car-key
    `),
  },
  {
    en: 'Fuel and energy',
    tr: 'Yakıt ve enerji',
    order: list(`
      electric-vehicle plug-in-hybrid hybrid diesel fuel charging-station charging-time battery
      battery-range energy zero-emissions solar-panel sustainability energy-rating
    `),
  },
  {
    en: 'Vans and cargo',
    tr: 'Ticari araç ve yük',
    order: list(`
      van trailer train cargo-space weight height hook shipping-container forklift pallet
    `),
  },
  {
    en: 'Weather and nature',
    tr: 'Hava ve doğa',
    order: list(`
      sun moon recycling cloud rain wind umbrella mountain tree flower cat dog storm snowfall
      rainbow sunset plant rabbit butterfly
    `),
  },
  {
    en: 'Games and culture',
    tr: 'Oyun ve kültür',
    order: list(`
      medal balloon movie piano trophy puzzle dice soccer-ball guitar theater basketball chess
      playing-card ghost jersey stadium whistle volleyball tennis seat-selection fireworks drum
      bowling golf swimming skateboard boxing
    `),
  },
  {
    en: 'Software and work',
    tr: 'Yazılım ve iş',
    order: list(`
      cloud-upload cloud-download clipboard code database rocket flag bug certificate presentation
      target trending-up pie-chart line-chart layers server terminal git-branch browser bold
      italic underline align-left align-center text handshake name-badge overlap meeting dashboard
      sidebar columns merge split align-right align-justify indent strikethrough heading sum
      eyedropper paint-bucket brush eraser magic-wand timeline kanban-board workflow trending-down
    `),
  },
  {
    en: 'Travel',
    tr: 'Seyahat',
    order: list(`
      plane hotel luggage ticket bus ship bicycle motorcycle taxi passport tent pool helicopter
      sailboat anchor binoculars kick-scooter campfire beach subway departures arrivals camper
      castle cable-car
    `),
  },
  {
    en: 'Health',
    tr: 'Sağlık',
    order: list(`
      hospital checkup medicine vaccine ambulance pulse tooth bandage virus microscope brain
      pharmacy wheelchair face-mask footprints step-counter community-care doctor lungs bone ear
      lab-test blood-pressure blood running spa yoga
    `),
  },
  {
    en: 'Food and drink',
    tr: 'Yeme içme',
    order: list(`
      restaurant pizza bread apple cake ice-cream fish egg carrot wine-glass cheese cooking-pot
      burger tea bottle meat chicken grapes lemon banana strawberry chef wheat candy chocolate
      coffee-bean tomato canned-food hazelnut chili takeout olive spoon jar sandwich soup salad
      donut corn mushroom eggplant watermelon cherry pear pineapple honey milk fries popcorn
      soft-drink
    `),
  },
  {
    en: 'School and science',
    tr: 'Eğitim ve bilim',
    order: list(`
      school notebook library atom experiment telescope dna desk-globe lesson ruler
      drawing-compass exam online-course
    `),
  },
  {
    en: 'Furniture and tableware',
    tr: 'Mobilya ve sofra',
    order: list(`
      corner-sofa-left corner-sofa-right armchair dining-table rug curtain pillow towel plate
      drinking-glass bowl pitcher teapot vase window nightstand frying-pan
    `),
  },
  {
    en: 'AI logos',
    tr: 'Yapay zekâ logoları',
    order: list(`
      logo-claude logo-chatgpt logo-gemini logo-github-copilot logo-cursor logo-perplexity
      logo-mistral logo-deepseek logo-anthropic logo-ollama logo-hugging-face logo-windsurf
      logo-replit logo-v0
    `),
  },
  {
    en: 'Social logos',
    tr: 'Sosyal medya logoları',
    order: list(`
      logo-instagram logo-facebook logo-x logo-youtube logo-tiktok logo-whatsapp logo-telegram
      logo-messenger logo-threads logo-discord logo-reddit logo-pinterest logo-snapchat
      logo-twitch logo-bluesky logo-mastodon logo-signal logo-wechat logo-line logo-viber
      logo-vimeo logo-tumblr logo-substack logo-dribbble logo-behance
      logo-product-hunt logo-patreon logo-ko-fi logo-buy-me-a-coffee
    `),
  },
  {
    en: 'Payment logos',
    tr: 'Ödeme ve mağaza logoları',
    order: list(`
      logo-visa logo-mastercard logo-american-express logo-paypal logo-apple-pay logo-google-pay
      logo-stripe logo-klarna logo-app-store logo-google-play logo-shopify logo-woocommerce
      logo-ebay logo-etsy logo-aliexpress
    `),
  },
  {
    en: 'Software logos',
    tr: 'Yazılım ve tasarım logoları',
    order: list(`
      logo-react logo-vue logo-svelte logo-angular logo-html logo-css logo-javascript
      logo-typescript logo-svg logo-node logo-npm logo-pnpm logo-yarn logo-bun logo-deno logo-vite
      logo-next logo-nuxt logo-astro logo-solid logo-tailwind logo-three logo-storybook
      logo-graphql logo-python logo-php logo-ruby logo-rails logo-laravel logo-django logo-go
      logo-rust logo-swift logo-kotlin logo-flutter logo-dart logo-unity logo-unreal logo-blender
      logo-docker logo-kubernetes logo-git logo-github logo-gitlab logo-bitbucket logo-vercel
      logo-netlify logo-cloudflare logo-google-cloud logo-firebase logo-supabase logo-mongodb
      logo-postgres logo-mysql logo-redis logo-linux logo-ubuntu logo-android logo-apple
      logo-stack-overflow logo-figma logo-sketch logo-framer logo-webflow logo-wordpress logo-wix
      logo-squarespace logo-notion logo-trello logo-jira logo-asana logo-clickup logo-linear
      logo-zoom
    `),
  },
  {
    en: 'Apps logos',
    tr: 'Uygulama ve hizmet logoları',
    order: list(`
      logo-google logo-chrome logo-safari logo-firefox logo-opera logo-gmail logo-google-maps
      logo-google-drive logo-google-analytics logo-meta logo-spotify logo-apple-music
      logo-soundcloud logo-netflix logo-steam logo-playstation logo-uber logo-airbnb logo-booking
      logo-tripadvisor logo-dhl logo-ups logo-fedex
    `),
  },
];

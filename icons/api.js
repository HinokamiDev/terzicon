import { circle, mirrorPath, round } from '#draw';

export const about = {
  name: { en: 'API', tr: 'API' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['application programming interface', 'integration', 'endpoint', 'developer api'],
    tr: ['entegrasyon', 'uygulama arayüzü', 'uç nokta', 'geliştirici api'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const top = round(2.6 + half);
  const tip = round(2 + (p.roundCaps ? half : 0));
  const brace =
    `M7.2 ${top}H7A2.4 2.4 0 0 0 4.6 ${round(top + 2.4)}V9.2C4.6 11 3.6 12 ${tip} 12` +
    `C3.6 12 4.6 13 4.6 14.8V${round(21.6 - top)}A2.4 2.4 0 0 0 7 ${round(24 - top)}H7.2`;
  return {
    // Two ends that are connected, between the braces of a data format.
    lines: [brace, mirrorPath(brace), 'M9 12H15'],
    solid: [circle(9.1, 12, 1.8), circle(14.9, 12, 1.8)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'api key', 'api docs', 'connect two apps', 'connect systems', 'curly braces',
    'curly brackets with dots', 'rest api', 'json', 'developer access', 'third party integration',
    'api settings', 'services talk to each other', 'sdk', 'api connection',
    'data exchange between apps', 'api request', 'make two apps talk', 'for developers', 'graphql',
    'web service', 'hook up my store', 'fetch data from outside', 'developer portal',
    'access token', 'api endpoint', 'backend interface', 'connect to our crm',
    'connect external service',
  ],
  tr: [
    'api anahtarı', 'api belgeleri', 'iki uygulamayı bağla', 'sistemleri birbirine bağla',
    'süslü parantez', 'süslü ayraç içinde bağlantı', 'rest api', 'json', 'geliştirici erişimi',
    'dış servis bağlantısı', 'api ayarları', 'programlar birbiriyle konuşsun', 'yazılım bağlantısı',
    'api isteği', 'muhasebe programını bağla', 'sistem entegrasyonu',
    'iki program birbirini görmüyor', 'siteye kargo sistemi bağla', 'ödeme sistemini siteye ekle',
    'ey pi ay', 'webservis', 'web servis', 'servis ucu', 'geliştiriciler için',
    'yazılımcı dokümanı', 'erp bağlantısı', 'pazaryeri bağlantısı', 'servis entegrasyonu',
    'token al', 'dışarıdan veri çek', 'kıvırcık parantez',
  ],
};

import { circle, round } from '#draw';

export const about = {
  name: { en: 'Webhook', tr: 'Webhook' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['web hook', 'callback url', 'event trigger', 'http callback'],
    tr: ['web kancası', 'geri çağrı adresi', 'olay tetikleyici'],
  },
};

const NODE = 6.2; // distance of the nodes from the middle

export function draw(p) {
  const [hook, sweep] = p.simple ? [4.2, 145] : [4, 170];
  const at = (x, y, r, degrees) => {
    const a = (degrees * Math.PI) / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  };
  const xy = (point) => point.map(round).join(' ');
  const nodes = [-90, 30, 150].map((turn) => ({ turn, center: at(12, 13.2, NODE, turn) }));
  const tangent = (Math.acos(hook / (NODE * Math.sqrt(3))) * 180) / Math.PI;
  return {
    // Each hook goes around its own node and leaves it for the next one.
    lines: nodes.map(({ turn, center }, i) => {
      const leave = turn + 150 - tangent;
      return `M${xy(at(...center, hook, leave - sweep))}A${hook} ${hook} 0 0 1 ${xy(at(...center, hook, leave))}L${xy(nodes[(i + 1) % 3].center)}`;
    }),
    solid: nodes.map(({ center }) => circle(...center.map(round), 1.7)),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'webhook', 'webhooks', 'connect two apps', 'send events to a url', 'notify my server',
    'app integration', 'automation trigger', 'event subscription', 'three linked nodes',
    'updates to my server', 'developer settings', 'outgoing webhook', 'incoming webhook',
    'connect services', 'endpoint', 'linked hooks', 'post request on event',
    'payment received ping server', 'webhook not firing', 'test webhook', 'webhook secret',
    'call my url when', 'three curved hooks', 'systems talking to each other',
    'order event trigger', 'event payload', 'developer integrations', 'reverse api',
  ],
  tr: [
    'webhook ekle', 'webhook adresi', 'uygulamaları bağla', 'olay olunca haber ver',
    'sunucuma bildir', 'entegrasyon', 'otomasyon tetikleyici', 'servisleri birbirine bağla',
    'olay aboneliği', 'üç bağlı nokta', 'geliştirici ayarları', 'anlık veri gönder',
    'otomatik istek gönder', 'dış sisteme bildir', 'kanca', 'uç nokta', 'vebhuk', 'web huk',
    'ödeme gelince sunucuya bildir', 'sipariş düşünce tetikle', 'iki sistem konuşsun',
    'http post gönder', 'webhook gelmiyor', 'webhook testi', 'api olayları',
    'otomatik haber uçuran bağlantı', 'birbirine dolanan üç kanca',
    'muhasebe programına otomatik aktar', 'geri bildirim adresi yazılım',
  ],
};

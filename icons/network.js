import { circle } from '#draw';

export const about = {
  name: { en: 'Network', tr: 'Ağ' },
  topic: 'Software and work',
  sectors: ['software', 'electronics'],
  words: {
    en: ['mesh', 'nodes', 'connections', 'graph'],
    tr: ['bağlantılar', 'düğümler', 'ağ yapısı'],
  },
};

/** A closed net, which is what sets it apart from share and distribution. */
export function draw() {
  const nodes = [
    [4.4, 5.8],
    [19, 4.4],
    [19.6, 18.2],
    [6, 19.6],
  ];
  const [a, b, c, d] = nodes.map((point) => point.join(' '));
  return {
    body: [circle(12, 12, 3.2)],
    lines: [`M${a}L${b}L${c}L${d}L${a}`, `M${a}L9.8 10.2M${c}L14.2 13.8`],
    solid: nodes.map(([x, y]) => circle(x, y, 2.4)),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'network', 'mesh network', 'connected nodes', 'node graph', 'connections', 'peer to peer',
    'computer network', 'network topology', 'knowledge graph', 'everything is connected',
    'web of dots', 'linked devices', 'my connections', 'professional network',
    'dots joined by lines', 'decentralized', 'relationship map', 'computers cant see each other',
    'balls joined with lines', 'spider web of points', 'lan', 'neural net', 'our partners',
    'dealer network', 'it infrastructure', 'hub and spokes', 'shared printer setup',
  ],
  tr: [
    'ağ', 'ağ yapısı', 'birbirine bağlı noktalar', 'düğümler', 'bağlantılar', 'bilgisayar ağı',
    'yerel ağ', 'ağ topolojisi', 'bağlantı haritası', 'çevrem', 'iş çevresi',
    'noktalar ve çizgiler', 'eşler arası', 'her şey birbirine bağlı', 'ilişki haritası',
    'merkezi olmayan', 'bilgi grafiği', 'ağ ayarları', 'internet yok bakar mısın',
    'bilgisayarlar birbirini görmüyor', 'çizgilerle bağlı toplar', 'örümcek ağı gibi noktalar',
    'netvörk', 'network çevresi', 'iş bağlantıları kurmak', 'bayi ağımız', 'ortaklarımız',
    'kablolama hizmeti', 'blokzincir', 'paylaşımlı yazıcı bağlantısı', 'iş ortaklığı programı',
  ],
};

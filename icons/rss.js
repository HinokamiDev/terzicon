import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'RSS', tr: 'RSS' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['rss feed', 'news feed', 'web feed', 'subscribe to feed'],
    tr: ['rss akışı', 'haber akışı', 'site akışı', 'akışa abone ol'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const half = p.weight / 2;
  const arc = (r) =>
    `M${round(2.4 + c)} ${round(21.6 - r)}A${r} ${r} 0 0 1 ${round(2.4 + r)} ${round(21.6 - c)}`;
  return {
    lines: [arc(round(11.4 - half)), arc(round(19.2 - half))],
    solid: [circle(5.2, 18.8, 2.8)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'feed', 'blog feed', 'dot and two waves', 'follow this blog', 'get new posts', 'feed reader',
    'podcast feed', 'syndication', 'subscribe to blog', 'latest posts', 'news reader',
    'waves in the corner', 'site updates', 'atom feed', 'article feed', 'follow the site',
    'xml feed', 'orange square with waves', 'old blog symbol', 'read blogs in one place',
    'quarter circles', 'really simple syndication', 'feed url', 'news aggregator',
    'keep up with blogs', 'broadcast from the corner', 'copy feed address',
  ],
  tr: [
    'rss beslemesi', 'blog akışı', 'blogu takip et', 'yeni yazılardan haberdar ol', 'akış okuyucu',
    'besleme', 'podcast akışı', 'köşede iki dalga', 'nokta ve iki yay', 'son yazılar',
    'haber okuyucu', 'siteyi takip et', 'yayın akışı', 'yeni içerik akışı', 'yazı akışı',
    'ar es es', 'xml akışı', 'siteye girmeden haberleri oku', 'turuncu yayın işareti',
    'eskiden blogların köşesindeydi', 'köşeden yayılan dalgalar', 'çeyrek daire çizgiler',
    'yeni yazı çıkınca görmek', 'haberleri tek yerde topla', 'feed adresi', 'atom akışı',
    'abone ol blog', 'sinyal gibi köşe çizgileri', 'içerik beslemesi',
  ],
};

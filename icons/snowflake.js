import { round } from '#draw';

export const about = {
  name: { en: 'Snowflake', tr: 'Kar tanesi' },
  label: { en: 'Winter', tr: 'Kış' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'baby'],
  words: { en: ['snow', 'winter', 'cold'], tr: ['kış', 'soğuk', 'yılbaşı', 'kar'] },
  aliases: { sfSymbols: ['snowflake'] },
};

export function draw(p) {
  const reach = p.roundCaps ? 10 - p.weight / 2 : 10;
  const at = (r, a) => `${round(12 + r * Math.cos(a))} ${round(12 + r * Math.sin(a))}`;
  const lines = [];
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 - Math.PI / 2;
    lines.push(`M12 12L${at(reach, a)}`);
    const x = 12 + 5.4 * Math.cos(a);
    const y = 12 + 5.4 * Math.sin(a);
    const twig = p.simple ? 2.8 : 3.2;
    for (const b of [-0.87, 0.87])
      lines.push(
        `M${round(x + twig * Math.cos(a + b))} ${round(y + twig * Math.sin(a + b))}L${round(x)} ${round(y)}`,
      );
  }
  return {
    lines,
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'snowflake', 'snow', 'winter', 'cold', 'ice', 'freeze', 'frost', 'snowfall', 'winter season',
    'cooling', 'cold mode', 'christmas season', 'snow crystal', 'its freezing outside',
    'ski holiday', 'frozen food', 'keep frozen', 'air conditioning cold', 'blizzard',
    'white flakes falling', 'chilly', 'winter collection', 'below zero', 'snow mode', 'icy roads',
  ],
  tr: [
    'kar tanesi', 'kar', 'kış', 'soğuk', 'buz', 'kar yağışı', 'yılbaşı', 'kış sezonu',
    'kışlık ürünler', 'dondurucu', 'soğutma', 'klima soğuk mod', 'don', 'hava çok soğuk',
    'altı kollu kristal', 'dışarısı buz gibi', 'üşütüyor', 'klima üflesin soğuk', 'kayak tatili',
    'donmuş ürün', 'donuk gıda', 'buzluk', 'zemheri', 'ayaz', 'karda sürüş', 'kar lastiği mevsimi',
    'beyaz yağış', 'tipi', 'soğuk zincir', 'gökten düşen beyaz', 'kışın yenileri',
    'derin dondurucu',
  ],
};

import { circle, round } from '#draw';

export const about = {
  name: { en: 'Hook', tr: 'Kanca' },
  topic: 'Vans and cargo',
  sectors: ['automotive'],
  words: { en: ['anchor point', 'tie down'], tr: ['bağlama noktası', 'yük sabitleme', 'çengel'] },
};

export function draw(p) {
  return {
    lines: [circle(12, 5.4, round(3.4 - p.weight / 2)), 'M12 8.8V12.6A4.5 4.5 0 1 1 7.5 17.1'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hook', 'anchor point', 'tie down', 'hanger', 'load hook', 'hanging', 'crook', 'cargo anchor',
    'lashing point', 'peg', 'crane hook', 'hang up', 'stop things sliding', 'somewhere to tie rope',
    'curved metal thing', 'pirate hand', 'hang on the wall', 'strap point', 'fishing hook shape',
    'secure the load', 'catch', 'latch onto', 'coat peg', 'bent metal',
  ],
  tr: [
    'kanca', 'çengel', 'askı', 'bağlama noktası', 'yük sabitleme', 'asmak', 'asmalık',
    'bağlama halkası', 'yükü bağla', 'eğri demir', 'olta ucu gibi', 'askı yeri', 'vinç kancası',
    'tutturma noktası', 'yük kaymasın', 'ipi nereye bağlarım', 'duvara asacağım', 'takılıp asılan',
    'çengelli demir', 'balık iğnesi', 'korsan eli', 'eşyayı sabitlemek istiyorum',
    'kasada bağlama yeri', 'halat tak', 'spanzet yeri', 'portmanto ucu', 'soru işareti gibi demir',
    'ucu kıvrık metal', 'sallandırmak', 'kasap çengeli',
  ],
};

import { evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Accordion', tr: 'Akordeon' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['squeezebox', 'concertina', 'bellows'],
    tr: ['akordiyon', 'körüklü çalgı', 'garmon'],
  },
};

/** Open bellows between the bass end and a keyboard with a few big keys. */
export function draw(p) {
  const folds = p.simple ? [3.6, 6.2, 9, 11.8, 15] : [3.6, 5.4, 7.4, 9.4, 11.4, 13.4, 15];
  const zigzag = (from, to) =>
    line(
      folds.map((x, i) => [x, i % 2 ? to : from]),
      noRadius(p),
    );
  const pleats = p.simple ? [9] : [7.4, 11.4];
  return {
    body: [path(rect(14.4, 3.4, 7.6, 17.2), evenRadius(p, 1.6))],
    dots: [6.6, 10.6, 14.6].map((y) => path(rect(18, y, 4, 2.8), noRadius(p))),
    fineLines: [zigzag(8, 5.4), zigzag(16, 18.6), ...pleats.map((x) => `M${x} 8V16`)],
    solid: [path(rect(2, 4, 3, 16), evenRadius(p, 1.4))],
  };
}
export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'accordion', 'squeezebox', 'squeeze box', 'concertina', 'bellows', 'folk music',
    'street musician', 'polka', 'button accordion', 'piano accordion', 'folk instrument',
    'french cafe music', 'accordion player', 'tango', 'pull and push instrument',
    'folds in and out', 'keys on the side', 'strapped to the chest', 'play the accordion',
    'accordion lessons', 'paris street music', 'pleated middle instrument', 'oktoberfest band',
    'air powered keyboard instrument',
  ],
  tr: [
    'akordeon', 'akordiyon', 'körüklü çalgı', 'garmon', 'halk müziği', 'sokak müzisyeni',
    'tuşlu körük', 'düğün müziği', 'körük', 'akordeon çalmak', 'akordeoncu', 'tango müziği',
    'rumeli havası', 'kafkas müziği', 'meyhane müziği', 'açılıp kapanan çalgı',
    'göğüste çalınan çalgı', 'iki elle çekip itilen', 'körüğü açıp kapatmak',
    'yanında piyano tuşları olan', 'kıvrımlı körüklü çalgı', 'omuza asılan tuşlu çalgı',
    'akordeon çalan', 'akordeon dersi', 'trakya düğünü', 'paris sokak müziği',
    'karadeniz horon müziği', 'havayla çalışan tuşlu çalgı', 'vapurda çalan müzisyen',
  ],
};

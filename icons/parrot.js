import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Parrot', tr: 'Papağan' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['macaw', 'parakeet', 'cockatoo', 'talking bird'],
    tr: ['jako', 'ara papağanı', 'kakadu', 'konuşan kuş'],
  },
};

/** On a perch: hooked beak, swept crest, dark wing and a tail that hangs below. */
export function draw(p) {
  const c = round(2 + capInset(p));
  return {
    body: [
      'M7.4 7.4C7.4 4.8 9.4 3 12 3C14.8 3 16.4 4.8 17 7.4C17.4 9.4 19 11.6 19.2 14.6L19.4 18.2H11.8C8.8 17.4 7 15 7 12.4C7 11 7.4 9.6 7.4 7.4z',
    ],
    solid: [
      'M9.8 3.8C5.8 3 3.4 5 3.4 8.2C3.4 10 4 11.4 5.2 12.6C5.4 10.8 6.4 9.8 9 9.6z',
      'M10.8 3.4C12.4 1.8 14.8 1.2 17.6 1.8C16.8 2.4 16.4 3 16.4 3.6C18 3.8 19 4.6 19.8 6C18.4 5.8 17.4 6.2 16.6 7z',
      'M17.6 9.6C14.2 9.6 12.2 11.2 12 13.8C14 14.2 15.2 15.6 15.4 18.2H19.4C19.6 14.6 18.6 11.6 17.6 9.6z',
      'M13.8 18.2H19.4L20.4 22.4H16z',
    ],
    dots: [circle(11.6, 7, 1.15)],
    lines: [`M${c} 18.2H${round(24 - c)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'parrot', 'macaw', 'talking bird', 'pirate bird', 'colorful bird', 'mimic', 'repeat after me',
    'tropical parrot', 'curved beak', 'pet parrot', 'copycat', 'cockatoo', 'polly wants a cracker',
    'african grey', 'repeats what you say', 'jungle bird', 'bird on a shoulder', 'lovebird',
    'exotic pet', 'says hello', 'rainbow feathers', 'captain shoulder bird', 'rio movie', 'budgie',
    'learns words', 'talks back', 'amazon bird', 'bright green bird', 'caged talking pet',
  ],
  tr: [
    'papağan', 'konuşan kuş', 'korsan kuşu', 'renkli kuş', 'kırmızı papağan', 'kıvrık gagalı',
    'taklit eden kuş', 'tekrar et', 'jako', 'ara papağanı', 'söylediğimi tekrarlıyor',
    'egzotik kuş', 'kakadu', 'sultan papağanı', 'papağan gibi tekrarlamak', 'omzuna konan kuş',
    'papağan yemi', 'cennet papağanı', 'orman kuşu renkli', 'merhaba diyen kuş',
    'yeşil konuşan kuş', 'kafeste konuşan', 'lafı tekrar eden', 'kaptanın omzundaki kuş',
    'rengarenk tüylü', 'çekirdek yiyen kuş', 'muhabbet kuşu', 'tropik orman kuşu', 'papağanlar',
    'rio filmi', 'ne duysa söyleyen', 'brezilya kuşu', 'ezberci',
  ],
};

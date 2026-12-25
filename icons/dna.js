import { capInset, round } from '#draw';

export const about = {
  name: { en: 'DNA', tr: 'DNA' },
  topic: 'School and science',
  sectors: ['health', 'education'],
  words: { en: ['genetics', 'gene', 'heredity'], tr: ['genetik', 'gen', 'kalıtım', 'soy'] },
};

export function draw(p) {
  return {
    lines: [
      `M6.4 ${round(2 + capInset(p))}C6.4 9.6 17.6 14.4 17.6 ${round(22 - capInset(p))}`,
      `M17.6 ${round(2 + capInset(p))}C17.6 9.6 6.4 14.4 6.4 ${round(22 - capInset(p))}`,
      p.simple ? 'M8 5.6H16M8 18.4H16' : 'M7.4 4.8H16.6M9.4 8.2H14.6M9.4 15.8H14.6M7.4 19.2H16.6',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'twisted ladder', 'two strands twisted', 'where do i come from', 'paternity test',
    'family traits', 'inherited disease', 'genetic counselling', 'life science', 'genetic code',
    'in our blood', 'who are my ancestors', 'personalised medicine', 'gene', 'genetics',
    'double helix', 'genome', 'heredity', 'biology', 'biotech', 'chromosome', 'dna test',
    'ancestry', 'molecule',
  ],
  tr: [
    'burgulu merdiven', 'dolanmış iki ip', 'aileden geçen hastalık', 'anneden babadan geçen',
    'akraba mıyız', 'babalık testi', 'kökenimi öğren', 'atalarım nereden gelmiş',
    'genetik danışmanlık', 'gen tedavisi', 'kimin çocuğu', 'özümüzde var', 'tüp bebek',
    'kişiye özel tedavi', 'dna', 'gen', 'genetik', 'sarmal', 'çift sarmal', 'kalıtım', 'biyoloji',
    'genetik test', 'soy bağı', 'hücre', 'kromozom', 'evrim', 'biyoteknoloji', 'dna testi',
    'genler',
  ],
};

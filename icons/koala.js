import { circle, ellipse } from '#draw';

export const about = {
  name: { en: 'Koala', tr: 'Koala' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['koala bear', 'australia', 'marsupial'],
    tr: ['koala ayısı', 'avustralya', 'keseli hayvan'],
  },
};

/** Big fluffy ears and a long dark nose. */
export function draw() {
  return {
    body: [
      'M12 4.4C13.5 4.4 14.8 4.7 15.9 5.2C16.6 3.2 18.4 2.4 19.8 3.2C21.2 3.2 22.2 4.2 22.1 5.6C22.9 6.8 22.9 8.4 21.9 9.4C21.9 11 21 12.2 19.5 12.4C19.7 18 16.8 21.6 12 21.6C7.2 21.6 4.3 18 4.5 12.4C3 12.2 2.1 11 2.1 9.4C1.1 8.4 1.1 6.8 1.9 5.6C1.8 4.2 2.8 3.2 4.2 3.2C5.6 2.4 7.4 3.2 8.1 5.2C9.2 4.7 10.5 4.4 12 4.4z',
    ],
    dots: [circle(8.3, 11, 1.2), circle(15.7, 11, 1.2), ellipse(2, 3.2, 0, 12, 14.2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'koala bear', 'marsupial', 'australia', 'eucalyptus', 'sleepy animal', 'cute animal',
    'fluffy ears', 'zoo', 'wildlife', 'tree hugger', 'animal face', 'sleeps all day',
    'eucalyptus leaves', 'big nose animal', 'hugging a tree', 'baby koala', 'down under',
    'lazy day', 'big round ears', 'clings to tree', 'grey fluffy animal', 'cuddly bear',
    'black oval nose', 'sleeping on a branch', 'lazy animal', 'hug me', 'aussie bear', 'clingy',
  ],
  tr: [
    'koala', 'koala ayısı', 'avustralya hayvanı', 'gri ayıcık', 'keseli hayvan', 'okaliptüs',
    'uykucu hayvan', 'büyük burunlu', 'tüylü kulaklı', 'ağaca sarılan', 'sevimli hayvan',
    'hayvanat bahçesi', 'peluş ayıcık', 'ağaçta uyuyan', 'bütün gün uyuyan', 'koala gibi yapışan',
    'yavru koala', 'yuvarlak kocaman kulaklı', 'burnu kocaman gri', 'dala sarılıp uyuyan',
    'anneye yapışan', 'sarılmak', 'kocaman siyah burun', 'avustralyada ağaçta yaşayan', 'tembel',
    'koalalar', 'gri tüylü', 'uyku uygulaması', 'sırtında yavru taşıyan', 'yaprak yiyen gri',
    'sarılan peluş',
  ],
};

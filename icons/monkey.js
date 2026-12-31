import { circle } from '#draw';

export const about = {
  name: { en: 'Monkey', tr: 'Maymun' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: { en: ['ape', 'chimp', 'primate'], tr: ['şempanze', 'şebek', 'primat'] },
};

/** Ears at the sides and a pale heart shaped face under dark fur. */
export function draw(p) {
  const head =
    'M12 2C16.6 2 19.4 5.2 19.4 9.8C19.4 11.2 19.2 12.4 18.8 13.2C19.4 14 19.7 14.9 19.7 16C19.7 20 16.4 22 12 22C7.6 22 4.3 20 4.3 16C4.3 14.9 4.6 14 5.2 13.2C4.8 12.4 4.6 11.2 4.6 9.8C4.6 5.2 7.4 2 12 2z';
  const fur =
    'M12 2C16.6 2 19.4 5.2 19.4 9.8C19.4 11.2 19.2 12.2 18.8 13.2C18.1 12.4 18 11 18 9.8C18 7.9 16.9 6.4 15 6.4C13.7 6.4 12.7 7 12 8.2C11.3 7 10.3 6.4 9 6.4C7.1 6.4 6 7.9 6 9.8C6 11 5.9 12.4 5.2 13.2C4.8 12.2 4.6 11.2 4.6 9.8C4.6 5.2 7.4 2 12 2z';
  // The holes run the other way round than the ears.
  const holes = p.simple
    ? ''
    : 'M4 9.4A1.2 1.2 0 1 0 4 11.8A1.2 1.2 0 1 0 4 9.4zM20 9.4A1.2 1.2 0 1 0 20 11.8A1.2 1.2 0 1 0 20 9.4z';
  const ears = 'M6 14H4.9A3.4 3.4 0 0 1 4.9 7.2H6zM18 7.2H19.1A3.4 3.4 0 0 1 19.1 14H18z';
  return {
    body: [head],
    solid: [fur, ears + holes],
    dots: [circle(9.4, 11, 1.25), circle(14.6, 11, 1.25)],
    details: ['M9 16.4C10.6 18.2 13.4 18.2 15 16.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'monkey', 'ape', 'primate', 'chimp', 'banana', 'jungle', 'zoo', 'tail', 'monkey business',
    'playful', 'cheeky', 'climbing animal', 'macaque', 'monkey face', 'chimpanzee',
    'swings from trees', 'eats bananas', 'monkey bars', 'year of the monkey', 'silly',
    'curious george', 'swings by its tail', 'see no evil', 'funny animal face', 'tarzan friend',
    'closest to humans', 'evolution', 'planet of the apes', 'mischievous', 'round ears on sides',
  ],
  tr: [
    'maymun', 'şempanze', 'muz seven hayvan', 'kuyruklu maymun', 'primat', 'orman hayvanı',
    'hayvanat bahçesi', 'şebek', 'yaramaz', 'ağaca tırmanan', 'muz', 'sevimli maymun',
    'maymun yılı', 'tropik orman', 'maymun yüzü', 'maymun iştahlı', 'daldan dala atlayan',
    'maymunluk yapma', 'büyük kulaklı maymun', 'ağaçtan ağaca sallanan', 'insana benzeyen hayvan',
    'kuyruğuyla asılan', 'görmedim duymadım bilmiyorum', 'taklitçi', 'kulakları yanda yüz',
    'abur cubur isteyen yaramaz', 'meraklı küçük hayvan', 'maymunlar', 'maymunlar cehennemi',
    'kaşınan hayvan', 'tarzanın arkadaşı', 'evrim', 'oyuncu ve komik',
  ],
};

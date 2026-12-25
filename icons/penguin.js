import { circle, evenRadius, mirrorPath, path } from '#draw';

export const about = {
  name: { en: 'Penguin', tr: 'Penguen' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby'],
  words: { en: ['antarctica', 'cold', 'south pole'], tr: ['kutup', 'soğuk', 'güney kutbu'] },
};

/** Dark hood over a pale face, short flippers and flat feet. */
export function draw(p) {
  const flipper = 'M17.4 9.4C19.8 11 21.6 13.8 21.8 17.4C20.2 17.6 18.8 16.6 18 15z';
  const foot = 'M13 20.2H18.2V20.8A1.6 1.6 0 0 1 16.6 22.4H13z';
  const body =
    'M12 1.8C15.8 1.8 17.8 4.4 17.8 8.2C17.8 10.8 19 12.6 19 15.4C19 19.4 16 21.4 12 21.4C8 21.4 5 19.4 5 15.4C5 12.6 6.2 10.8 6.2 8.2C6.2 4.4 8.2 1.8 12 1.8z';
  const beak = path(
    [
      [10.3, 11.2],
      [13.7, 11.2],
      [12, 13.6],
    ],
    evenRadius(p, 0.5),
  );
  const eyes = [circle(9.6, 8.9, 1.05), circle(14.4, 8.9, 1.05)];
  return {
    body: [body],
    solid: [
      'M12 1.8C15.8 1.8 17.8 4.4 17.8 8.2L17.8 9L16.4 9C16.4 5.4 12.9 5.2 12 7C11.1 5.2 7.6 5.4 7.6 9L6.2 9L6.2 8.2C6.2 4.4 8.2 1.8 12 1.8z',
      flipper,
      mirrorPath(flipper),
      foot,
      mirrorPath(foot),
    ],
    dots: [...eyes, beak],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'penguin', 'antarctica', 'flightless bird', 'south pole', 'antarctic animal', 'waddle',
    'ice cold', 'tuxedo bird', 'polar', 'zoo', 'emperor penguin', 'baby penguin', 'walks on ice',
    'frozen', 'black and white bird', 'cute cold animal', 'linux mascot', 'pingu', 'bird in a suit',
    'march of the penguins', 'swims but cant fly', 'penguin colony', 'freezer brand mascot',
    'antarctic colony', 'iceberg animal', 'air conditioning mascot', 'keeps egg on feet',
    'funny walking bird',
  ],
  tr: [
    'penguen', 'antarktika', 'kutup hayvanı', 'uçamayan kuş', 'siyah beyaz kuş', 'buzda yürüyen',
    'buz gibi', 'paytak yürüyen', 'smokinli kuş', 'hayvanat bahçesi', 'güney kutbu',
    'sevimli hayvan', 'yavru penguen', 'imparator penguen', 'soğuk seven', 'kutuplar',
    'takım elbiseli gibi duran kuş', 'buzdaki yürüyüşü komik kuş', 'linux maskotu',
    'penguen maskotu', 'soğuk hava deposu', 'klimacı maskotu', 'donmuş gıda', 'pengu',
    'güneyde yaşayan kuş', 'yumurtayı ayağında taşıyan', 'balık yiyen kuş', 'kar buz hayvanı',
    'buzul', 'derin dondurucu etiketi',
  ],
};

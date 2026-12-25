import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Owl', tr: 'Baykuş' },
  topic: 'Weather and nature',
  sectors: ['books', 'education'],
  words: { en: ['night owl', 'wisdom', 'nocturnal'], tr: ['gece kuşu', 'bilgelik', 'puhu'] },
};

/** The rings of the eyes share their line with the outline of the head. */
export function draw(p) {
  const outline =
    'M12 5.6C15 5.6 17.6 4.4 20.6 2C21.6 4.6 22 7.4 22 10.4L22 13.4C22 18.8 18 22 12 22C6 22 2 18.8 2 13.4L2 10.4C2 7.4 2.4 4.6 3.4 2C6.4 4.4 9 5.6 12 5.6z';
  // Fills the slivers between the ear tufts and the rings.
  const brow =
    'M12 5.6C15 5.6 17.6 4.4 20.6 2C21.5 4.4 22 7 22 10C21.4 7.4 19.4 5.5 16.7 5.5C14.7 5.5 13 6.4 12 8C11 6.4 9.3 5.5 7.3 5.5C4.6 5.5 2.6 7.4 2 10C2 7 2.5 4.4 3.4 2C6.4 4.4 9 5.6 12 5.6z';
  const beak = path(
    [
      [10, 13.4],
      [14, 13.4],
      [12, 17.6],
    ],
    evenRadius(p, 0.5),
  );
  const eyes = [7.3, 16.7];
  const pupils = eyes.map((x) => circle(x, 10, 1.6));
  return {
    body: [outline],
    lines: eyes.map((x) => circle(x, 10, 5.3 - p.weight / 2)),
    solid: [brow],
    dots: [...pupils, beak],
    selected: {
      body: [outline],
      lines: null,
      solid: null,
      holes: eyes.map((x) => circle(x, 10, 3.5)),
      dots: [beak],
      solidSelected: pupils,
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'owl', 'night owl', 'wise bird', 'wisdom', 'nocturnal', 'hoot', 'big eyes', 'night bird',
    'forest bird', 'knowledge', 'sage', 'up all night', 'night shift', 'wise old owl', 'owl eyes',
    'smart bird', 'hedwig', 'barn owl', 'turns its head around', 'cant sleep at night',
    'stays up late', 'hooting outside my window', 'bird of prey', 'round faced bird',
    'professor bird', 'who who', 'language app mascot', 'snowy owl',
  ],
  tr: [
    'baykuş', 'puhu', 'gece kuşu', 'bilge kuş', 'bilgelik', 'iri gözlü kuş', 'gece çalışan',
    'akıl hocası', 'orman kuşu', 'çok bilmiş', 'geç yatan', 'gece vardiyası', 'uykusu kaçan',
    'gözleri kocaman', 'sabahlayan', 'geceleri uçan', 'gece uyumayan kuş', 'kukumav',
    'gece uyuyamıyorum', 'kafasını tam çeviren kuş', 'uğursuz sayılan kuş', 'harry potterın kuşu',
    'yuvarlak gözlü tüylü', 'sabaha kadar ayakta', 'bilge dede', 'öğrenme uygulaması maskotu',
    'dal üstünde oturan gece hayvanı', 'gece öten kuş', 'bay kuş', 'yırtıcı kuş', 'gece mesaisi',
  ],
};

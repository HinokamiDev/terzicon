import { circle, round } from '#draw';

export const about = {
  name: { en: 'Rhinoceros', tr: 'Gergedan' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['rhino', 'horned animal', 'endangered species'],
    tr: ['tek boynuzlu', 'nesli tehlikede'],
  },
};

/** Head held low under the great horn, body like a barrel. */
export function draw(p) {
  const belly = round(17.6 - p.weight * (p.contrast || 1));
  return {
    body: [
      'M6.4 9.6C7.2 9 8 8.2 8.8 7.2L9.2 4.6L11.4 6.2C14 4.8 19 5.2 21 8.6C22 10.4 22 12.8 22 15V21.4H18V17.6H12.6V21.4H8.6V17.4C7.2 17.6 5.6 17.6 4.4 17.2C2.8 16.6 2 15.2 2.2 13.6z',
    ],
    solid: [
      'M2.2 14C1.2 10.6 1.4 7.4 2.8 4.2C3.6 6.6 4.8 8.6 7 9.4z',
      `M8.6 ${belly}H12.6V21.4H8.6z`,
      `M18 ${belly}H22V21.4H18z`,
    ],
    dots: [circle(9, 12.2, 1.15)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rhinoceros', 'rhino', 'horned animal', 'africa', 'endangered species', 'zoo', 'wildlife',
    'thick skin', 'savanna', 'big animal', 'horn on nose', 'white rhino', 'black rhino',
    'charging animal', 'tough skin', 'safari animal', 'big five', 'stop poaching',
    'strong as a rhino', 'horn on its face', 'grey heavy animal', 'armored animal',
    'chubby unicorn', '3d modeling program', 'charges at you', 'poachers', 'africa giant',
    'tank of animals', 'nose horn',
  ],
  tr: [
    'gergedan', 'boynuzlu dev', 'burnunda boynuz', 'afrika hayvanı', 'kalın derili', 'vahşi hayvan',
    'nesli tehlikede', 'hayvanat bahçesi', 'iri hayvan', 'otçul dev', 'yaban hayatı',
    'tek boynuzlu iri hayvan', 'zırhlı görünümlü', 'savana', 'gergedan boynuzu', 'derisi kalın',
    'beyaz gergedan', 'kaçak av', 'beş büyükler', 'hızla saldıran', 'burnu boynuzlu',
    'ağır ve iri hayvan', 'tank gibi hayvan', 'zırhlı hayvan', 'gri kocaman boynuzlu',
    'hızla koşup toslayan', 'afrikanın devi', '3b modelleme programı', 'safari beşlisi',
    'gergedanlar', 'burnuyla saldıran', 'boynuzu için avlanan', 'çamurda yatan gri', 'kalın deri',
  ],
};

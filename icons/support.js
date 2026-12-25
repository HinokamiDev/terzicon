import { circle, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Support', tr: 'Destek' },
  label: { en: 'Support', tr: 'Yardım' },
  hint: { en: 'Customer service.', tr: 'Müşteri hizmetleri.' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['help', 'headset', 'customer service', 'live chat', 'help center'],
    tr: [
      'müşteri hizmetleri',
      'canlı destek',
      'yardım',
      'kulaklık',
      'çağrı merkezi',
      'yardım merkezi',
      'müşteri destek',
    ],
  },
  aliases: { sfSymbols: ['headset'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const top = p.roundCaps ? 11.6 : 13;
  const band = { radius: 8.8 - half };
  return {
    body: [path(rect(2, 11.5, 6, 8, 0.8), p), path(rect(16, 11.5, 6, 8, 0.8), p)],
    lines: [
      line(
        [
          [3.2 + half, top],
          [3.2 + half, 2 + half, band],
          [20.8 - half, 2 + half, band],
          [20.8 - half, top],
        ],
        p,
      ),
      line(
        [
          [19, p.roundCaps ? 18.5 : 19],
          [19, 20.7, 0.8],
          [p.roundCaps ? 11.5 : 13, 20.7],
        ],
        p,
      ),
    ],
    solid: p.roundCaps ? [] : [path(rect(9.8, 19.3, 4.6, 2.8, 0.45), p)],
    selected: {
      body: [path(rect(2, 10.6, 7.2, 9.2, 0.8), p), path(rect(14.8, 10.6, 7.2, 9.2, 0.8), p)],
    },
  };
}

export const options = { maxWeight: 2.5 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  headset: {
    accent: 'rest',
    name: { en: 'Support, headset', tr: 'Destek, kulaklık' },
    words: { en: ['headset'], tr: ['mikrofonlu kulaklık'] },
    draw,
  },
  agent: {
    name: { en: 'Support, agent', tr: 'Destek, operatör' },
    words: { en: ['agent', 'call center'], tr: ['müşteri temsilcisi', 'operatör'] },
    maxWeight: 2.1,
    draw: (p) => {
      const half = p.weight / 2;
      const r = round(7.4 - half);
      return {
        body: [
          circle(12, 9.4, 3.7),
          path(
            [
              [3.6, 22, 0.5],
              [3.6, 15.4, { radius: 4.8 }],
              [20.4, 15.4, { radius: 4.8 }],
              [20.4, 22, 0.5],
            ],
            { ...p, corners: null },
          ),
        ],
        lines: [`M${round(12 - r)} 10V9.4A${r} ${r} 0 0 1 ${round(12 + r)} 9.4V10`],
        solid: [
          path(rect(3.4, 8.2, 3, 4.6), evenRadius(p, 1.1)),
          path(rect(17.6, 8.2, 3, 4.6), evenRadius(p, 1.1)),
        ],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'customer support', 'support', 'customer service', 'help', 'headset', 'headphones',
    'live support', 'call centre', 'customer care', 'help centre', 'talk to an agent',
    'contact support', 'helpdesk', 'operator', 'i need help', 'im stuck', 'speak to a human',
    'make a complaint', 'we are here to help', 'how can we help', 'assistance',
    'earphones with mic', 'representative', 'get in touch', 'having trouble', 'contact an adviser',
  ],
  tr: [
    'destek', 'müşteri hizmetleri', 'canlı destek', 'yardım', 'kulaklık', 'mikrofonlu kulaklık',
    'çağrı merkezi', 'müşteri temsilcisi', 'yetkiliyle konuşmak istiyorum',
    'sorunum var yardım edin', 'yardım merkezi', 'teknik destek', 'biriyle görüşmek istiyorum',
    'temsilci', 'başım dertte', 'çözemedim', 'kimseye ulaşamıyorum', 'bir insanla konuşayım',
    'şikayetim var', 'bize ulaşın', 'size yardımcı olalım', 'danışma', 'danışma hattı',
    'yardıma ihtiyacım var', 'müşteri ilişkileri', 'kulağa takılan mikrofon',
    'bir yetkili bağlayın', 'nasıl yapacağımı bilmiyorum', 'takıldım kaldım', 'arıza bildir',
  ],
};

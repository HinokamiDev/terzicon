import { evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Workflow', tr: 'İş akışı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['automation', 'process', 'flow chart', 'connected steps'],
    tr: ['otomasyon', 'adımları bağla', 'süreç', 'akış şeması'],
  },
  aliases: { sfSymbols: ['point.topleft.down.to.point.bottomright.curvepath'] },
};

export function draw(p) {
  return {
    body: [
      path(rect(2, 2.6, 7.4, 7.4), evenRadius(p, 1.7)),
      path(rect(14.6, 14, 7.4, 7.4), evenRadius(p, 1.7)),
    ],
    lines: [
      line(
        [
          [9.4, 6.3],
          [18.3, 6.3],
          [18.3, 14],
        ],
        evenRadius(p, 2.6),
      ),
      line(
        [
          [5.7, 10],
          [5.7, 17.7],
          [14.6, 17.7],
        ],
        evenRadius(p, 2.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'automate', 'flowchart', 'pipeline', 'boxes joined by lines', 'step by step process',
    'trigger and action', 'if this then that', 'build a flow', 'approval process',
    'automation rules', 'nodes', 'process map', 'connect steps', 'integration flow',
    'sequence of tasks', 'run automatically', 'workflow builder', 'chain actions',
    'how it works steps',
  ],
  tr: [
    'akış', 'akış diyagramı', 'otomatik işlem', 'iş akışı kur', 'birbirine bağlı kutular',
    'okla bağlanan kareler', 'adım adım süreç', 'sıralı işlemler', 'tetikleyici ve eylem',
    'kural tanımla', 'şu olunca bunu yap', 'işleri kendiliğinden yaptır', 'onay süreci',
    'süreç tasarla', 'senaryo oluştur', 'entegrasyon akışı', 'boru hattı', 'iş hattı', 'düğümler',
    'süreç haritası', 'zincirleme işlem', 'elle yapmaktan kurtul', 'otomatikleştir',
    'nasıl ilerliyor', 'müşteri yolculuğu adımları', 'prosedür',
  ],
};

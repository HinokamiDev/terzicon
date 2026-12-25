import { evenRadius, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Cleaning', tr: 'Temizlik' },
  topic: 'Home and electronics',
  sectors: ['home', 'software'],
  words: {
    en: ['broom', 'sweep', 'tidy up', 'housekeeping'],
    tr: ['süpürge', 'ev temizliği', 'yer süpür', 'temizlikçi'],
  },
};

export function draw(p) {
  return {
    body: [
      rotatePath(
        path(
          [
            [9, 12.6],
            [15, 12.6],
            [17.4, 20.6],
            [6.6, 20.6],
          ],
          evenRadius(p, 1),
        ),
        38,
      ),
    ],
    lines: [rotatePath('M12 .6L12 9.4', 38)],
    solid: [rotatePath(path(rect(8.8, 9.2, 6.4, 3.2), evenRadius(p, 0.6)), 38)],
    details: p.simple ? null : [rotatePath('M10.6 16.6L10.2 20.6M13.4 16.6L13.8 20.6', 38)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'broom', 'sweep', 'sweeping', 'cleaning', 'cleanup', 'broomstick', 'witch broom', 'housework',
    'clear cache', 'tidy', 'janitor', 'brush floor', 'housekeeping', 'house is a mess',
    'cleaning lady', 'cleaning service', 'maid service', 'spring cleaning', 'deep clean',
    'move out cleaning', 'office cleaners', 'dust on the floor', 'stick for sweeping', 'dustpan',
    'book a cleaner',
  ],
  tr: [
    'süpürge', 'çalı süpürgesi', 'cadı süpürgesi', 'süpürmek', 'yer süpür', 'temizlik',
    'ev temizliği', 'toz almak', 'faraş', 'temizle', 'önbelleği temizle', 'büyücü süpürgesi',
    'uzun saplı', 'temizlik malzemesi', 'cadılar bayramı', 'ev çok kirli', 'ortalık batmış',
    'evi toparlamak', 'gündelikçi', 'temizlik şirketi', 'ofis temizliği',
    'taşınma sonrası temizlik', 'bahar temizliği', 'saplı süpürge', 'samandan süpürge',
    'yerdeki kırıntıları toplayan', 'kapıcının elindeki', 'gırgır', 'bayram temizliği',
    'temizlik hizmeti', 'kapı önünü süpürmek',
  ],
};

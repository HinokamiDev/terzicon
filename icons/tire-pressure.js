import { capInset, dot, round } from '#draw';

export const about = {
  name: { en: 'Tire pressure', tr: 'Lastik basıncı' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['tyre pressure', 'inflate', 'tpms', 'low tyre warning'],
    tr: ['lastik havası', 'hava bas', 'lastik uyarısı', 'basınç uyarı lambası'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M6.2 ${round(2.9 + capInset(p))}C2.6 8 3 14.6 7 18.4H17C21 14.6 21.4 8 17.8 ${round(2.9 + capInset(p))}`,
      `M12 ${round(5 + capInset(p))}V11.4`,
      [7, 12, 17].map((x) => `M${x} 18.6V${round(22 - capInset(p))}`).join(''),
    ],
    solid: [dot({ ...p }, 12, 14.6)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tyre pressure warning', 'air pressure', 'pump up tyres', 'flat tyre warning',
    'check tire pressure', 'bar reading', 'pressure gauge', 'air pump', 'under inflated',
    'tire warning light', 'exclamation in a tyre', 'yellow light came on', 'tyre is losing air',
    'how much air', 'pressure sensor', 'nitrogen fill', 'horseshoe warning symbol', 'add air',
  ],
  tr: [
    'lastik hava basıncı', 'lastik şişir', 'lastiğe hava', 'lastik inmiş', 'hava kaçırıyor',
    'hava pompası', 'psi', 'basınç ölçer', 'bar değeri', 'kaç hava basılır', 'lastik ikaz lambası',
    'ünlem işaretli lastik', 'sarı lamba yandı lastik', 'at nalı gibi uyarı işareti',
    'alttan tırtıklı ünlemli sembol', 'lastik sönmüş', 'hava kontrolü', 'basınç sensörü',
    'lastik havasını ölç', 'benzinlikte hava', 'düşük basınç', 'lastik patlak olabilir',
    'manometre', 'azot basma', 'lastik basınç sistemi',
  ],
};

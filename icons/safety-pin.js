import { rotatePath } from '#draw';

export const about = {
  name: { en: 'Safety pin', tr: 'Çengelli iğne' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'baby'],
  words: {
    en: ['diaper pin', 'clothing pin', 'brooch pin'],
    tr: ['emniyet iğnesi', 'kilitli iğne', 'bez iğnesi'],
  },
};

export function draw() {
  const turn = (d) => rotatePath(d, -45);
  return {
    // One wire: it runs from the clasp, around the coil and back to the clasp.
    lines: [
      turn('M19 9.2L2.8 9.2A2.8 2.8 0 0 0 2.8 14.8A2.8 2.8 0 0 0 2.8 9.2'),
      turn('M2.8 14.8C8 14.8 12 16.6 19 15'),
    ],
    solid: [turn('M17.4 7.4L20.4 7.4C25 7.4 25 16.8 20.4 16.8L17.4 16.8z')],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'safety pin', 'fastener', 'sewing supply', 'haberdashery', 'pin together', 'my button came off',
    'hold the fabric', 'torn dress emergency', 'fix a hem', 'race number pin', 'baby cloth diaper',
    'sewing kit', 'hold it together', 'temporary fix', 'pin the bib', 'hold clothes together',
    'closing needle', 'quick clothing fix', 'punk accessory', 'baby diaper fastener',
    'torn dress fix', 'clasp needle', 'attach race bib', 'tailor supplies',
  ],
  tr: [
    'çengelli iğne', 'dikiş malzemesi', 'bebek bezi iğnesi', 'tuttur', 'geçici tamir', 'tuhafiye',
    'kıvrık iğne', 'kıyafet tutturma', 'nazar iğnesi', 'düğmem koptu', 'yırtık elbise',
    'dikiş kutusu', 'eteği tutturmak', 'yarış numarası iğnesi', 'etek beli bol', 'kumaşı tutturmak',
    'rozet iğnesi', 'kıyafet tutturmak', 'sökülen elbiseyi tutturan', 'ucu kapanan iğne',
    'bebek bezine takılan', 'terzi malzemesi', 'nazarlık takılan iğne', 'altın takmak',
    'fermuar bozulunca', 'kancalı iğne', 'düğünde takı takmak', 'açılıp kapanan iğne',
    'punk aksesuarı', 'yaka iğnesi',
  ],
};

export const about = {
  name: { en: 'Blood', tr: 'Kan' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['blood donation', 'blood type', 'give blood'],
    tr: ['kan bağışı', 'kan grubu', 'kan ver', 'acil kan'],
  },
};

export function draw() {
  return {
    body: ['M12 2C12 2 19.6 10 19.6 14.6A7.6 7.4 0 0 1 4.4 14.6C4.4 10 12 2 12 2z'],
    details: ['M12 11.4V17.8M8.8 14.6H15.2'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'blood drop', 'donate blood', 'blood donor', 'blood needed', 'blood drive', 'blood bank',
    'blood test', 'blood work', 'lab results', 'blood sample', 'blood count', 'bleeding',
    'i am bleeding', 'anemia', 'rh factor', 'o negative', 'transfusion', 'red drop',
    'save a life donate', 'plasma',
  ],
  tr: [
    'kan damlası', 'kırmızı damla', 'bağış yap kan', 'kan bağışçısı ol', 'kan aranıyor',
    'kana ihtiyaç var', 'kan vermek istiyorum', 'kan merkezi', 'kan merkezine git', 'kan tahlili',
    'kan testi', 'kan sonuçlarım', 'tahlil sonucu', 'kan aldırma', 'hemoglobin', 'kan değerleri',
    'rh pozitif', 'sıfır negatif', 'kan grubum ne', 'parmağım kanadı', 'kanama var', 'kanıyor',
    'kansızlık', 'ilik ve kan', 'damardan alınan', 'hayat kurtar bağışla', 'laboratuvar kan',
  ],
};

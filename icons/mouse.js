export const about = {
  name: { en: 'Mouse', tr: 'Fare' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['scroll down'], tr: ['aşağı kaydır', 'kaydır'] },
  aliases: { sfSymbols: ['computermouse'] },
};

export function draw() {
  return {
    body: ['M5.6 8.4A6.4 6.4 0 0 1 18.4 8.4V15.6A6.4 6.4 0 0 1 5.6 15.6z'],
    details: ['M12 6.2V10'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'computer mouse', 'scroll down', 'scroll', 'click', 'pointing device', 'scroll wheel',
    'mouse device', 'scroll to explore', 'wireless mouse', 'left click', 'right click',
    'thing you move on desk', 'theres more below', 'cursor mover', 'gaming mouse', 'keep scrolling',
    'mousewheel', 'clicker', 'desk accessory', 'pc accessory', 'double click', 'hand held pointer',
    'my cursor wont move',
  ],
  tr: [
    'fare', 'mouse', 'bilgisayar faresi', 'maus', 'aşağı kaydır', 'kaydır', 'tıkla', 'imleç aygıtı',
    'tekerlekli fare', 'kaydırma tekerleği', 'sayfayı kaydır', 'sol tık', 'bilgisayar donanımı',
    'sağ tık', 'bilgisayarda elle tuttuğum', 'ok işaretini oynatan', 'altında daha var kaydır',
    'masadaki tıklanan şey', 'kablosuz fare', 'oyuncu faresi', 'aşağıda devamı var',
    'tuşlu ve tekerli alet', 'farem çalışmıyor', 'sayfada aşağı in tekerle', 'çift tıkla',
    'bilgisayar aksesuarı', 'imleci gezdir', 'tıkırdayan alet', 'avuç içi aygıt',
    'keşfetmek için kaydır',
  ],
};

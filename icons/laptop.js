import { path, rect } from '#draw';

export const about = {
  name: { en: 'Laptop', tr: 'Bilgisayar' },
  label: { en: 'Computers', tr: 'Bilgisayar' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['notebook', 'computer', 'electronics', 'computers'],
    tr: ['dizüstü', 'elektronik'],
  },
  aliases: { sfSymbols: ['laptopcomputer', 'macbook'], lucide: ['device-laptop'] },
};

export function draw(p) {
  return {
    body: [path(rect(3.6, 4, 16.8, 12.4), p)],
    lines: [`M${p.roundCaps ? 2 + p.weight / 2 : 2} 19.4H${p.roundCaps ? 22 - p.weight / 2 : 22}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'computer', 'laptop computer', 'desktop version', 'portable computer', 'my computer',
    'electronics', 'work device', 'open laptop', 'work laptop', 'folds open with keyboard',
    'use on bigger screen', 'work from home machine', 'student computer', 'gaming machine',
    'web version', 'office computer', 'screen and keyboard', 'carry around computer',
    'buy a computer', 'fold up pc', 'computing',
  ],
  tr: [
    'bilgisayar', 'laptop', 'dizüstü', 'notebook', 'dizüstü bilgisayar', 'pc',
    'taşınabilir bilgisayar', 'bilgisayardan bak', 'masaüstü sürümü', 'elektronik', 'leptop',
    'açık bilgisayar', 'bilgisayarım', 'klavyeli ekran', 'ders çalışmak için cihaz',
    'çantada taşınan bilgisayar', 'kapağı açılan ekran', 'evden çalışma cihazı', 'komputer',
    'oyun için bilgisayar', 'tam sürüme geç', 'web sürümü', 'büyük ekrandan gir', 'iş bilgisayarı',
    'ofis cihazı', 'bilgisayar al', 'yazı yazdığım makine', 'diz üstünde kullanılan',
    'kapanıp açılan cihaz', 'öğrenci için bilgisayar',
  ],
};

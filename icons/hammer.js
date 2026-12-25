import { capInset, evenRadius, path, rect, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Hammer', tr: 'Çekiç' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['repair', 'build', 'diy', 'tools', 'auction'],
    tr: ['tadilat', 'tamirat', 'yapı malzemesi', 'inşaat', 'açık artırma'],
  },
  aliases: { sfSymbols: ['hammer'] },
};

export function draw(p) {
  return {
    body: [rotatePath(path(rect(5.8, 3.8, 12.4, 7.2), evenRadius(p, 1.6)), 45)],
    lines: [rotatePath(`M12 11L12 ${round(25.4 - capInset(p))}`, 45)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'something broke fix it', 'hang a picture', 'hit a nail', 'need a handyman',
    'metal head on a stick', 'used for hitting', 'diy store', 'assembly service', 'carpenter',
    'toolbox', 'home improvement', 'do it yourself', 'hammer', 'tool', 'build', 'construction',
    'repair', 'fix', 'diy', 'nail', 'hardware store', 'renovation', 'handyman',
    'under construction', 'mallet',
  ],
  tr: [
    'dolabı kim kuracak', 'bir şey bozuldu tamir lazım', 'duvara tablo asacağım',
    'çivi nasıl çakılır', 'evi tadilata sokacağım', 'ustaya ihtiyacım var', 'saplı demir alet',
    'vurmaya yarayan', 'müzayede', 'nalbur', 'montaj hizmeti', 'marangoz', 'yapı ustası',
    'takım çantası', 'mezat', 'çekiç', 'tokmak', 'çivi çak', 'tamir', 'tadilat', 'inşaat',
    'el aleti', 'hırdavat', 'yapı market', 'onarım', 'kendin yap', 'yapım aşamasında', 'usta',
    'alet edevat', 'derle',
  ],
};

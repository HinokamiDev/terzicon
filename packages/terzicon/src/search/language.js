// What the search knows about Turkish and English: letters, word endings and words without meaning.

const TURKISH_LETTERS = { ı: 'i', ş: 's', ğ: 'g', ü: 'u', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' };

/** Lower case, Turkish letters without their marks, everything else as a space. */
export const normalize = (text) =>
  String(text)
    .toLocaleLowerCase('tr')
    .replace(/i̇/g, 'i')
    .replace(/[ışğüöçâîû]/g, (letter) => TURKISH_LETTERS[letter])
    .replace(/['’](?=[a-z])/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const words = (text) => new Set(text.trim().split(/\s+/));

/** Words that say nothing about the icon. They count only when a query has nothing else. */
export const STOP_WORDS = words(`
  ikon ikonu ikonlari icon icons simge simgesi sembol symbol svg logo resim resmi image picture
  ve ile icin bir bu su o da de ki mi mu ya ne nerede nerde nereden nasil neden hani ben benim bana
  beni sen sana biz bize bizim olan olsun olarak gibi cok daha en her sey seyi seyler yer yeri
  istiyorum istiyom isterim istedim lazim gerek gerekiyor var yok icinde uzerinde sonra zaman
  the a an of for and or to in on at is are be it its this that my me i we you your our with from do
  does can how what where when who want need please some button buton butonu dugme dugmesi urun urunu
  urunler product sayfasi sayfa page goster gor git ac yap yapin alin tikla basinca let get go see
`);

/** General verbs and pronouns. They are searched, with less weight: "have someone ring me". */
export const LIGHT_WORDS = words(`
  al goster gosterme gostersin gorunsun gormek goreyim gorebilir bakmak bakayim almak alayim vermek
  vereyim etmek edeyim yapmak yapayim olmak oldu olacak koymak koy koyayim koydugum acmak acilsin
  gelsin gitsin gitmek gelmek kaldi kalan yazmak istemek bilmek ogrenmek hangi kac tane kadar once
  anneme babama esime karima kocama sevgilime arkadasima kardesime ogluma kizima cocuguma
  hemen simdi tek sey biri birisi birisinin bana kendi hesabimdaki musteri musteriler
  show see put have has take make give look want know tell check another other one someone something
  thing things now later much many about into by up out back can if any all
`);

const TURKISH_ENDINGS = `
  lerimizi larimizi lerinizi larinizi iyorum uyorum iyoruz uyoruz iyorsun uyorsun ecegim acagim
  ecegiz acagiz lerimiz larimiz leriniz lariniz mistir lerim larim lerin larin lerde larda lerden
  lardan lere lara leri lari iyor uyor ecek acak eyim ayim elim alim imiz umuz iniz unuz meyi mayi
  mesi masi menin manin digi dugu digim dugum mek mak mis mus tir dir tur dur ler lar den dan ten tan
  nin nun yim yum sin sun lik luk lig lug siz suz dim dum tim tum dik duk tik tuk sene sana me ma im
  um in un is us si su yi yu ni nu ye ya ne na de da te ta li lu ci cu di du ti tu ip up ir ur er ar
  i u e a`
  .trim()
  .split(/\s+/)
  .sort((a, b) => b.length - a.length);

const HARDENED = { b: 'p', d: 't', g: 'k' }; // kitab(ı) and kitap have the same root
const DOUBLE_CONSONANT = /([^aeiou])\1$/;
const roots = new Map();

/**
 * Root of a word. Up to three endings come off, the longest first, and at least three letters stay.
 * The result does not have to be a real word: the dictionary goes through the same function.
 */
export function rootOf(word) {
  if (roots.has(word)) return roots.get(word);
  let root = word;
  for (let i = 0; i < 3 && !/\d/.test(word); i++) {
    const ending = TURKISH_ENDINGS.find(
      (e) =>
        root.length - e.length >= (e.length === 1 ? 4 : 3) &&
        root.endsWith(e) &&
        /[aeiou]/.test(root.slice(0, -e.length)),
    );
    if (!ending) break;
    root = root.slice(0, -ending.length);
  }
  root = root.replace(/[bdg]$/, (letter) => HARDENED[letter]).replace(DOUBLE_CONSONANT, '$1');
  roots.set(word, root);
  return root;
}

const endingsByLetter = {}; // the last letter of a word rules most of them out
for (const ending of TURKISH_ENDINGS) (endingsByLetter[ending.at(-1)] ??= []).push(ending);

/**
 * Everything a word may be without its endings, the longest first: "sepete" is "sepet" or "sepe".
 * Which of them is a word, only a dictionary can tell.
 */
export function stemsOf(word) {
  const stems = new Set();
  if (/\d/.test(word)) return [];
  let layer = [word];
  for (let i = 0; i < 3; i++) {
    const next = [];
    for (const form of layer) {
      for (const ending of endingsByLetter[form.at(-1)] || []) {
        const stem = form.slice(0, -ending.length);
        if (stem.length < 3 || !form.endsWith(ending) || !/[aeiou]/.test(stem)) continue;
        const forms = [stem, stem.replace(/[bdg]$/, (letter) => HARDENED[letter])];
        for (const it of forms) if (!stems.has(it)) next.push(it);
        for (const it of forms) stems.add(it);
      }
    }
    layer = next;
  }
  return [...stems].sort((a, b) => b.length - a.length);
}

const ENGLISH_ENDINGS = ['ings', 'ing', 'ies', 'ers', 'er', 'ed', 'es', 's'];

export function englishRootOf(word) {
  const ending = ENGLISH_ENDINGS.find((e) => word.length - e.length >= 3 && word.endsWith(e));
  if (!ending) return word;
  if (ending === 'ies') return word.slice(0, -3) + 'y';
  return word.slice(0, -ending.length).replace(/([^aeiouls])\1$/, '$1');
}

/** Typing errors between two words; two swapped letters count as one. Gives up above `limit`. */
export function distance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return Infinity;
  let beforePrevious;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(
        previous[j] + 1,
        row[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      const swapped = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
      if (swapped) row[j] = Math.min(row[j], beforePrevious[j - 2] + 1);
    }
    if (Math.min(...row) > limit) return Infinity;
    [beforePrevious, previous] = [previous, row];
  }
  return previous[b.length];
}

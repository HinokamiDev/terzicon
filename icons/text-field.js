import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Text field', tr: 'Yazı alanı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['text input', 'input field', 'text box'],
    tr: ['metin kutusu', 'giriş alanı', 'metin alanı'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const top = round(2 + p.weight / 2);
  const bottom = round(22 - p.weight / 2);
  const [from, to] = [round(12 + c), round(18 - c)];
  return {
    body: [path(rect(2, 6, 20, 12), evenRadius(p, 2))],
    // The caret stands taller than the box, so that it does not look like a line in a frame.
    gap: ['M11.8 0H18.2V24H11.8z'],
    lines: [`M15 ${top}V${bottom}M${from} ${top}H${to}M${from} ${bottom}H${to}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'type here', 'enter text', 'form field', 'text cursor', 'blinking cursor', 'input box',
    'fill in the field', 'typing area', 'cursor in a box', 'empty field', 'single line input',
    'write your answer', 'caret', 'user input', 'i beam cursor', 'textbox', 'your name here',
    'cant type in the box', 'placeholder text', 'required field', 'where you type your address',
    'blinking line', 'short answer', 'write in the blank', 'email goes here', 'keyboard entry',
    'textarea',
  ],
  tr: [
    'buraya yaz', 'metin gir', 'form alanı', 'yanıp sönen imleç', 'yazı imleci', 'yazı kutusu',
    'boş alanı doldur', 'kutunun içinde imleç', 'yazma yeri', 'metin imleci', 'yazı girilen kutu',
    'bilgi girişi', 'veri giriş kutusu', 'doldurulacak alan', 'tek satırlık alan', 'adınızı yazın',
    'adres yazılan yer', 'inputbox', 'input', 'yazamıyorum kutuya', 'içinde çubuk yanıp sönen',
    'zorunlu alan', 'eposta yazılacak kutu', 'buraya tıklayıp yazın', 'cevabınızı yazın',
    'klavyeyle doldurulan yer', 'boş kutucuk yazı için', 'forma alan ekle', 'yer tutucu yazı',
    'harfin yanında dik çizgi',
  ],
};

import { round } from '#draw';
import { variants as cart } from './cart.js';

export const about = {
  name: { en: 'Add to cart', tr: 'Sepete ekle' },
  hint: { en: 'This product goes into the cart.', tr: 'Bu ürün sepete giriyor.' },
  topic: 'Cart and product',
  sectors: ['shopping'],
  words: { en: ['add to bag', 'quick add'], tr: ['sepete at', 'hızlı ekle'] },
  aliases: { sfSymbols: ['cart.badge.plus', 'bag.badge.plus'] },
};

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  bag: {
    name: { en: 'Add to cart, bag', tr: 'Sepete ekle, poşet' },
    words: { en: [], tr: ['poşete ekle'] },
    mark: { base: 'cart', variant: 'bag', sign: 'plus' },
  },
  handbag: {
    name: { en: 'Add to cart, handbag', tr: 'Sepete ekle, çanta' },
    words: { en: [], tr: ['çantaya ekle'] },
    mark: { base: 'cart', variant: 'handbag', sign: 'plus' },
  },
  wheels: {
    name: { en: 'Add to cart, wheels', tr: 'Sepete ekle, araba' },
    words: { en: [], tr: ['arabaya ekle'] },
    draw(p) {
      // The plus gets smaller where the line of the basket is thick, so that air stays around it.
      const reach = Math.max(2, Math.min(2.9, 4.3 - p.weight));
      const half = Math.min(p.weight, 1.6) / 2;
      const [x, y] = [13.7, 10.5];
      const plus = `M${round(x - half)} ${round(y - reach)}H${round(x + half)}V${round(y - half)}H${round(x + reach)}V${round(y + half)}H${round(x + half)}V${round(y + reach)}H${round(x - half)}V${round(y + half)}H${round(x - reach)}V${round(y - half)}H${round(x - half)}z`;
      return { ...cart.wheels.draw(p), dots: [plus] };
    },
    maxWeight: 2.2,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'add to cart', 'add to bag', 'add to basket', 'quick add', 'buy', 'buy this', 'put in cart',
    'add item to cart', 'add to trolley', 'shop now', 'cart plus', 'i want this', 'purchase item',
    'ill take it', 'take my money', 'get this one', 'buy now', 'put in my bag',
    'one of these please', 'order this', 'decided to buy', 'basket with plus', 'pop it in',
    'two of these', 'grab it now',
  ],
  tr: [
    'sepete ekle', 'sepete at', 'hızlı ekle', 'bunu alacağım', 'satın almak istiyorum',
    'sepete koy', 'artılı sepet', 'ürünü ekle sepete', 'hemen ekle', 'alışveriş sepetine ekle',
    'bunu istiyorum', 'sepete gönder', 'artılı çanta', 'almak için seç', 'tamam bunu alıyorum',
    'karar verdim', 'bir tane ver', 'hemen al', 'bunu ayır bana', 'siparişe koy', 'arabaya at',
    'bundan iki tane', 'sepetime girsin', 'şimdi satın al', 'alışverişe ekle', 'bunu paketle',
    'sepette dursun', 'tek tıkla al', 'dükkandan al bunu', 'çantama koy',
  ],
};

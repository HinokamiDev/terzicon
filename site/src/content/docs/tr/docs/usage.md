---
title: Kullanım
description: İkonları React, Vue, Svelte, düz HTML ve Unity'de kullanma, hâller, boylar ve yazının yanındaki ikon.
---

## Tek başına duran ikon

```jsx
import { Cart, Favorite } from 'terzicon-ornek';

<Cart />
<Favorite selected />
<Cart badge />
```

Seçili ve rozetli hâl için ayrı ikon arama. Aynı bileşen ikisini de çizer; `selected` ve `badge` birlikte de verilir. Rozet dört ikonda var: `Cart`, `Favorite`, `Account` ve `Notification`.

Her ikonun sonunda `Icon` olan ikinci bir adı da var. `Map` ya da `Image` gibi adı dolu yerlerde onu kullan:

```jsx
import { MapIcon } from 'terzicon-ornek';
```

## İşaretli ikon

İkonu, artıyı ve işareti yaz: `umbrella+off`, `folder+plus`, `card+lock`. Setine bir kez ekle:

```sh
npx terzicon uyarla ornek.com --ekle "umbrella+off, folder+plus, card+lock"
```

```jsx
import { UmbrellaOff, NewFolder, CardSecurity } from 'terzicon-ornek';
```

Öteki ikonların bütün hâlleri ve boyları bunlarda da var. Bazıları kendi adıyla zaten çizili, `NewFolder` gibi; komut bunu söyler.

- `off` ikonun üstünü çizer.
- `plus`, `minus`, `check`, `cross`, `lock`, `search`, `clock`, `alert`, `heart`, `pencil`, `arrow`, `down`, `swap`, `incoming`, `outgoing` ve `truck` köşede durur.
- `folder+plus+inside` işareti klasörün içine koyar: bir tane daha değil, içine.

Her işaret her ikona uymaz. Üstü çizilen saatin akrebi kaybolur; komut bunu kurmaz, yerine `clock+cross` önerir.

## Vue ve Svelte

Bileşenler aynı, yalnız yolları farklı. Özellikleri React’tekiyle aynıdır.

```html
<script setup>
  import { Cart } from 'terzicon-ornek/vue';
  import { Support } from 'terzicon-ornek/vue/text';
</script>

<template>
  <Cart badge />
  <a href="/destek"><Support :weight="600" /> Bize yazın</a>
</template>
```

```svelte
<script>
  import { Cart } from 'terzicon-ornek/svelte';
  import { Support } from 'terzicon-ornek/svelte/text';
</script>

<Cart badge />
<a href="/destek"><Support weight={600} /> Bize yazın</a>
```

## Renk

Çizgi, içinde durduğu yazının rengini alır: koyu düğmede beyaz olur. Seçili hâl ve rozet markanın vurgu rengindedir. İkisini de CSS ile değiştirebilirsin:

```css
.yan-menu {
  --terzicon-ink: #14161a;
  --terzicon-accent: #0a6f95;
}
```

## Yazının yanında

```jsx
import { Support } from 'terzicon-ornek/text';

<a href="/destek">
  <Support weight={600} /> Bize yazın
</a>;
```

`weight`, yanındaki yazının `font-weight` değeridir. İkon o kalınlığa göre çizilir ve yazıyla birlikte büyür.

## Boylar

İkonlar 24, 20 ve 16 piksel için ayrı ayrı çizilir. Küçük boyda çizgi kalınlaşır, ayrıntı azalır. Arada kalan bir boya büyütüp küçültmek yerine en yakın boyu seç. 40 piksel ve üstü görseller için çizgisi daha ince bir çizim var:

```sh
npx terzicon al sepet --boy 48
```

### İki renk

Ana çizgi çizgi renginde kalır, küçük bir parça markanın vurgu rengini alır. Bulut gibi tek parçalı ikon tek renk kalır.

```sh
npx terzicon al kamera --hal iki-renk
npx terzicon al kamera --hal iki-renk --vurgu "#B11F24"
```

## Dosya olarak

Sitede [ikon listesinde](https://terzicon.designedbyburak.com/tr/icons/) _İkon seç_ deyip hepsini birlikte indirebilirsin. Projende aynı işi komut yapar. Komut kendi setinin içindedir, ikonlar markana göre gelir:

```sh
node terzicon-ornek/bin/terzicon.js al sepet iade --yer src/icons
node terzicon-ornek/bin/terzicon.js al sepet --boy 16 --hal secili
node terzicon-ornek/bin/terzicon.js al sepet --bicim unity
```

`--bicim` ile `svg`, `react`, `element`, `sprite` ya da `unity` seçilir. İkonu Türkçe adıyla istersin, dosya İngilizce adıyla yazılır.

## Mağaza temaları, WordPress ve düz HTML

İhtiyacın olan ikonları seç. Komut hepsini tek dosyaya yazar, `assets/terzicon-icon.js`:

```sh
node terzicon-ornek/bin/terzicon.js al sepet favori destek --bicim element --yazi 400,600 --yer assets
```

Dosyayı sayfaya bir kez ekle, ikonları istediğin yerde kullan. Sonradan eklenen HTML’de de çalışır:

```html
<script src="assets/terzicon-icon.js" defer></script>

<terzicon-icon name="cart" badge></terzicon-icon>
<terzicon-icon name="favorite" size="20" selected></terzicon-icon>
<a href="/destek"><terzicon-icon name="support" weight="600"></terzicon-icon> Bize yazın</a>
```

Hâli bir öznitelikle değiştirirsin: `icon.toggleAttribute('selected')`.

JavaScript kullanmıyorsan setin sprite dosyası yeter:

```html
<link rel="stylesheet" href="terzicon.css" />
<svg class="terzicon" aria-hidden="true"><use href="sprite.svg#cart"></use></svg>
```

## Iconify

`terzicon-ornek/iconify.json` bütün seti Iconify biçiminde taşır. Adlar SVG dosyalarıyla aynıdır: `cart`, `cart-selected`, `cart-16`.

## Erişilebilirlik

Yanında yazı olan ikon ekran okuyucudan gizlenir; bileşen bunu kendisi yapar. Yalnız ikondan oluşan düğmeye ad ver:

```jsx
<button aria-label="Sepetim">
  <Cart />
</button>
```

Düğmesiz duran ikona adı doğrudan ver, ekran okuyucu okusun:

```jsx
<Cart aria-label="Sepetim" />
```

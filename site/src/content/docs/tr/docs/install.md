---
title: Kurulum
description: Sitenin adresini ve sektörünü ver, ikon seti markana göre kurulsun.
---

Komut siteni bilgisayarındaki Chrome ile açar, ölçer ve seti projene kurar. Bir dakikadan kısa sürer. Hiçbir yere veri gönderilmez. Kendi siteni ölç ya da sahibinin senden istediği siteyi.

## Gerekenler

- Node 22 ya da üstü
- Chrome, Edge ya da Chromium

Komut macOS'ta denendi. Windows ve Linux'ta henüz denenmedi.

## Seti kur

```sh
npx terzicon uyarla ornek.com --sektor kozmetik
```

Projende `terzicon-ornek` adında bir klasör oluşur. İçinde SVG, React, CSS ve arama vardır, tek başına çalışır. Kodunla birlikte depona ekle.

Hangi ikonların geleceğini sektör belirler. `--sektor moda,kozmetik` yazarsan ikisi birlikte gelir. Yazabileceklerin: `alisveris`, `moda`, `kozmetik`, `bebek`, `elektronik`, `kitap`, `ev`, `otomotiv`, `lojistik`, `finans`, `seyahat`, `gida`, `yazilim`, `saglik`, `egitim`.

## Projene ekle

```sh
npm i ./terzicon-ornek
```

```jsx
import { Cart } from 'terzicon-ornek';

<Cart />;
```

İkonların koddaki adları İngilizcedir. Türkçe aramak için `npx terzicon ara "sepet"` yeter, komut kodda kullanacağın adı söyler.

## Markasız kullan

Temel set herhangi bir ikon paketi gibi çalışır. İkonlar içinde durdukları yazının rengini alır.

```sh
npm i terzicon
```

```jsx
import { Cart } from 'terzicon';

<Cart />;
```

## Komut soru sorarsa

Ölçüm bir yerde karar veremezse komut `Sor:` ile başlayan bir satır yazar. Örneğin logoda iki renk varsa ikincisinin kullanılıp kullanılmayacağını sorar. Cevabını [marka ayarına](https://terzicon.designedbyburak.com/tr/docs/brand/) yazarsın.

Bazı siteler robot kontrolü gösterir. Komut bu kontrolü aşmaz ve durur. O zaman [ayarı kendin verirsin](https://terzicon.designedbyburak.com/tr/docs/brand/), komut siteyi ölçmeden kurar.

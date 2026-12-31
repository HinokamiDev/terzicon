---
name: terzicon
description: Projeye markanın kendi ikonlarını koyar. Site adresinden rengi, köşeyi ve kalınlığı ölçüp sektöre göre ikon seti kurar; Türkçe ya da İngilizce tarifle ikon bulur, SVG, React ya da Unity olarak verir. "İkon ekle", "ikonları markamıza göre yap", "şu ikonları değiştir", "add an icon", "replace the icons", "icon set for our brand" dendiğinde kullan.
---

# Terzicon

İkonu elle çizme, başka setten alma. Komut: `npx terzicon`.

## 1. Seti kur (proje başına bir kez)

`terzicon-*/brand.json` varsa set kurulu, 2. adıma geç. Yoksa projeden site adresini ve sektörü çıkar; emin değilsen kullanıcıya sor.

```
npx terzicon uyarla ornek.com --sektor kozmetik
```

Birden çok sektör virgülle yazılır. Sektör adı yanlışsa komut listeyi verir. Çıktıda `Sor:` satırı varsa kullanıcıya aynen sor, cevabı `terzicon-<ad>/brand.json` içindeki `override` alanına yaz, komutu yeniden çalıştır.
Site robot kontrolü gösterirse komut durur. Kontrolü aşmaya çalışma, kullanıcıya söyle.

## 2. İkonu bul

```
node terzicon-<ad>/bin/terzicon.js ara "iade, test sürüşü, sepete ekle"
```

Hepsini tek aramada virgülle sor. Dosyaları tek tek okuma, `liste` çıktısını yalnız gerekirse al.
"yok", "henüz çizilmedi" ya da "yakını" cevabında ikonu uydurma: kullanıcıya hangisinin eksik olduğunu söyle.

Bir ikon ve bir işaret yeni bir ikon eder: `camera+off`, `folder+plus`, `card+lock`, `account+minus`. İşaretler: `off` (üstü çizili), `plus`, `minus`, `check`, `cross`, `lock`, `search`, `clock`, `alert`, `heart`, `pencil`, `arrow`, `down`, `swap`, `incoming`, `outgoing`, `truck`. İşareti kendin çizme. Sete ekle, ötekiler gibi kullan:

```
npx terzicon uyarla ornek.com --ad <ad> --ekle "umbrella+off, folder+minus"
```

`umbrella+off`, `<UmbrellaOff />` ve `umbrella-off.svg` olur. Komut bir işaretin o ikona uymadığını söylerse önerdiğini kullan.

## 3. Koy

React:

```
npm i ./terzicon-<ad>
```

```jsx
import { Search, Account } from 'terzicon-<ad>'; // koddaki adlar İngilizce, arama adı verir
import { Search as TextSearch } from 'terzicon-<ad>/text'; // yazının yanında; weight = yazının font-weight değeri
```

Vue ve Svelte: aynı adlar `terzicon-<ad>/vue`, `/vue/text`, `/svelte`, `/svelte/text` yolundan gelir.

Çatısız sayfa: `al sepet favori --bicim element --yer assets` tek dosya yazar; sayfaya ekle, `<terzicon-icon name="cart" selected></terzicon-icon>` kullan.

Başka yerde: `node terzicon-<ad>/bin/terzicon.js al sepet iade --yer src/icons` (`--bicim svg|react|element|sprite|unity`, `--boy 48|24|20|16`, `--hal iki-renk|secili|rozet|secili-rozet|yarim`).

Görsel, kapak ya da boş ekran için iki renkli hâl var: `--hal iki-renk` ana çizgiyi mürekkepte bırakır, küçük bir parçayı markanın vurgu rengine boyar (başka renk için `--vurgu "#B11F24"`). Parçaları elle boyama.

Figma'da: ikonları markanın setinden SVG olarak al, her dosyayı vektör olarak koy (`figma.createNodeFromSvg`). Önce arkasındaki renge bak: koyu zeminde mürekkebi beyaz yap; vurgu zemine gömülüyorsa (kontrast 3'ün altında) aynı rengin açığını kullan. Kapak ya da uygulama simgesi daha büyüktür: çizgisi ince olan `--boy 48` çizimini al, karenin yarısı kadar yap ve ortala.

## Kurallar

- Arayüzde boy yalnız 24, 20 ya da 16; 40 pikselden büyükte 48'lik çizimi büyüt. Arada kalan boya büyütüp küçültme; yazının yanındaysa `/text` olanı kullan.
- Yalnız ikondan oluşan düğmeye `aria-label` yaz. Yanında yazı olan ikonu ekran okuyucudan gizle.
- Seçili, rozetli hâl için ayrı ikon arama; `--hal` ya da bileşenin hâlini kullan.
- Var olan ikonları değiştirirken önce anlamlarını listele, toplu ara, karşılığı olmayanı eski hâlinde bırak ve söyle.

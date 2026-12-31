# Terzicon

**Markana göre dikilmiş ikonlar.** Sitenin adresini ver, onun rengini, köşesini ve çizgi kalınlığını taşıyan ikonları SVG, React, Vue ve Svelte olarak al. Sette 1.000 kadar ikon var. Sana sektörünün birkaç yüz ikonu gelir, `--sektor hepsi` yazarsan tamamı.

**[Canlı gör](https://terzicon.designedbyburak.com/tr/)** · [Bütün ikonlar](https://terzicon.designedbyburak.com/tr/icons/) · [Belgeler](https://terzicon.designedbyburak.com/tr/docs/install/) · [English](README.md)

Fikri beğendiysen bir yıldız bırak, başkalarının da bulmasını kolaylaştırır.

![Aynı on ikonun dört uydurma marka için çizilmiş hâli](.github/brands.svg)

Bunlar aynı ikonlar, dört kez çizildi. Terzicon hazır bir seti boyamaz: her ikon, kendisine verilen markaya göre kendini çizen küçük bir fonksiyondur.

## Dene

```sh
npx terzicon uyarla ornek.com --sektor moda
```

Komut siteyi bilgisayarındaki Chrome ile açar. Üst şeridi, logoyu, düğmeleri ve yazıyı ölçer, `terzicon-ornek` adında bir klasör yazar. Hiçbir yere veri gönderilmez.

```sh
npm i ./terzicon-ornek
```

```jsx
import { Cart, Favorite } from 'terzicon-ornek';
import { Support } from 'terzicon-ornek/text';

<Cart badge />
<Favorite selected />
<a href="/destek"><Support weight={600} /> Bize yazın</a>
```

Markan yoksa `npm i terzicon` aynı bileşenlerle sade seti verir.

## Farkı ne

- **Yazının yanındaki ikon yazıya uyar.** Her yazı kalınlığı için ayrı çizim vardır, yanındaki harfler kadar kalındır.
- **Bir ikon ve bir işaret yeni bir ikon eder.** `camera+off`, `folder+plus`, `card+lock`: 17 işaret, markana göre, her hâl ve boyda. İşaret ikonu bozuyorsa bunu söyler.
- **Seçili ve rozetli hâl gerçekten çizilir.** Tek bileşen, `selected` ve `badge` özellikleri.
- **24, 20 ve 16 piksel ayrı çizimlerdir.** Küçük olanın çizgisi kalın, ayrıntısı azdır.
- **Konuştuğun gibi ararsın.** `npx terzicon ara "kargom nerede"` sana `track-order` ikonunu verir. Türkçe ve İngilizce çalışır, SF Symbols ve Lucide adlarını da tanır.
- **Olmayanı söyler.** Tavus kuşu ararsan önce "henüz çizilmedi" der, sonra en yakınlarını adıyla sayar. Yanlış kuşu sessizce önüne koymaz.
- **Boyamadan iki renk.** `--hal iki-renk` ana çizgiyi bırakır, doğru küçük parçaya markanın vurgu rengini verir.
- **Logolar da var.** React, Instagram, Visa ve 150 kadarı daha, resmî şekliyle ve senin renginde. Hepsi sahiplerinindir: [nereden alındıkları](logos/logos.json).
- **Yapay zekâ araçları kullanabilir.** npm paketindeki `skill/SKILL.tr.md` dosyasından başlasın: önce markanın seti kurulur, sonra o sette aranır. `npx terzicon beceri` aynı dosyayı Claude Code için yazar, `ara`, `liste`, `al` ve `uyarla` komutlarında `--json` vardır.

## Başkası ne zaman daha iyi

- En çok seçeneği tek ve nötr bir çizgide istiyorsan [Lucide](https://lucide.dev) ve [Tabler](https://tabler.io/icons) daha geniş.
- Hiçbir sette olmayan özel bir resim istiyorsan onu çizdir.
- Henüz markan da siten de yoksa sade set iş görür, ama Terzicon'un en az fark yarattığı yer burası.

Kendi siteni ölç ya da sahibinin senden istediği siteyi. Başka bir markanın görünüşü onundur.

## Bugün çalışanlar

| Nerede                                                    | Durum                                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------------- |
| SVG dosyaları, sprite                                     | Denendi                                                                   |
| React 17 ve üstü                                          | React 19 ile denendi, tipleriyle birlikte                                 |
| Vue 3                                                     | Vue 3.5 ile denendi, tipleriyle birlikte                                  |
| Svelte 5                                                  | Svelte 5.63 ile denendi, tipleriyle birlikte                              |
| Web bileşeni; mağaza temaları, WordPress ve düz HTML için | Chrome'da denendi                                                         |
| SwiftUI                                                   | `--bicim swiftui`, özel SF Symbols; iOS 27 simülatöründe çalıştı          |
| Android görünümleri                                       | `--bicim android`, vector drawable; API 35 emülatöründe çalıştı           |
| Figma                                                     | [`packages/figma`](packages/figma) içinde bir eklenti; buradan derlenir   |
| Unity UI Toolkit                                          | `--bicim uitoolkit`; Unity 6000.7'de çalıştı                              |
| Flutter                                                   | `--bicim flutter`; `flutter test` içinde çalıştı, cihazda henüz denenmedi |
| React Native                                              | `--bicim react-native`; derleniyor, cihazda henüz denenmedi               |
| Iconify                                                   | Her sette `iconify.json` var; Iconify araçlarında henüz denenmedi         |
| Jetpack Compose                                           | Henüz yok                                                                 |

Node 22 ya da üstü gerekir. Site ölçmek için Chrome, Edge ya da Chromium da gerekir. Testler macOS, Windows ve Linux'ta çalışıyor.

## Belgeler

- [Kurulum](site/src/content/docs/tr/docs/install.md)
- [Kullanım](site/src/content/docs/tr/docs/usage.md): hâller, boylar, yazı, düz HTML, erişilebilirlik
- [Marka ayarı](site/src/content/docs/tr/docs/brand.md): ne ölçülür, elle nasıl değişir
- [Yapay zekâ aracına ver](site/src/content/docs/tr/docs/ai.md)

## Üzerinde çalış

```sh
npm install && npm run build && npm test
```

Her ikon [`icons/`](icons) içinde tek dosyadır. Nasıl çizileceği ve kod yazmadan nasıl önerileceği [CONTRIBUTING.md](CONTRIBUTING.md) dosyasında (İngilizce).

## Lisans

Kod ve ikonlar [MIT](LICENSE). Ticari işte de kullanabilirsin, ikonların yanında ad göstermen gerekmez. Seti başkasına verirken lisans dosyasını yanında bırak. Arama sözlerinin beslendiği açık kaynaklar ve kütüphaneler [NOTICE](NOTICE) dosyasında.

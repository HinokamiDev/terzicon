---
title: Marka ayarı
description: Renk, köşe ve kalınlığın siteden nasıl ölçüldüğü ve elle nasıl değiştirildiği.
---

Komut siteni açar ve dört şeye bakar.

## Çizgi rengi

Üst şeritteki yazının rengi. Üst şerit koyuysa ikon açık renk olur.

## Vurgu

Hem logoda hem sitede geçen renk. Seçili ikon ve rozet bununla boyanır. Sayfan için fazla açıksa, örneğin beyaz üstünde sarıysa, ikonlar ona en yakın görünen tonu alır ve komut bunu söyler.

## Köşe

Önce logonun köşelerine bakılır. Logo yeterli bilgi vermiyorsa düğmelerin ve görsellerin köşesi ölçülür.

## Kalınlık

Menü yazısının kalınlığı. İkon, yanındaki yazıyla aynı ağırlıkta durur. Logonun yatay çizgileri inceyse ikonun yatayları da incelir.

## Elle değiştir

Değiştirmek istediğini komuta ekle. Ana sayfada bir ayarı değiştirirsen komut bunu kendiliğinden yazar.

```sh
npx terzicon uyarla ornek.com --sektor kozmetik --vurgu "#E31C79" --kose 2
```

| Seçenek      | Ne                                 |
| ------------ | ---------------------------------- |
| `--murekkep` | Çizgi rengi                        |
| `--vurgu`    | Seçili hâl ve rozet                |
| `--kose`     | 0 keskin, 3.6 en yuvarlak          |
| `--kalinlik` | Çizgi kalınlığı, 1.2 ile 2.9 arası |

Ayar `terzicon-ornek/brand.json` içinde saklanır. Oradaki `override` alanına da yazabilirsin:

```json
{ "override": { "corner": 2, "accent": "#E31C79" } }
```

Alan adları `ink` (çizgi rengi), `accent` (vurgu), `corner` (köşe) ve `weight` (kalınlık).

Yazdıkların sonraki ölçümlerde de korunur. Siteyi baştan ölçmek için `--yeniden` seçeneğini kullan. Komut sitenin açık temasını ölçer, koyu temayı `--tema koyu` ile istersin.

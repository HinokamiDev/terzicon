---
title: Yapay zekâ aracına ver
description: Claude Code, Cursor ve benzeri araçlar için beceri dosyası, hazır istem ve makinece okunan belgeler.
---

Aracın ikonu kendisi çizmesin, setten alsın.

## Beceriyi kur

```sh
npx terzicon beceri
```

Claude Code için `.claude/skills/terzicon/SKILL.md` dosyasını yazar. Başka bir araç kullanıyorsan aynı dosyayı o aracın kural dosyasına ekle.

## İşe yarayan istem

```text
İkonlarımızı markamıza göre kur. Site: ornek.com, sektör: kozmetik.
Projedeki ikonların anlamlarını listele, setten toplu ara, karşılığı olanları değiştir.
Karşılığı olmayanı olduğu gibi bırak ve bana söyle.
```

## Araçların okuyacağı adresler

- [`/llms.txt`](https://terzicon.designedbyburak.com/llms.txt): belgelerin kısa dizini
- [`/llms-full.txt`](https://terzicon.designedbyburak.com/llms-full.txt): bütün belgeler tek dosyada
- [`/icons.json`](https://terzicon.designedbyburak.com/icons.json): bütün ikonların adı, anlamı ve hâlleri

`ara`, `liste`, `al` ve `uyarla` komutları `--json` ile programların okuyacağı çıktı verir.

## Araca verilen kurallar

- İkonu yeniden çizme, başka setten alma.
- Aynı işteki bütün ikonları tek aramada virgülle sor.
- Bulamadığın ikonu uydurma, eksik olduğunu söyle.

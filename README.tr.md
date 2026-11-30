# PUNCTUM

_nokta temelli terapilerin atlası: akupunktur, akupresür, moksibüsyon, kupa terapisi, aurikülo terapi, refleksoloji ve daha fazlası_

**Sürüm 2.5 · Son güncelleme: 2026-11-22**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM, **çevrimdışı** çalışan **tek dosyalı bir HTML uygulamasıdır** — hesap yok, izleme yok, sunucu yok. `punctum.html` dosyasını herhangi bir tarayıcıda açın.

## İçeriği

- 14 meridyen ve ekstra noktalar üzerinde **410 nokta**; konum, etkiler, uyarılar, adın anlamı ve doğrulama durumu (DSÖ metni / ≥2 kaynak / doğrulanmamış) ile
- **60 varyant** (akupunktur, akupresür, moksibüsyon, kupa, gua sha, lazer, TENS, aurikülo, refleksoloji, shiatsu, tuina, tartışmalı uygulamalar); adımlar, süre, güvenlik ve dürüst bir kanıt düzeyi ile
- Meridyen süzgeci ve kod aramalı **etkileşimli SVG haritalar** (vücut, el, ayak, kulak)
- Uyarı işaretleri, noktalar ve varyantlarla **durum dizini** (60); **kişisel rutinler** (oluşturma, rehberli seans, yazdırma, dışa/içe aktarma)
- 6 seviye / 24 dersten oluşan **kurs**, 200'den fazla soruluk **sınav**, **aralıklı tekrar kartları** (Leitner), sözlük, ölçüm rehberi (cun)
- **8 dil**: ro, en, fr, it, es, pt, de, hu · açık/koyu tema · klavye ve ekran okuyucu desteği · yazdırma · kurulabilir **PWA**
- **Akupresür odak noktasıdır**: nazik yöntemler varsayılan olarak gösterilir; iğneler, moksa, kupa ve kan alma yalnızca bilgi amaçlıdır, uyarılarla birlikte
- **Masaj**: aynı anda basılan 31 nokta birleşimi, 13 bölgesel sıra ve 14 teknik; zamanlı rehberli seanslar ve bir partner modu (geri bildirim ve STOP) ile
- **Yerel olarak saklanan kişisel güvenlik**: güvenlik profili, seans öncesi kontrol, “Neresi ağrıyor?”, öncesi/sonrası puan günlüğü, takvimli plan (.ics dışa aktarma), yazdırılabilir kartlar, haritada konum sınavı, ses, yüksek karşıtlık ve veri aktarımı

## Kanıt ve güvenlik

Bu uygulama **eğitim amaçlıdır** ve tıbbi tanı ya da tedavinin yerini almaz. Kanıt düzeyleri dürüstçe gösterilir (“orta”dan “kanıt yok”a kadar); tartışmalı uygulamalar bu şekilde etiketlenir. Nokta konumları 2008 DSÖ WPRO standardını izler, ancak DSÖ metninin tamamına her meridyen için erişilemedi; her noktanın durumu uygulamada gösterilir ve **Kaynaklar** sayfasında özetlenir. Tam denetim ve doğrulanmamış kalan iddialar için `research/` dizinine bakın.

## Kullanım

`dist/punctum.html` dosyasını açın (ya da uygulama olarak kurmak için `dist/pwa/` dizinini HTTPS üzerinden sunun). İlerleme (kurs, kartlar, rutinler) tarayıcınızda yerel olarak kaydedilir.

## Geliştirme

Modüler kaynak `src/` içindedir; `python3 build.py` tek dosyayı derler. Testler: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (görünümler, veri bütünlüğü, diller, maymun testi), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Lisans ve destek

MIT Lisansı · © 2026 Alexandru-Ionuț Chiuță (Alexio). Beğendiyseniz projeyi destekleyebilirsiniz: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

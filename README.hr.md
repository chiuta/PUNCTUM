# PUNCTUM

_atlas točkastih terapija: akupunktura, akupresura, moksibustija, kupping, aurikuloterapija, refleksologija i više_

**Verzija 2.5 · Zadnje ažuriranje: 22. 11. 2026.**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM je **HTML aplikacija u jednoj datoteci** koja radi **izvan mreže** — bez računa, bez praćenja, bez poslužitelja. Otvorite `punctum.html` u bilo kojem pregledniku.

## Što sadrži

- **410 točaka** na 14 meridijana plus dodatne točke, s položajem, djelovanjem, upozorenjima, značenjem naziva i statusom provjere (tekst SZO-a / ≥2 izvora / neprovjereno)
- **60 varijanti** (akupunktura, akupresura, moksibustija, kupping, gua sha, laser, TENS, aurikularna terapija, refleksologija, shiatsu, tuina, kontroverzne prakse) s koracima, trajanjem, sigurnošću i iskrenom razinom dokaza
- **Interaktivne SVG karte** (tijelo, šaka, stopalo, uho) s filtrom meridijana i pretraživanjem po šifri
- **Kazalo stanja** (60) s crvenim zastavicama, točkama i varijantama; **osobne rutine** (izrada, vođena sesija, ispis, izvoz/uvoz)
- **Tečaj** sa 6 razina / 24 lekcije, **kviz** s više od 200 pitanja, **kartice za razmaknuto ponavljanje** (Leitner), pojmovnik, vodič za mjerenje (cun)
- **8 jezika**: ro, en, fr, it, es, pt, de, hu · svijetla/tamna tema · podrška za tipkovnicu i čitače zaslona · ispis · **PWA** koji se može instalirati
- **Fokus je na akupresuri**: prema zadanim postavkama prikazuju se nježne metode; igle, moksa, kupping i puštanje krvi dani su samo kao informacija, uz upozorenja
- **Masaža**: 31 kombinacija točaka koje se pritišću istodobno, 13 regionalnih slijedova i 14 tehnika, s vođenim sesijama po vremenu i partnerskim načinom (povratna informacija i STOP)
- **Osobna sigurnost, pohranjena lokalno**: sigurnosni profil, provjera prije sesije, „Gdje vas boli?”, dnevnik ocjena prije/poslije, plan s izvozom u kalendar (.ics), kartice za ispis, ispitivanje položaja na karti, glas, visoki kontrast i prijenos podataka

## Dokazi i sigurnost

Ova je aplikacija **edukativna** i ne zamjenjuje liječničku dijagnozu ni liječenje. Razine dokaza prikazane su iskreno (od „umjerenih” do „bez dokaza”); kontroverzne prakse označene su kao takve. Položaji točaka slijede standard SZO-a WPRO iz 2008., ali cjeloviti tekst SZO-a nije se mogao provjeriti za svaki meridijan; status svake točke prikazan je u aplikaciji i sažet na stranici **Reference**. Potpunu reviziju i tvrdnje koje ostaju nepotvrđene potražite u `research/`.

## Uporaba

Otvorite `dist/punctum.html` (ili posluživanjem `dist/pwa/` preko HTTPS-a instalirajte kao aplikaciju). Napredak (tečaj, kartice, rutine) sprema se lokalno u vašem pregledniku.

## Razvoj

Modularni izvorni kod nalazi se u `src/`; `python3 build.py` sastavlja jedinstvenu datoteku. Testovi: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (prikazi, cjelovitost podataka, jezici, majmunski test), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licencija i podrška

MIT licencija · © 2026 Alexandru-Ionuț Chiuță (Alexio). Ako vam se sviđa, možete podržati projekt: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

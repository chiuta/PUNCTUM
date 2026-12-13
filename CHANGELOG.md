# PUNCTUM — jurnal de versiuni

## Neversionat — 2026-12-13 (remedieri P0)

- «Unde te doare?»: triaj vizibil de semne de alarmă (112 / cameră de gardă) pus ÎNAINTE de zonă; rutinele apar doar după confirmarea „Niciunul dintre aceste semne nu se aplică” (cod nou, pe ramura p0/triaj-durere; netestat în browser dincolo de pornire fără erori). Traduceri în 7 limbi; src/ și index.html/punctum.html modificate în paralel (fără rulare build.py), hash-uri recalculate.

## 2.6.5 — 2026-12-13

SEO: descriere a paginii (lipsea), adresă canonică, Open Graph și Twitter, JSON-LD, robots.txt și sitemap.xml; copia pentru descărcare punctum.html este din nou identică cu index.html (rămăsese pe kitul 1.8.1).

## 2.6.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.6.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)
- Copia pentru descărcare `punctum.html` (fișierul pe care îl indică README-ul pentru deschiderea offline) rămăsese la versiunea 2.5, cu modulele de kit core, store, dialog, label, bundle, fără cele adăugate între timp în `index.html` (exit, view, a11y, share, ux); acum este identică cu `index.html`, deci primește aceleași corecturi și aceleași teste

## 2.6.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.6.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.6.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.5.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.5 (fff-kit alignment, 2026-11-07)
- Aligned with fff-kit (core, store, dialog, label, bundle): transparency label on `#app-version`, `app.json`, application-version/last-updated meta.
- Native `confirm()`/`alert()` replaced by `FFF.dialog` (accessible modal, translated); tests press "Yes" in the dialog.
- Footer button contrast fixed (axe: 0 violations in 8 scenarios).
- CSP without `unsafe-inline`: the ~140 inline handlers (onclick/onchange/oninput/onkeydown) became a handler registry (`src/js/98_handlers.js`) with delegated listeners; dynamic arguments travel in `data-a-<id>-<k>` attributes.
- `fff.config.json` documents one exception: unprefixed storage keys `punctum` / `acupunctura` (existing user data).
- `tests/suite.test.mjs` runs the whole suite.

## 2.5 — 2026-11-04
Audit super adversarial (4 auditori independenți: medical, cod/securitate, performanță/accesibilitate, traduceri) și aplicarea tuturor corecturilor. Rapoartele sunt în `research/audit2_*.md`, iar ce s-a aplicat în `research/audit2_*_aplicat.md`.
- **Siguranță medicală** (35 de constatări aplicate): lista de semne de alarmă crește la 9 (cefalee „în trăsnet", AVC, coada de cal, abdomen acut, ideație suicidară etc.); mesajul de alarmă depinde de semn (112 pentru piept/AVC); detectorul de urgență din căutare prinde formulări uzuale; textele de siguranță ale combinațiilor/secvențelor/protocoalelor apar în poarta de siguranță și în „Unde te doare?"; profil necompletat → avertisment; 6 bife noi de profil; sarcina marchează încă 10 puncte (extindere prudențială) și blochează secvențele relevante; tromboza blochează și protocoalele; sesiunile pentru copii devin atingere ușoară, fără cronometru de presiune; BL1 scos din auto-presiune; bifă de acord medical la motivele „doar cu acordul medicului".
- **Cod și securitate**: reparată bucla observatorului de traduceri, reconstrucția ferestrei de sesiune la fiecare secundă (se pierdeau click-urile, inclusiv STOP-ul partenerului), cronometru pe timp real, import de stare mai strict, „Șterge tot" curăță și cheia veche, ICS stabil, scor „după" fără valoare implicită; CSP strict; service worker cu versiune legată de aplicație și stale-while-revalidate.
- **Accesibilitate**: dialog accesibil (focus, trap, Escape, fundal inert), anunțuri live, etichete traduse, ținte tactile ≥44 px, fără defilare orizontală la text 150 %, contraste reparate.
- **Performanță** (telefon emulat, CPU 4× mai lent): primul conținut 1004 → 532 ms, lista de puncte 655 → ~200 ms, atingere stea 598 → ~25 ms, comutare limbă 1351 → ~340 ms.
- **Traduceri**: reparat un bloc de 74 de șiruri decalate în en/it/es/pt (un avertisment de sarcină apărea cu textul altui șir), 593 de șiruri noi traduse în 7 limbi, terminologie italiană unificată (digitopressione), 24 de corecturi de sens (hu, pt, es, it).
- Limite rămase: traduceri neverificate de vorbitori nativi; registrul tu/vous (fr) și tu/você (pt) încă mixt în șirurile mai vechi; conținutul medical auditat doar de AI, nu de un clinician; testat doar în Chromium; examenul pe hartă nu are încă alternativă de tastatură; sursele Cochrane CD003281 și Springer nu au putut fi verificate.

## 2.4 — 2026-11-04
Masaj pe mai multe puncte simultan și 10 funcții noi, toate cu siguranța în față.
- **Masaj** (secțiune nouă): 31 de combinații de puncte apăsate simultan, 13 secvențe pe regiuni, 14 tehnici de bază, liste de siguranță, dovezi cu niveluri oneste. Audit adversarial aplicat (`research/audit_masaj.md`, `audit_masaj_aplicat.md`).
- **Profil de siguranță** (sarcină, anticoagulante, tromboză, osteoporoză, oncologie, stimulator, neuropatie, hernie, piele): blochează sau avertizează pe puncte, variante, combinații și secvențe.
- **Triaj înainte de sesiune** (semne de alarmă → sesiune blocată), scor înainte/după, **Jurnal** cu grafic și export CSV.
- **Mod partener** (consimțământ, feedback, STOP), **voce** și inel de respirație, **plan săptămânal** cu export .ics, **fișe de tipărit**.
- **„Unde te doare?"** (hartă corporală; semne de alarmă → 112, fără sugestii pentru durere ascuțită/arsură), **căutare în limbaj natural** cu alertă de urgență, **examen pe hartă**.
- **Accesibilitate**: text mărit, contrast ridicat, mișcare redusă. **Transfer de stare** prin fișier sau cod.
- 735 de șiruri noi traduse în 7 limbi; 0 rămășițe românești (i18n_deep). Teste noi: `tests/features.js`.
- Limite: traduceri neverificate de nativi; testat doar în Chromium; 18 variante „blânde" alese de mine, de confirmat de un specialist; conținutul de masaj nu a fost revizuit de un clinician; fără cameră AR și fără verificator de interacțiuni medicamentoase (excluse deliberat, nesigure).

## 2.3 — 2026-11-04
Reorientare spre presopunctură, pentru reducerea riscurilor medicale.
- Presopunctura este modul principal: apare prima în meniu și pe pagina de start, cu text nou despre ce este și ce reguli are; acupunctura devine secțiune „doar informativ".
- Variante: implicit se văd 18 variante de presopunctură și metode blânde. Cele 60 de variante rămân la un clic, cu avertisment pe fiecare fișă (⛔ doar practicant calificat / ⚠ numai după instruire). Linkurile către o variantă invazivă comută automat pe „toate".
- Afecțiuni: implicit se ascund variantele cu ace, ventuze umede și moxă directă.
- Puncte: notă despre presiunea corectă; avertismentele despre „înțepare" sunt marcate „Pentru acupunctori".
- Avertismentul general și sloganul (8 limbi) subliniază presopunctura. 25 de șiruri noi traduse în 7 limbi.

## 2.2 — 2026-11-04
Verificare și reparare completă (a treia trecere).
- Test nou `tests/i18n_deep.js`: randează toate punctele, variantele, lecțiile, afecțiunile, cardurile și întrebările în fiecare limbă; 0 rămășițe românești în ~13.000 de șiruri/limbă.
- Fragmentele din jurul linkurilor (`linkify`) se traduc întregi, cu ordinea corectă a cuvintelor.
- Cardul de meridian (flashcard) folosește șirul tradus; 4 șiruri noi traduse în 7 limbi.
- Referințe: Cochrane și ACP (Ann Intern Med 2017;166:514–530) trec la DOI; Ho 2025 la DOI. `legislatie.just.ro` rămâne generic (neverificat), iar Springer 2025 nu a putut fi deschis automat.
- Test nou `tests/data.js` (integritate încrucișată a datelor), `a11y.js` extins.

## 2.1 (2026-11-04) — audit adversarial
- **Securitate**: reparat XSS prin id de rutină; stare coruptă din localStorage nu mai blochează aplicația (`research/audit_adversarial_cod.md`)
- **Conținut medical**: audit independent al afecțiunilor (82 corecturi: dovezi coborâte la „limitat” unde ghidurile nu susțin, semnale de alarmă noi), quiz (56), curs/protocoale/siguranță (74), avertismente per punct (46 de puncte), 43 de corecturi de traducere (ex. maghiară „vérvétel”→„vérengedés”)
- **Siguranță în interfață**: sursă unică pentru semnalul de sarcină, avertismente în tipărire, casetă vizibilă pe fișa punctului și în sesiune
- **Accesibilitate**: contrast WCAG în ambele teme, ținte tactile
- **Mărime**: 6,0 MB → 3,7 MB (chei de traducere comune)
- Teste noi: `adversarial.js`, `contrast.js`, `all.sh`

## 2.0 (2026-11-04) — 20 de iterații cu agenți
1. Bază modulară (`src/`, `build.py`), teste automate (`tests/run.js`)
2. Comparație cu aplicații concurente (`research/competitors_*.md`): lacune identificate → hărți interactive, index de afecțiuni, rutine, flashcarduri, curs, verificare onestă a datelor
3–6. 410 puncte complete pe 14 meridiane + extra, cu semnificația numelui și stare de verificare
7. Hărți SVG interactive (corp, mână, picior, ureche)
8. Index de 60 de afecțiuni + rutine personale
9–10. Curs de 6 niveluri / 24 de lecții; quiz de 200+ întrebări; flashcarduri Leitner
11. Audit de acuratețe (4 audituri de puncte, 2 de variante) + pagina Referințe
12. Accesibilitate (link de salt, focus, ARIA, tipărire) + `tests/a11y.js`
13–16. Traducere completă în en, fr, it, es, pt, de, hu (≈5.900 de șiruri) + `tests/i18n_cov.js`
17. PWA (manifest, service worker, pictograme), verificat offline
18–19. Monkey test în toate cele 8 limbi, corectări
20. README în 8 limbi, LICENSE MIT, arhivă

## Limite cunoscute
- Textul OMS integral nu a putut fi consultat pentru BL45–67, KI, PC, TE, GB, LR, CV, GV și punctele extra (surse secundare, marcate `s`); unele puncte sunt `neverificat`.
- Semnificațiile numelor sunt traduceri aproximative.
- Traducerile sunt făcute de modele și nu au fost revizuite de vorbitori nativi.
- Pozițiile de pe hărți sunt schematice.

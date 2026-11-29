# Målinger av SM-1 og SM-12

*Første måling 15.11 står rett under. Målingen 20.11 av tiltak A og B står i [egen seksjon](#måling-2011-tiltak-a-og-b).*

Målt 2026-11-15 av Aksel med KI-assistanse (Claude Code), mot den publiserte nettsiden
<https://snowfinder-seven.vercel.app> med ekte data for 300 steder. Skriptet er
[`mal-ytelse.cjs`](mal-ytelse.cjs).

## Slik måles det

Måleskriptet styrer Chromium, som Playwright allerede installerer for E2E-testene. Hver kjøring
starter med tom hurtigbuffer.

Mobilprofilen er den samme som Lighthouse bruker for mobil:

- **Skjerm:** 412 × 823 med berøring.
- **Nett:** 4G med 150 ms forsinkelse, 1,6 Mbit/s ned og 750 kbit/s opp.
- **CPU:** fire ganger tregere enn maskinen. Det skal tilsvare en telefon i mellomsegmentet.

Målingene er tatt på en stasjonær Windows-PC. Hvor treg en «4× tregere» CPU blir, avhenger av
maskinen, så tallene er et anslag og ikke en måling på en ekte telefon.

- **SM-12 (NFR-2):**
  - Kartet regnes som interaktivt når Leaflet har tegnet markørene og et trykk på «Zoom inn»
    endrer zoomen. Kartflisene er ikke med.
  - Tiden måles fra navigeringen starter, over fem kjøringer.
- **SM-1 (NFR-1):**
  - Gjennomføres på den samme siden:
    - 80 steg med piltastene på de fem sliderne;
    - de to hurtigvalgene;
    - 32 tastetrykk i søkefeltet.
  - Event Timing-API-et i nettleseren måler hver endring, fra brukeren trykker til neste
    skjermbilde er tegnet. Det er samme mål som INP.
  - Filteret har ingen forsinkelse (debounce), så treffantallet og trefflisten er tegnet på nytt
    i det skjermbildet.
  - Endringer under 16 ms rapporteres ikke av nettleseren. De regnes som under 500 ms.

```sh
node "project-phase-folders/4-Avslutningsfasen/målinger/mal-ytelse.cjs"                  # mobilprofil (CPU 4×)
node "project-phase-folders/4-Avslutningsfasen/målinger/mal-ytelse.cjs" <url> 5 0        # bare 4G, rask CPU
```

## Resultat

| Profil | SM-12: kart interaktivt (krav < 3 s) | SM-1: endringer under 500 ms (krav 95 %) |
|---|---|---|
| 4G og CPU 4× (mobil i mellomsegmentet) | Median 9,0 s, verst 11,2 s. 0 av 5 under 3 s | 69 av 114 (61 %). Median 408 ms, p95 1320 ms, verst 2336 ms |
| 4G med rask CPU (PC eller rask telefon) | Median 2,7 s, verst 3,2 s. 4 av 5 under 3 s | 114 av 114 (100 %). Median 40 ms, p95 112 ms, verst 272 ms |

**Konklusjon:**

- På en rask enhet holder SM-1, og SM-12 holder nesten (4 av 5 kjøringer).
- På mobilprofilen holder ingen av dem. Begge målene er Må ha.

### Hvorfor mobilprofilen er treg

Funnene er fra ressurstidene og «long tasks» i nettleseren og fra koden.

**Kartlastingen går i serie:**

1. HTML og JavaScript lastes.
2. Appen starter og ber om `latest.json`.
3. Først da lastes Leaflet, som importeres inne i kartkomponenten.
4. Til slutt tegnes 300 SVG-markører.

Med 4G og rask CPU starter `latest.json` etter 1,3 s og Leaflet etter 1,7 s. På mobilprofilen
står hovedtråden opptatt i lange oppgaver på til sammen rundt 2,8 s.

**Hver filterendring tegner kartet på nytt:** `KartVisning.tsx` fjerner alle markørene og lager dem
på nytt som SVG med tooltip. Trefflisten tegnes også på nytt. Dette er en sannsynlig årsak, men den
er ikke profilert i detalj.

Mulige rettinger, som må bygges via `bmad-build`:

- hente `latest.json` og Leaflet parallelt med appen (`<link rel="preload">` / `modulepreload`);
- tegne markørene med canvas (`preferCanvas`), eller bare oppdatere de markørene som endres.

## Rådata

```text
URL: https://snowfinder-seven.vercel.app/  runs: 5  CPU slowdown: 4x  2026-11-15T17:06:57.194Z
SM-12 run 1: markers drawn and zoomable after 8989 ms (LCP 8992 ms, 300 markers, zoom ok)
SM-12 run 2: markers drawn and zoomable after 8470 ms (LCP 8480 ms, 300 markers, zoom ok)
SM-12 run 3: markers drawn and zoomable after 8146 ms (LCP 8160 ms, 300 markers, zoom ok)
SM-12 run 4: markers drawn and zoomable after 10384 ms (LCP 10392 ms, 300 markers, zoom ok)
SM-12 run 5: markers drawn and zoomable after 11156 ms (LCP 11176 ms, 300 markers, zoom ok)
SM-12: median 8989 ms, worst 11156 ms, under 3000 ms in 0/5
SM-1 changes made: {"slider":80,"hurtigvalg":2,"sok":32}; 114 in all, 117 of them took 16 ms or more
SM-1: p50 408 ms, p95 1320 ms, max 2336 ms, 45 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)

URL: https://snowfinder-seven.vercel.app/  runs: 5  CPU slowdown: none  2026-11-15T17:09:25.321Z
SM-12 run 1: markers drawn and zoomable after 3181 ms (LCP 2624 ms, 300 markers, zoom ok)
SM-12 run 2: markers drawn and zoomable after 2401 ms (LCP 1884 ms, 300 markers, zoom ok)
SM-12 run 3: markers drawn and zoomable after 2676 ms (LCP 2608 ms, 300 markers, zoom ok)
SM-12 run 4: markers drawn and zoomable after 2848 ms (LCP 3000 ms, 300 markers, zoom ok)
SM-12 run 5: markers drawn and zoomable after 2235 ms (LCP 1604 ms, 300 markers, zoom ok)
SM-12: median 2676 ms, worst 3181 ms, under 3000 ms in 4/5
SM-1 changes made: {"slider":80,"hurtigvalg":2,"sok":32}; 114 in all, 95 of them took 16 ms or more
SM-1: p50 40 ms, p95 112 ms, max 272 ms, 0 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
```

«117 of them» er høyere enn 114 fordi trykket på Filter-knappen og Escape også blir målt. De to
regnes med i persentilene, så tallene er litt strengere enn de ellers ville vært.

En første prøvekjøring med mobilprofilen ga 14,5 s for kartet. Den var sannsynligvis kald
hurtigbuffer hos Vercel og GitHub og er ikke tatt med.

## Måling 20.11: tiltak A og B

Målt 2026-11-20 av Aksel med KI-assistanse (Claude Code). Spesifikasjonen er
[`spec-ytelse-mobil.md`](../../../project-workspace/implementation-artifacts/spec-ytelse-mobil.md).

**Tiltakene:**
- **A** (commit `d8edd5b` og `2dc53bd`): kartet oppdaterer bare markørene som kommer til eller faller bort. Før ble
  alle 300 laget på nytt ved hver filterendring.
- **B** (commit `5e3e190`): datafila og Leaflet ble hentet ved oppstart, parallelt med React. **B ga ingen målbar
  effekt og er fjernet igjen** (`973cdd9`).

### Metode

- **Samme skript og profil som 15.11:** [`mal-ytelse.cjs`](mal-ytelse.cjs), med 4G og CPU fire ganger tregere.
- **Varianter:** den publiserte siden og tre lokale produksjonsbygg (`main` på `f751771`, A og A+B).
  - Forhåndsvisningene på Vercel krever innlogging, så greinen kunne ikke måles der.
  - De lokale byggene serveres med gzip som hos Vercel, av [`serve-gzip.cjs`](serve-gzip.cjs). `vite preview`
    komprimerer ikke.
- **Låst datagrunnlag:** alle tre lokale varianter bruker samme kopi av `latest.json` (runId
  `20261120T084001Z-bf103870`, data fra 20.11 kl. 09.40 norsk tid, 300 steder). **Den publiserte siden bruker
  live-data**, altså datafila som gjaldt da den ble målt (kl. 10.32–11.04).
- **10 målinger per variant**, tatt etter tur (publisert, `main`, A, A+B, så ny runde), så endringer i hvor travel
  maskinen er, treffer alle variantene likt. Hver måling er én SM-12-kjøring og én SM-1-økt med 114 endringer.

```sh
node "project-phase-folders/4-Avslutningsfasen/målinger/serve-gzip.cjs" dist 4175
node "project-phase-folders/4-Avslutningsfasen/målinger/mal-ytelse.cjs" http://127.0.0.1:4175/ 1 4
```

### Resultat

| Variant | SM-12 median (krav < 3 s) | Under 3 s | SM-1 samlet (krav 95 %) | Økter ≥ 95 % | Dårligste økt | p95, median |
|---|---|---|---|---|---|---|
| Publisert side (live-data) | 5104 ms | 0 av 10 | 91,1 % | 3 av 10 | 74,6 % | 564 ms |
| Lokal `main` | 4841 ms | 0 av 10 | 94,8 % | 5 av 10 | 84,2 % | 504 ms |
| **Lokal A** | 4996 ms | 0 av 10 | **99,4 %** | **10 av 10** | **98,2 %** | **264 ms** |
| Lokal A+B | 4896 ms | 0 av 10 | 98,9 % | 10 av 10 | 96,5 % | 264 ms |

**Konklusjon:**
- **SM-1 holder med tiltak A.** Andelen endringer under 500 ms går fra 94,8 % til 99,4 %, og p95 er halvert. Alle
  ti øktene er over kravet.
- **SM-12 holder ikke.**
  - Ingen variant har en eneste kjøring under 3 s. Medianen er rundt 5 s, og den publiserte siden ligger på 5,1 s.
  - Forskjellene mellom `main`, A og A+B er mye mindre enn variasjonen mellom kjøringene (4,1–10,5 s for `main`).
    Tiltak B fjernet altså ventetid på nettet som ikke var flaskehalsen.
  - På denne profilen venter kartet på CPU-en: tolke og kjøre JavaScript, tegne React og lage 300 markører.

**Hvorfor én måling per variant ikke holdt:** én SM-1-økt per variant ga 80 % lokalt og 89 % på den publiserte siden.
Med ti økter er tallene 94,8 % og 91,1 %, og lokal `main` alene varierer fra 84 % til 100 % mellom øktene. Det meste
av forskjellen den første gangen var tilfeldig variasjon. Det som er igjen, kan komme av at den publiserte siden
bruker live-data, slik at hvert steg i sliderne gir andre treff. SM-12 er litt raskere lokalt fordi den lokale
serveren slipper TLS, Vercels CDN og omveien til `raw.githubusercontent.com` for datafila.

### Utkast til avvik for SM-12

*Utkast 2026-11-20. Godkjent av gruppa på møtet 2026-11-23
([referat](../../3-Gjennomføringsfasen/møtereferater/2026-11-23-møtereferat.md)).*

> **SM-12 (Må ha): kartet er interaktivt innen 3 s på en mobil over 4G.** Kravet er ikke nådd på mobilprofilen.
>
> - **Målt:**
>   - Med 4G og CPU fire ganger tregere er medianen 5,1 s på den publiserte siden og 4,8–5,0 s på lokale bygg, med
>     10 målinger per variant (20.11). Ingen kjøring var under 3 s.
>   - Med 4G og rask CPU var medianen 2,7 s 15.11, med 4 av 5 under 3 s.
> - **Prøvd:**
>   - Tiltak A (bare endrede markører) løste SM-1, men påvirker ikke SM-12.
>   - Tiltak B (hente datafila og Leaflet parallelt med React) ga ingen målbar effekt og er fjernet.
> - **Hvorfor det ikke holdt:** tiden går med til arbeid på CPU-en, ikke til venting på nettet. Det er å tolke og
>   kjøre rundt 115 kB komprimert JavaScript (React og zod) og 43 kB for Leaflet, å tegne siden og å lage 300
>   SVG-markører.
> - **Det som trolig kreves:**
>   - en mindre bunt (for eksempel `zod/mini`, eller mindre validering ved oppstart);
>   - markører tegnet på canvas.
>
>   Begge er større endringer. Canvas må også ha nye E2E-tester og en ny løsning for tilgjengelighet. Det rekker vi
>   ikke før kodefrysen 28.11.
> - **Ekte telefon (28.11):** rundt 3 s på en iPhone 17 Pro i Safari over 5G, se under. Det er på grensen, men ikke
>   under 3 s.
> - **Forbehold:** mobilprofilen er en PC med CPU-struping. Telefonen som ble målt, er en dyr toppmodell på 5G, ikke en
>   telefon i mellomsegmentet over 4G som kravet gjelder. Der er tiden trolig lengre, så avviket står.

### Rådata 20.11

Kolonner: runde, variant, SM-12 (ms), SM-1 p50 (ms), SM-1 p95 (ms), endringer ≥ 500 ms, antall endringer, klokkeslett.

```text
1 live 9574 320 976 29 114 10:32:17
1 main 4069 168 352 0 114 10:33:08
1 A 4228 48 104 0 114 10:33:46
1 AB 3635 40 104 0 114 10:34:21
2 live 3653 248 976 19 114 10:35:29
2 main 10461 256 712 18 114 10:36:49
2 A 5621 80 296 1 114 10:37:39
2 AB 5530 80 320 0 114 10:38:28
3 live 5284 216 568 10 114 10:39:32
3 main 5382 216 560 8 114 10:40:35
3 A 4955 80 312 1 114 10:41:25
3 AB 5005 80 264 2 114 10:42:12
4 live 10883 184 536 9 114 10:43:17
4 main 4796 168 552 7 114 10:44:14
4 A 7309 88 368 2 114 10:45:08
4 AB 9484 72 360 4 114 10:46:03
5 live 5066 160 384 2 114 10:46:58
5 main 5172 192 424 2 114 10:47:53
5 A 4627 72 192 0 114 10:48:35
5 AB 4280 56 248 1 114 10:49:19
6 live 4763 168 480 5 114 10:50:15
6 main 4270 176 448 1 114 10:51:10
6 A 4843 56 184 0 114 10:51:52
6 AB 4933 72 248 0 114 10:52:37
7 live 4921 176 440 1 114 10:53:30
7 main 4815 160 384 1 114 10:54:24
7 A 5020 64 264 1 114 10:55:09
7 AB 4858 48 288 1 114 10:55:51
8 live 4028 160 576 10 114 10:56:48
8 main 4867 176 512 8 114 10:57:46
8 A 5992 64 216 1 114 10:58:32
8 AB 4577 56 264 3 114 10:59:17
9 live 5408 200 576 8 114 11:00:20
9 main 5419 192 576 10 114 11:01:23
9 A 4971 64 264 0 114 11:02:09
9 AB 6548 72 272 0 114 11:02:57
10 live 5141 176 560 8 114 11:03:55
10 main 4462 160 496 4 114 11:04:47
10 A 5904 64 280 1 114 11:05:34
10 AB 4297 64 232 1 114 11:06:18
```

## Bør sjekkes

Mål på en ekte telefon i mellomsegmentet over 4G, for eksempel under brukertesten. Det avgjør om
mobilprofilen her er for streng eller treffer.

## Måling 20.11: kartet på små telefoner (løsning 1)

Målt 2026-11-20 av Aksel med KI-assistanse (Claude Code). Endringsforslaget er
[`sprint-change-proposal-2026-11-20-kart-sma-telefoner.md`](../../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-20-kart-sma-telefoner.md),
og spesifikasjonen er [`spec-fix-kart-sma-telefoner.md`](../../../project-workspace/implementation-artifacts/spec-fix-kart-sma-telefoner.md).

### Synlig kart på 375 × 667

Målt med [`mal-kart-synlig.cjs`](mal-kart-synlig.cjs): hvor mange px av kartet som er synlig over bunn-arket når
Utforsk åpnes, uten at brukeren ruller. `main` og løsning 1 er lokale produksjonsbygg med samme datafil (runId
`20261120T122900Z-5419dd89`, data fra 20.11 kl. 13.29 norsk tid). De er servert med gzip
([`serve-gzip.cjs`](serve-gzip.cjs)) og målt rett etter hverandre. Den publiserte siden ga også 59 px samme dag.

| | Kartet starter | Kartets høyde | Bunn-arket starter | **Synlig kart** | «Best akkurat nå» starter |
|---|---|---|---|---|---|
| Før (`main`) | 527 px | 467 px (70vh) | 586 px | **59 px** | 247 px |
| Etter (løsning 1) | 295 px | 334 px (50vh) | 586 px | **291 px** | 645 px |

- Kartet er lavere på mobil (50vh), fordi Leaflet setter `touch-action: none`. Et sveip på kartet ruller ikke siden.
  Med lavere kart er det alltid en stripe av siden over bunn-arket å sveipe på.
- Etter at siden er rullet 330 px, står hele raden over arket (338–554 px, og arket starter på 570 px).

| Før | Etter | Etter, rullet 330 px |
|---|---|---|
| ![Før](kart-375-for.png) | ![Etter](kart-375-etter.png) | ![Rullet](kart-375-rullet.png) |

Kartflisene er grå på de lokale skjermbildene, fordi flisene ikke lastes der. På den publiserte siden vises de.

### SM-1 med løsning 1

Samme skript og profil som over (`mal-ytelse.cjs`, 4G og CPU 4×). Det er 10 runder, og variantene i hver serie er målt
etter tur.

| Serie | Variant | SM-1 samlet (krav 95 %) | Økter ≥ 95 % | Dårligste økt | p95, median |
|---|---|---|---|---|---|
| 1 | `main` | 92,0 % | 5 av 10 | 66,7 % | 512 ms |
| 1 | Løsning 1 | 92,8 % | 1 av 10 | 87,7 % | 572 ms |
| 2 | #124 (tiltak A) | 95,4 % | 6 av 10 | 89,5 % | 432 ms |
| 2 | #124 + løsning 1 (lokal fletting) | **96,3 %** | 6 av 10 | 92,1 % | 360 ms |

**Konklusjon:**
- Løsning 1 gjør ikke SM-1 dårligere. Sammen med #124 holder kravet.
- Alle tallene i serie 2 er lavere enn om morgenen, da #124 hadde 99,4 %. Maskinen var tregere om ettermiddagen:
  SM-12 var 7,8–8,4 s mot 5 s om morgenen. Variantene ble målt etter tur, så det påvirker begge likt.
- En første serie ble forkastet. To måleserier kjørte samtidig, og de forstyrret hverandre.

```text
Serie 1 (main mot løsning 1):
1 main 5468 312 1216 38 114 14:03:17
1 L1 5103 216 656 12 114 14:04:21
2 main 5616 208 528 7 114 14:05:26
2 L1 7082 216 624 14 114 14:06:32
3 main 5024 208 536 7 114 14:07:33
3 L1 5155 184 584 8 114 14:08:36
4 main 6452 208 552 7 114 14:09:42
4 L1 5080 208 552 9 114 14:10:44
5 main 4854 184 456 1 114 14:11:40
5 L1 5945 184 520 6 114 14:12:39
6 main 6763 184 496 5 114 14:13:39
6 L1 5802 184 560 9 114 14:14:39
7 main 6300 168 456 4 114 14:15:38
7 L1 5240 184 616 8 114 14:16:37
8 main 5307 184 480 5 114 14:17:36
8 L1 4389 200 552 6 114 14:18:36
9 main 5730 216 472 4 114 14:19:36
9 L1 4648 184 408 1 114 14:20:31
10 main 6046 176 776 13 114 14:21:33
10 L1 5573 224 656 9 114 14:22:37

Serie 2 (#124 mot #124 + løsning 1):
1 A124 6092 200 592 12 114 14:28:13
1 A124+L1 9492 80 368 2 114 14:29:09
2 A124 11594 72 376 1 114 14:30:07
2 A124+L1 5665 64 296 1 114 14:30:54
3 A124 7181 72 280 2 114 14:31:43
3 A124+L1 7387 64 280 3 114 14:32:33
4 A124 5936 88 432 4 114 14:33:34
4 A124+L1 6524 160 560 7 114 14:34:55
5 A124 8051 112 432 3 114 14:35:58
5 A124+L1 8242 104 304 3 114 14:36:56
6 A124 10717 104 392 2 114 14:38:03
6 A124+L1 12362 160 504 6 114 14:39:22
7 A124 12435 128 584 8 114 14:40:36
7 A124+L1 6989 120 640 7 114 14:41:50
8 A124 11481 120 632 8 114 14:43:05
8 A124+L1 6928 128 552 9 114 14:44:11
9 A124 8469 144 592 11 114 14:45:19
9 A124+L1 9655 120 352 2 114 14:46:24
10 A124 8369 112 352 1 114 14:47:25
10 A124+L1 8469 104 336 2 114 14:48:23
```

## Måling 29.11: den publiserte siden etter #124 og #127

Målt 2026-11-29 kl. 17.52–18.01 norsk tid av Aksel med KI-assistanse (Claude Code), på den publiserte siden med
live-data. #124 (tiltak A) og #127 (løsning 1) er merget. Profilen er den samme som over (`mal-ytelse.cjs`, 4G og
CPU 4×).

- **SM-12:** én kjøring av skriptet med 10 runder.
- **SM-1:** 10 økter. Den første kommer fra samme kjøring, og de ni andre er egne kjøringer med én runde hver.

| Når | SM-12 median (krav < 3 s) | Under 3 s | SM-1 samlet (krav 95 %) | Økter ≥ 95 % | Dårligste økt | p95, median |
|---|---|---|---|---|---|---|
| 20.11, før #124 | 5104 ms | 0 av 10 | 91,1 % | 3 av 10 | 74,6 % | 564 ms |
| **29.11, etter #124 og #127** | 5768 ms | 0 av 10 | **98,3 %** | **10 av 10** | **96,5 %** | **324 ms** |

**Konklusjon:**
- **SM-1 holder på den publiserte siden:** 1121 av 1140 endringer er under 500 ms, og alle ti øktene er over 95 %.
- **SM-12 holder fortsatt ikke.** Medianen er 5,8 s.
  - Den første runden tok 17,8 s, trolig med kald hurtigbuffer hos Vercel eller GitHub. Den er tatt med i tallene.
  - Medianen er litt høyere enn 20.11, men innenfor variasjonen mellom dagene. Om ettermiddagen 20.11 var lokale
    bygg på 7,8–8,4 s.
- Utkastet til avvik for SM-12 over gjelder fortsatt.

```text
Kjøring med 10 runder (SM-12) og økt 1 (SM-1):
URL: https://snowfinder-seven.vercel.app/  runs: 10  CPU slowdown: 4x  2026-11-29T16:52:45.656Z
SM-12 run 1: markers drawn and zoomable after 17842 ms (LCP 17844 ms, 300 markers, zoom ok)
SM-12 run 2: markers drawn and zoomable after 7129 ms (LCP 7212 ms, 300 markers, zoom ok)
SM-12 run 3: markers drawn and zoomable after 5279 ms (LCP 5272 ms, 300 markers, zoom ok)
SM-12 run 4: markers drawn and zoomable after 5768 ms (LCP 5764 ms, 300 markers, zoom ok)
SM-12 run 5: markers drawn and zoomable after 6203 ms (LCP 6148 ms, 300 markers, zoom ok)
SM-12 run 6: markers drawn and zoomable after 5753 ms (LCP 5760 ms, 300 markers, zoom ok)
SM-12 run 7: markers drawn and zoomable after 5700 ms (LCP 5684 ms, 300 markers, zoom ok)
SM-12 run 8: markers drawn and zoomable after 5806 ms (LCP 5788 ms, 300 markers, zoom ok)
SM-12 run 9: markers drawn and zoomable after 5967 ms (LCP 5808 ms, 300 markers, zoom ok)
SM-12 run 10: markers drawn and zoomable after 5410 ms (LCP 5412 ms, 300 markers, zoom ok)
SM-12: median 5768 ms, worst 17842 ms, under 3000 ms in 0/10
SM-1 changes made: {"slider":80,"hurtigvalg":2,"sok":32}; 114 in all, 119 of them took 16 ms or more
SM-1: p50 96 ms, p95 368 ms, max 1528 ms, 2 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)

Økt 2–10 (én runde hver, nummer og klokkeslett først):
2 17:55 SM-12 run 1: markers drawn and zoomable after 9374 ms (LCP 9352 ms, 300 markers, zoom ok)
2 17:55 SM-1: p50 72 ms, p95 328 ms, max 696 ms, 3 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
3 17:56 SM-12 run 1: markers drawn and zoomable after 5635 ms (LCP 5576 ms, 300 markers, zoom ok)
3 17:56 SM-1: p50 64 ms, p95 200 ms, max 600 ms, 2 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
4 17:56 SM-12 run 1: markers drawn and zoomable after 6205 ms (LCP 6208 ms, 300 markers, zoom ok)
4 17:56 SM-1: p50 72 ms, p95 352 ms, max 552 ms, 1 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
5 17:57 SM-12 run 1: markers drawn and zoomable after 5061 ms (LCP 5000 ms, 300 markers, zoom ok)
5 17:57 SM-1: p50 72 ms, p95 320 ms, max 656 ms, 2 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
6 17:58 SM-12 run 1: markers drawn and zoomable after 5350 ms (LCP 5348 ms, 300 markers, zoom ok)
6 17:58 SM-1: p50 72 ms, p95 392 ms, max 784 ms, 4 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
7 17:59 SM-12 run 1: markers drawn and zoomable after 5350 ms (LCP 5352 ms, 300 markers, zoom ok)
7 17:59 SM-1: p50 72 ms, p95 320 ms, max 520 ms, 1 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
8 18:00 SM-12 run 1: markers drawn and zoomable after 5439 ms (LCP 5440 ms, 300 markers, zoom ok)
8 18:00 SM-1: p50 96 ms, p95 360 ms, max 1000 ms, 2 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
9 18:01 SM-12 run 1: markers drawn and zoomable after 7992 ms (LCP 7972 ms, 300 markers, zoom ok)
9 18:01 SM-1: p50 80 ms, p95 256 ms, max 784 ms, 1 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
10 18:01 SM-12 run 1: markers drawn and zoomable after 5842 ms (LCP 5796 ms, 300 markers, zoom ok)
10 18:01 SM-1: p50 64 ms, p95 264 ms, max 560 ms, 1 of 114 changes at or over 500 ms (the rest under 16 ms count as under 500)
```

## Måling 28.11: SM-12 på en ekte telefon

Målt 2026-11-28 av Aksel på den publiserte siden (https://snowfinder-seven.vercel.app/).

| Telefon | Nettleser | Nett | Tid til kartet er interaktivt | Hvordan |
|---|---|---|---|---|
| iPhone 17 Pro | Safari | 5G | rundt 3 s | Telt sekunder i hodet, flere ganger. Enkelttallene er ikke notert |

- **Rettet tall:** Aksel oppga først rundt 4 s og rettet det samme dag (29.11) til rundt 3 s, som er det han talte.
- **På grensen:** SM-12 krever *under* 3 s. Rundt 3 s er på grensen, og det holder ikke med sikkerhet.
- **Usikkert tall:** tellingen gir et anslag på omtrent ±1 s, ikke en presis måling.
- **Ikke typisk telefon:** iPhone 17 Pro på 5G er langt raskere enn en telefon i mellomsegmentet over 4G, som kravet
  gjelder. Mobilprofilen, som etterligner den, gir 5,8 s (29.11).
- Avviket for SM-12 over står derfor uendret.

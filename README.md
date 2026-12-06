<div align="center">

<img src="src/assets/snowfinder-logo.svg" alt="" width="72" />

# SnowFinder

**Finn de beste snøforholdene i Norge, nå og det neste døgnet.**

SnowFinder rangerer rundt 300 skisteder, fjelltopper og byer etter prognostisert snø med én poengsum
fra 0 til 100, **SnowScore**, regnet ut fra Meteorologisk institutt og NVE og oppdatert hver time.

[![CI](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/ci.yml/badge.svg)](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/ci.yml)
[![E2E](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/e2e.yml/badge.svg)](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/e2e.yml)

**[Åpne SnowFinder](https://snowfinder-seven.vercel.app)** ·
[Sluttrapport](project-phase-folders/4-Avslutningsfasen/SnowFinder-Sluttrapport.md) ·
[Krav (PRD)](project-phase-folders/2-Planleggingsfasen/SnowFinder-PRD.md) ·
[Arkitektur](project-phase-folders/2-Planleggingsfasen/SnowFinder-Arkitektur.md) ·
[KI-logg](ai-log/logg.md)

<img src="project-phase-folders/assets/snowfinder-utforsk.png" alt="Forsiden i SnowFinder: filter til venstre, de tre beste stedene akkurat nå, og Norgeskartet med ett punkt per sted, fargelagt etter SnowScore" width="860" />

</div>

Gruppeprosjekt **G18** i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026.

## For sensor

| Hva du leter etter | Hvor |
|---|---|
| Kjøre appen uten nett og nøkler | `npm ci && npm run dev:demo` (se [Kom i gang](#kom-i-gang)) |
| Den publiserte nettsiden | <https://snowfinder-seven.vercel.app> |
| Sluttrapporten, med resultat mot suksessmålene | [`4-Avslutningsfasen/SnowFinder-Sluttrapport.md`](project-phase-folders/4-Avslutningsfasen/SnowFinder-Sluttrapport.md) |
| Produktbrief, PRD, arkitektur og UX | [`1-Oppstartsfasen/`](project-phase-folders/1-Oppstartsfasen/) og [`2-Planleggingsfasen/`](project-phase-folders/2-Planleggingsfasen/) |
| Fremdrift, tidslinje og møtereferater | [`3-Gjennomføringsfasen/`](project-phase-folders/3-Gjennomføringsfasen/) |
| Brukertesten (SUS 88,75, n = 6) | [`brukertest/resultater.md`](project-phase-folders/3-Gjennomføringsfasen/brukertest/resultater.md) |
| Ytelsesmålinger (SM-1, SM-12) | [`4-Avslutningsfasen/målinger/`](project-phase-folders/4-Avslutningsfasen/målinger/) |
| KI-bruk: logg og prompter ordrett | [`ai-log/logg.md`](ai-log/logg.md) og [`ai-log/prompter/`](ai-log/prompter/) |
| Kodegjennomganger og utsatte funn | story-specene i [`implementation-artifacts/`](project-workspace/implementation-artifacts/) og [`deferred-work.md`](project-workspace/implementation-artifacts/deferred-work.md) |
| Reglene KI-agentene fulgte | [`AGENTS.md`](AGENTS.md) |

## Resultater

Målt mot suksessmålene i [PRD §9](project-phase-folders/2-Planleggingsfasen/SnowFinder-PRD.md). Metode og
rådata står i [sluttrapporten](project-phase-folders/4-Avslutningsfasen/SnowFinder-Sluttrapport.md) og i
[målingene](project-phase-folders/4-Avslutningsfasen/målinger/README.md).

| Mål | Krav | Resultat | Status |
|---|---|---|---|
| Brukbarhet, SUS (SM-16) | Snitt minst 68 | **88,75** (85,0–92,5, seks deltakere) | ✅ Nådd |
| Filteret svarer raskt (SM-1) | 95 % av endringene under 500 ms på mobil | **98,3 %** av 1140 endringer på den publiserte siden (29.11) | ✅ Nådd |
| Kartet lastes på mobil (SM-12) | Interaktivt innen 3 s over 4G | **5,8 s** på mobilprofilen (4G, CPU 4×), rundt 3 s på en iPhone 17 Pro over 5G | ⚠️ Avvik, godkjent av gruppa |
| Kjerneflyt, tilgjengelighet og korrekthet (SM-6, SM-7, SM-9) | Testet automatisk | E2E med axe, egenskapstester og fasittabeller er grønne i CI | ✅ Nådd |
| Brukertestoppgavene (SM-2, SM-3, SM-4) | Minst 4 av 5 deltakere | Ikke registrert under testen. Oppgavene er verifisert teknisk, men det teller ikke som brukerresultat | ❌ Ikke dokumentert |

## Hva SnowFinder gjør

- **Kart og liste.** Norgeskart med ett punkt per sted, fargelagt etter SnowScore, og den samme
  rangeringen som en liste som virker med tastatur og skjermleser.
- **Søk.** Finn et sted på navn, også uten æ, ø og å («tromso» finner Tromsø).
- **Filter.** Nysnø, vind, temperatur, skydekke i dagslys, avstand og stedstype, med hurtigvalgene
  «Pudderdag» og «Sol etter snøfall». Ved null treff foreslår appen hvilket krav som bør lempes.
- **Delbare søk.** Filteret, visningen og sorteringen ligger i adressen, så en lenke viser det samme
  hos mottakeren.
- **Stedsside.** SnowScore med delpoengene, værdataene bak, når prognosen ble oppdatert, og
  **beste skivindu** de neste 48 timene.
- **Forklarbar poengsum.** Siden [«Slik beregner vi SnowScore»](https://snowfinder-seven.vercel.app/slik-beregner-vi-snowscore)
  viser formelen steg for steg, et regneeksempel og en kalkulator.
- **Ærlig om dataalder.** Data eldre enn 3 timer merkes «Utdatert», og eldre enn 12 timer vises ikke.

<table>
<tr>
<td><img width="640" src="project-phase-folders/assets/snowfinder-stedsside.png" alt="Stedssiden for Jiehkkevárri med SnowScore 90, delpoengene A, B og C, beste skivindu og grunnlaget" /></td>
<td><img width="185" src="project-phase-folders/assets/snowfinder-mobil.png" alt="Forsiden på mobil: søk, fargeforklaring og kart, med Filter-arket nederst" /></td>
</tr>
<tr>
<td align="center"><em>Stedssiden</em></td>
<td align="center"><em>Mobil</em></td>
</tr>
</table>

## Kom i gang

Krever **Node 24**, eller **Node 26 eller nyere** (Node 25 støttes ikke av Vitest).

```sh
git clone https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james.git
cd G18-bikila-dymbe-gela-james
npm ci              # installer avhengighetene fra package-lock.json
npm run dev:demo    # start appen med det faste demodatasettet: uten nett og nøkler, likt hver gang
```

Åpne adressen som vises (vanligvis <http://localhost:5173>).

| Kommando | Hva den gjør |
|---|---|
| `npm run dev` | Appen med ekte værdata (krever nett, ingen nøkler) |
| `npm run dev:demo` | Appen med demodata (uten nett og nøkler) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Typesjekk med TypeScript |
| `npm test` | Enhetstestene (Vitest) |
| `npm run test:e2e` | Røyktestene i nettleser (Playwright, Chromium) |
| `npm run test:e2e:nettlesere` | Slidertestene i Firefox og WebKit |
| `npm run build:demo` | Produksjonsbygg med demodata |
| `npm run build` | Produksjonsbygg med ekte data (henter datafila først) |
| `npm run preview` | Vis produksjonsbygget lokalt |
| `npm run data` | Hent MET- og NVE-data selv for alle stedene (krever nett) |

## Slik henger det sammen

Det finnes ingen database og ingen tjener. Et dataprogram henter prognosene hver time og publiserer én
JSON-fil. Nettsiden er statisk og leser fila.

```mermaid
flowchart LR
  MET["MET Locationforecast<br/>værprognose"] --> P
  NVE["NVE seNorge<br/>nysnø siste døgn"] --> P
  K["data/catalog.json<br/>300 steder"] --> P
  P["Dataprogram<br/>scripts/pipeline<br/>(GitHub Actions, hver time)"] -->|"minst 95 % gyldige"| D["grenen data<br/>latest.json"]
  M["main"] -->|bygg| V["Vercel<br/>statisk nettside"]
  D -->|"/data/latest.json"| V
  V --> B["Nettleseren<br/>kart, liste, filter"]
```

- **SnowScore** regnes ut med én formel i [`shared/snowscore.ts`](shared/snowscore.ts), som både
  dataprogrammet og appen bruker.
- **Datakontraktene** er zod-skjemaer i [`shared/contracts/`](shared/contracts/), og feltene er
  beskrevet i [`data-dictionary.md`](shared/contracts/data-dictionary.md).
- Får under 95 % av stedene en poengsum, publiseres ingenting, og forrige gyldige fil står.
- Beslutningene og begrunnelsene står i [arkitekturdokumentet](project-phase-folders/2-Planleggingsfasen/SnowFinder-Arkitektur.md).

## Mappestruktur

```text
.
├── src/                     Nettappen (React): sider, komponenter, hooks og stiler
├── shared/                  Felles for app og dataprogram: SnowScore, filter, søk, kontrakter
├── scripts/
│   ├── pipeline/            Dataprogrammet (npm run data): henter MET og NVE og publiserer latest.json
│   └── build-catalog/       Bygger stedskatalogen fra OpenStreetMap og Kartverket
├── data/catalog.json        De rundt 300 stedene
├── public/data/demo.json    Demodataene (24 steder fra innspilte MET- og NVE-svar)
├── tests/
│   ├── e2e/                 Playwright-tester med axe-sjekk av tilgjengelighet
│   ├── contract/            Kontraktstester mot lagrede MET- og NVE-svar
│   └── golden/              Fasittabeller for SnowScore, filter, søk og skivindu
├── .github/workflows/       CI, E2E og timesjobben for data
├── drift/                   Instruksen for overvåkingsagenten
├── project-phase-folders/   Gruppens dokumentasjon, fase for fase (start her)
│   ├── 1-Oppstartsfasen/      Produktbrief og faglærers tilbakemelding
│   ├── 2-Planleggingsfasen/   PRD, arkitektur, UX, epics og stories, sprintplan, milepæler
│   ├── 3-Gjennomføringsfasen/ Fremdriftsplan, møtereferater, aktivitetsdiagram og brukertest
│   ├── 4-Avslutningsfasen/    Sluttrapport og ytelsesmålinger
│   └── assets/                Skjermbilder
├── project-workspace/       BMad: story-specs, gjennomganger, endringsforslag, status
├── ai-log/                  KI-logg og promptene ordrett, én fil per økt
├── .logs/                   Sesjonslogger og åpne punkter per gruppemedlem
└── AGENTS.md                Reglene KI-agentene følger i repoet
```

`_bmad/`, `.claude/`, `.agents/` og `.github/agents/` er BMad-verktøyet, installert for hvert av
KI-verktøyene vi brukte. De utgjør det meste av filene i repoet, men er verken appens kode eller
gruppens dokumentasjon, og de redigeres ikke for hånd. Mer om hva som ligger hvor:
[`project-phase-folders/README.md`](project-phase-folders/README.md).

## Teknologi

| Del | Valg |
|---|---|
| App | React 19, TypeScript 6, Vite 8 |
| Kart | Leaflet 1.9 med Kartverkets topografiske kart |
| Data | MET Locationforecast og NVE seNorge, uten nøkler |
| Validering | zod 4 på alle kildesvar og på datafila |
| Tester | Vitest 5 og fast-check (egenskapstester), Playwright 1.63 og axe-core |
| Drift | GitHub Actions (CI, E2E og timesjobb) og Vercel |

## Kvalitetssikring

- **Rundt 800 enhetstester** (Vitest), blant annet egenskapstester av SnowScore med minst 1000
  tilfeldige inndata, og fasittabeller for formelen, filteret, søket og skivinduet.
- **Kontraktstester** mot lagrede svar fra MET og NVE, og dataprogrammet kjørt på dem.
- **Over 160 E2E-tester** i Playwright, med axe-sjekk av WCAG 2.1 AA, på 320, 375 og 1280 px.
  Slidertestene kjører også i Firefox og WebKit (Safari-motoren).
- **CI på hver pull request:** lint, typesjekk, enhetstester, bygg og E2E. En pre-push-hook kjører de
  samme sjekkene lokalt og avviser push direkte til `main`.
- **Kodegjennomgang i to lag:** først KI-gjennomgang i hver story, så godkjenning fra et annet
  gruppemedlem i pull requesten.
- **Brukertest** med seks deltakere: SUS 88,75 (målet var minst 68). Oppgavene ble ikke registrert,
  så SM-2, SM-3 og SM-4 er ikke dokumentert. Se [resultatene](project-phase-folders/3-Gjennomføringsfasen/brukertest/resultater.md).

## Arbeidsmåte og KI-bruk

- **BMad Method** med KI-agenter for analyse, krav, arkitektur, UX, utvikling og testing. Hvilken agent
  som ble brukt i hvert steg, står i [fremdriftsplanen](project-phase-folders/3-Gjennomføringsfasen/fremdriftsplan.md).
- **GitHub Flow:** én grein og én pull request per oppgave. Over 120 pull requests er merget.
- **Hver vesentlige KI-økt er logget** i [`ai-log/logg.md`](ai-log/logg.md), med hva som ble endret
  eller avvist og hvem som godkjente det, og med promptene ordrett i [`ai-log/prompter/`](ai-log/prompter/).
- **Endringer i kravene** går via endringsforslag (`sprint-change-proposal-*.md` i
  [`planning-artifacts/`](project-workspace/planning-artifacts/)). Krav som er tatt ut, står igjen
  merket «Ikke i v1», så det går an å se hvordan planen utviklet seg.

## Gruppe

| Medlem | GitHub |
|---|---|
| Sena G Bikila | [@SenaBikila](https://github.com/SenaBikila) |
| Aksel Dymbe | [@aksel007](https://github.com/aksel007) |
| Kelly B Gela | [@Kellygela1](https://github.com/Kellygela1) |
| Joseph James | [@joseph210066](https://github.com/joseph210066) |

## Brukerveiledning og drift

Detaljene under er for den som vil bruke, teste eller drifte SnowFinder. Klikk på en overskrift for å
åpne den.

<details>
<summary><strong>Kartet</strong></summary>


Forsiden er et Norgeskart med én sirkel per sted, fargelagt etter SnowScore: grå «Lite» (0–19),
lyseblå «Middels» (20–44), blå «Godt» (45–69) og mørkeblå «Svært godt» (70–100). Et sted med
ufullstendige data er en hul sirkel med stiplet kant. Hold musa over en sirkel for å se navn og
poengsum, og klikk for å åpne stedet. Bakgrunnskartet er Kartverkets topografiske kart, som ikke
krever nøkkel, men som trenger nett for å vise kartbildene.

Velg «Liste» under navigasjonen (eller åpne `/?visning=liste`) for å se de samme stedene som en
liste som virker med tastatur og skjermleser, sortert etter score, avstand eller navn.

Over kartet og listen står feltet «Søk etter sted». Skriv starten av et navn eller et ord i navnet, for
eksempel «gaus» eller «skisenter», og velg et av høyst 8 forslag med mus, berøring eller piltastene og Enter
for å åpne stedssiden. Søket skiller ikke store og små bokstaver, og «tromso» finner Tromsø. Et sted som
filteret skjuler, står likevel i forslagene, merket «Oppfyller ikke filteret». Søket endrer aldri filteret
eller adressen. Escape lukker forslagene, og et trykk til tømmer feltet.

Filteret (til venstre på store skjermer, bak knappen «Filter» nederst på mobil) har seks krav:
minst så mye nysnø, høyst så mye vind, høyst så høy temperatur, høyst så mye skydekke i dagslys
(0–100 % i steg på 10, «Alle» ved 100), høyst så langt unna din egen posisjon (0–200 km i steg på 10,
«Alle» ved 200) og stedstype. Stedstype er tre avkrysningsbokser, «Skisted», «Fjelltopp» og «By»: ingen
avkrysset betyr «Alle», og kryss av for å se bare de typene. Fjerner du siste kryss, er stedstypekravet av
igjen.
Skydekket i dagslys er snittet av timene de neste 24 timene der solen står over horisonten
på stedet, og stedssiden viser det i raden «Skydekke i dagslys». I mørketiden finnes ingen slike timer, så
nordlige steder har ingen verdi og skjules når skydekkekravet er på. Kart og liste viser bare stedene som
oppfyller alle kravene. Et sted som mangler verdien for et aktivt krav, vises ikke. «Nullstill» setter alle
kravene tilbake til «Alle». Filteret viser hele tiden antall treff, og ved null treff foreslår appen det ene
kravet som bør lempes (for eksempel «Prøv nysnø minst 12 cm» eller «Prøv uten stedstypekravet»), som du kan
bruke med knappen «Bruk forslaget».
Forslagene bruker sliderens hele steg, så et sted med 12,6 cm nysnø gir forslaget «minst 12 cm».

Rett under nysnø-slideren velger du datagrunnlag for nysnøkravet: «Prognose (MET, neste 24 t)», som er
standard, eller «Siste 24 t (NVE, modellert)». Det siste bruker NVEs døgnverdi for nysnø fra seNorge, for det
sist fullførte døgnet (kl. 06–06 UTC), ikke et glidende 24-timersvindu. Det er
**modellerte estimater, ikke målt snø**. SnowFinder bruker en forenklet omregning der 1 mm vannekvivalent
tilsvarer omtrent 1 cm snø, og faktisk snødybde kan variere. Steder uten NVE-verdi skjules bare når
nysnøkravet er på. Står det på «Alle», har valget ingen effekt, og alle steder vises. Chipen, forslaget ved
null treff og hver rad i listen viser nysnø fra kilden som gjelder, for eksempel «Nysnø siste 24 t 15 cm».
Mangler NVE-data for alle steder i siste kjøring, står det under valget, og på mobil også i banneret ved
null treff. «Nullstill» og hurtigvalgene setter
kilden tilbake til prognosen.

Avstandskravet spør om posisjonen din først når du selv flytter avstandsslideren bort fra «Alle», aldri
automatisk ved lasting eller fra en delt lenke. Posisjonen brukes bare i nettleseren til å regne avstand til
hvert sted; den sendes aldri noe sted og lagres aldri, verken i adressen eller på tjener. Avslår du
forespørselen, eller er posisjonen ukjent av en annen grunn, har kravet ingen effekt — det skjuler ingen
steder, i motsetning til et sted som mangler en verdi — og en tekst under slideren forklarer hvorfor.
Avstandsgrensen selv (ikke posisjonen) er derimot et vanlig filterparameter som ligger i adressen, så en delt
lenke bærer grensen videre uten å be mottakeren om posisjonen før de selv rører slideren. Avstand vises ikke
på kartet eller i listen; den brukes bare til å avgrense treffene.

Når avstandskravet er aktivt, vises knappen «Hele Norge» ved siden av slideren. Den setter bare avstanden
tilbake til «Alle», slik at du kan oppdage de beste snøforholdene i hele landet igjen, uten å trykke
«Nullstill» og dermed også miste nysnø-, vind-, temperatur- og skydekkekravet.

Øverst i det åpne panelet står to hurtigvalg-chips som fyller hele filteret i ett trykk, uten dialog:
«Pudderdag» setter nysnø minst 10 cm, vind høyst 8 m/s og temperatur høyst −2 °C (skydekke settes til
«Alle»), og «Sol etter snøfall» setter nysnø minst 5 cm og skydekke i dagslys høyst 30 % (vind og
temperatur settes til «Alle»). Et krav en chip ikke nevner, også avstand og stedstype, settes alltid til «Alle», uansett hva det
stod på før, så samme chip gir samme resultat hver gang. Chipen vises som valgt når filteret er nøyaktig lik kombinasjonen, og blir det ikke lenger når
du justerer en slider etterpå.

Filteret, visningen og sorteringen ligger i nettadressen, for eksempel
`/?visning=liste&nysno=5&nysnokilde=nve&vind=10&temp=-2&sky=60&avstand=100&type=skisted,by&sortering=navn`.
`nysnokilde=nve` står rett etter `nysno` og tas bare med når «Siste 24 t» er valgt. Valgte
stedstyper står alltid i rekkefølgen skisted, fjelltopp, by, uansett rekkefølgen du krysset av i.
Kopier adressen for å dele søket: lenken åpner samme filter, samme visning og samme treff, men ber ikke om posisjonen din — den spørres
bare ved at mottakeren selv rører avstandsslideren eller velger sortering etter avstand. Krav som står på
«Alle», og ugyldige verdier tas ikke med. Sortering etter avstand lagres ikke, bare avstandskravets egen
grense gjør. Tilbake fra en stedsside viser søket slik du forlot det, og en endring i filteret lager ikke et
nytt steg i historikken.
Stedssidens adresse bærer også søket (for eksempel `/sted/gaustatoppen?visning=liste&nysno=2&temp=0`),
så en delt stedslenke går «Tilbake» til samme søk.

Stedssiden (`/sted/<id>`) viser SnowScore med delpoengene A, B og C, værdataene bak dem og når MET
sist oppdaterte prognosen. Kortet «Beste skivindu» viser fire sammenhengende dagslystimer de neste
48 timene, etter et eventuelt snøfall (Story 4.2). Lavest snittvind avrundet til hele m/s avgjør; skydekket
teller bare ved lik vind, og deretter vinner det tidligste vinduet. Finnes ikke fire sammenhengende timer,
vises det lengste kortere vinduet («Bare N sammenhengende dagslystimer»), og finnes ingen, sier kortet at
det ikke fant noe skivindu de neste 48 timene. Dataprogrammet
regner det ut med `shared/skivindu.ts`, og reglene står i fasittabellen `tests/golden/skivindu.json`.
I mørketid velges vinduet blant alle timer, og kortet sier «Mørketid – vindu vist uten dagslys».
Data eldre enn 3 timer merkes «Utdatert», og steder med data eldre enn
12 timer vises ikke i kartet, listen eller på stedssiden (i demo regnes alderen mot demodatasettets egen «nå»).
Er hele datafila publisert for mer enn 90 minutter siden, står «Viser siste kjente data fra kl. HH:MM» øverst på Utforsk og stedssiden.
Demodataene viser aldri banneret, men en `public/data/latest.json` fra `npm run data` som er mer enn
90 minutter gammel, gjør det.
Er alle stedene for gamle, for eksempel fordi timesjobben har stoppet, viser forsiden «Ingen ferske
data». Kjør da `npm run data` for å hente direkte fra MET og NVE, eller `npm run dev:demo` for
demodataene (se «Demomodus» under).

</details>

<details>
<summary><strong>Slik beregner vi SnowScore</strong></summary>


Forklaringssiden (`/slik-beregner-vi-snowscore`) nås fra toppnavigasjonen og fra en lenke ved hver
SnowScore. Den viser hva tallet måler og ikke måler, formelen steg for steg med én graf per delpoeng,
et regneeksempel fra rådata til poengsum, datakilder og lisenser, kvaliteten på siste datakjøring og
endringsloggen for formelen. Kalkulatoren «Prøv selv» er en læringshjelp: tallene i kartet regnes
alltid automatisk fra prognosen.

</details>

<details>
<summary><strong>Røyktest i nettleser (E2E)</strong></summary>


Playwright-testene i `tests/e2e/` bygger appen to ganger: i demomodus for de fleste testene, og i normal
modus for `tests/e2e/normalmodus.spec.ts`, som viser at normal modus aldri leser `demo.json`. Portene 4173 og
4174 må være ledige. Testene sjekker kart → stedsside
→ tilbake, listevisningen med tastatur, filteret (ved 1280 og 375 px), søket etter sted, stedssiden, forklaringssiden (også ved 320 og 375 px), den tomme
tilstanden og en axe-sjekk av tilgjengeligheten i Chromium på demodataene.
De henter ingenting fra nett. Nettleseren lastes ned én gang:

```sh
npx playwright install chromium   # last ned Chromium for Playwright (én gang)
npm run test:e2e                  # kjør røyktesten
```

`tests/e2e/slidere.spec.ts` sjekker at de speilede filtersliderne starter på «Alle» til venstre, og at pil
høyre gjør kravet strengere. Nettlesermotorene behandler speilede slidere ulikt, så den fila kjøres også i
Firefox og WebKit (Safari-motoren). Bare den fila kjøres der, ikke hele E2E-pakken:

```sh
npx playwright install firefox webkit   # last ned Firefox og WebKit (én gang)
npm run test:e2e:nettlesere             # slidertestene i Firefox og WebKit
```

På pull requests og ved push til `main` kjøres begge av `.github/workflows/e2e.yml` på Ubuntu, i to jobber ved
siden av hverandre: `e2e` (Chromium) og `nettlesere` (Firefox og WebKit). Fontene der
er bredere enn på Windows, så sjekk at E2E er grønn på GitHub, ikke bare lokalt. `npm test` kjører bare
enhetstestene og trenger verken nettleser eller nett.

</details>

<details>
<summary><strong>Demomodus</strong></summary>


Demomodus må velges, og trenger verken nøkler eller nett. Den viser `public/data/demo.json` med banneret
«Demodata – ikke ekte prognoser». Vanlig modus viser aldri demodata.

```sh
npm run dev:demo                        # utviklingsserveren med demodata
npm run build:demo && npm run preview   # produksjonsbygg med demodata, slik CI, brukertesten og de fleste E2E-testene kjører
```

Bygget som publiseres av timesjobben, inneholder aldri `demo.json`.

Demodataene er 24 steder med ekte, innspilte MET- og NVE-svar fra `tests/contract/fixtures/`. Ett
sted har ufullstendige data, og ett har kildedata som er eldre enn 3 timer og merkes «Utdatert».
«Nå» i demoen er tidspunktet for de nyeste dataene, så det ser likt ut
uansett når du åpner appen.

```sh
npm run data:demo        # lag public/data/demo.json på nytt fra fixturene (uten nett, gir byte-lik fil)
npm run fixtures:record  # ta opp nye MET- og NVE-svar (krever nett, se tests/contract/fixtures/README.md)
```

</details>

<details>
<summary><strong>Live-data</strong></summary>


```sh
npm run data:hent   # hent siste publiserte datafil fra grenen data (kjører automatisk før dev og build)
npm run data        # hent MET- og NVE-data selv for alle stedene i data/catalog.json (krever nett, ingen nøkler)
```

`npm run dev` og `npm run build && npm run preview` bruker samme datagrunnlag: `public/data/latest.json`,
som `npm run data:hent` oppdaterer først. Den erstatter fila bare hvis den publiserte er nyere, så en fersk
kjøring av `npm run data` blir stående. Uten nett står den lokale fila urørt. Finnes det ingen fil, sier
appen fra og viser kommandoen for demomodus. Fila committes ikke.

Dataprogrammet henter værprognosen fra MET og nysnø siste døgn fra NVE for hvert sted, sjekker svarene
og regner ut SnowScore. Det sender høyst 10 kall i sekundet til hver kilde, slik MET-vilkårene krever,
så for rundt 300 steder tar hentingen minst et halvt minutt. Et kall som feiler med nettverksfeil, HTTP 429 eller 5xx, prøves inntil tre ganger, med 1 s og så 2 s pause. Når minst 95 % av stedene har fått en poengsum, skrives `public/data/latest.json`,
og `npm run dev` viser da live-data uten demobanner. Fila blir liggende til det finnes en nyere,
så dataene kan være gamle.
Under 95 % står forrige fil urørt, og kommandoen avslutter med feilkode 1. Kvalitetsrapporten (hvor
mange steder som har gyldige data, og hvilke svar som ble avvist og hvorfor) ligger i datafila, eller
skrives ut når kjøringen ikke ble publisert.

</details>

<details>
<summary><strong>Timesjobben og publisering</strong></summary>


`.github/workflows/data.yml` kjører `npm run data` omtrent én gang i timen, ved push til `main` og når den
startes for hånd. GitHub hopper over mange planlagte kjøringer, så timeplanen prøver hvert 10. minutt, og den
første jobben, `gate`, stopper en planlagt kjøring når siste commit på grenen `data` er under 50 minutter
gammel. Loggen til `gate` viser alderen. Actions-fanen får derfor rundt 144 kjøringer i døgnet, og de fleste
har `data`, `branch` og `verify` som skipped. Likevel startet GitHub bare 7 av rundt 290 forsøk på 49 timer, så
hver kjøring på `main` som har hentet, starter `.github/workflows/data-timer.yml` til slutt. Timeren venter til
dataene er rundt 55 minutter gamle (minst 30 minutter etter en avvist kjøring) og starter så `data.yml`. Den står
som «Data timer» i Actions-fanen og venter på en maskin hos GitHub. Bare én timer venter om gangen, og timeplanen
starter kjeden igjen hvis den stopper. Vil dere stoppe kjeden, slå av «Data timer» under Actions. Da får jobben
`timer` en advarsel, men kjøringen blir fortsatt grønn når dataene er publisert. Jobben trenger ingen nøkler. Hver kjøring som henter, legger
`latest.json` i rota på grenen `data`. Grenen har alltid ett commit, så den får ingen historikk som
vokser. Herfra henter `npm run data:hent` fila.

Etter publisering leser jobben fila tilbake fra grenen og nettsiden og sammenligner kjørings-ID-en. Stemmer den
ikke, blir kjøringen rød, så grønn betyr at dataene faktisk er ute.

**Nettsiden** publiseres av Vercel fra `main`, og PR-er får en egen forhåndsvisning. `vercel.json` bygger appen
uten datafiler og sender `/data/latest.json` videre til fila på grenen `data`, så hver timeskjøring når
nettsiden uten nytt bygg. GitHub kan holde fila i opptil fem minutter. Direkte lenker til `/sted/<id>` går til
`index.html`. Vercel trenger ingen nøkler, og prosjektet ligger på kontoen til Aksel. Under **Settings → Git →
Ignored Build Step** står `[ "$VERCEL_GIT_COMMIT_REF" = "data" ]`, så grenen `data` ikke bygges hver time. GitHub
Pages er slått av i emnet.

GitHub slår av planlagte kjøringer etter 60 dager uten aktivitet i repoet. Da viser nettsiden og `npm run dev`
etter hvert «Ingen ferske data», mens `npm run dev:demo` fortsatt virker. Slå på jobben igjen under Actions, og
start den for hånd.

Får under 95 % av stedene en poengsum, krasjer dataprogrammet, eller mangler `latest.json` etter kjøringen,
publiseres ingenting: forrige fil står, også på nettsiden, kjøringen blir rød, og loggen med kvalitetsrapporten
ligger som artifact (`data-run-log`) på kjøringen. En PR som endrer `data.yml`, henter og sjekker uten å
publisere.

Feiler tilbakelesingen, kan den nye fila likevel være ute. Loggen viser hvilken `runId` som var forventet og
funnet, og timeren starter neste kjøring når dataene er rundt 55 minutter gamle.

Feltene i datafila og kildesvarene er beskrevet i
[`shared/contracts/data-dictionary.md`](shared/contracts/data-dictionary.md).

</details>

<details>
<summary><strong>Drift og overvåking</strong></summary>


Stopper kjeden, blir ingen kjøring rød. Derfor sjekker en planlagt Claude-økt på kontoen til Aksel datafila og publiseringen
gjennom GitHub kl. 06, 12, 18 og 24. Har publiseringen feilet, mangler stedene eller er dataene over 2 timer gamle, lager den ett issue med etiketten
`overvåking`, med diagnose og neste steg, og lukker det når alt er i orden igjen. Claude-appen har bare lesetilgang
i organisasjonen, så i praksis sender agenten et push-varsel til Aksel, som lager issuet. Får dere et slikt issue, følg
neste steg i det. Agenten leser og melder fra, men endrer aldri kode. Instruksen står i
[`drift/overvaakingsagent.md`](drift/overvaakingsagent.md).

</details>

<details>
<summary><strong>Stedskatalogen</strong></summary>


`data/catalog.json` er lista over de ca. 300 stedene appen viser (skisteder, fjelltopper og byer). Den er committet og endres bare når vi bygger den på nytt for hånd:

```sh
npm run catalog     # bygg data/catalog.json på nytt (krever nett)
```

Skriptet i `scripts/build-catalog/` henter skisteder fra OpenStreetMap og slår opp fjelltoppene og byene i `scripts/build-catalog/seeds.json` hos Kartverket, sammen med høyden. Resultatet sjekkes mot skjemaet `Catalog` i `shared/contracts/catalog.ts` før fila skrives. Feiler en kilde, eller finnes et navn i `seeds.json` ikke, avsluttes skriptet med feil og den gamle fila står urørt. Overpass (OpenStreetMap) er ofte opptatt; da prøver skriptet igjen og bytter speil, og ellers kan du kjøre det på nytt senere. Se over endringene i `data/catalog.json` før du committer dem.

</details>

<details>
<summary><strong>Sjekk før push</strong></summary>


`npm ci` (eller `npm install`) slår på en git-hook, `.githooks/pre-push`, som kjøres hver gang du pusher:

- Push direkte til `main` avvises. Lag en grein og en pull request.
- Har du endringer som ikke er committet, stoppes pushen, slik at sjekkene tester det du faktisk pusher.
- `lint`, `typecheck`, `test` og `build:demo` kjøres, og pushen stoppes hvis én av dem feiler.

Klonet du repoet før hooken kom, slår du den på med `npm run prepare`. Sjekk at den er aktiv med `git config core.hooksPath`; svaret skal være `.githooks`.

GitHub Actions kjører de samme sjekkene (`ci.yml`) på hver PR. Hooken gir deg svaret før du pusher. Den er ikke helt det samme:
- den kjører på din maskin og Node-versjon;
- den tester ikke den flettede tilstanden i pull requesten.

Bare i et nødstilfelle med feilende sjekker kan den hoppes over med `git push --no-verify`. Skriv i så fall i pull requesten hvorfor. Bruk det aldri for å pushe til `main`.

</details>

## Lisens og datakilder

SnowFinder bruker fire åpne datakilder. De står også på [forklaringssiden](https://snowfinder-seven.vercel.app/slik-beregner-vi-snowscore):

| Kilde | Brukes til | Lisens |
|---|---|---|
| [MET Norway](https://api.met.no/), Locationforecast | Værprognosen bak SnowScore | [CC BY 4.0](https://api.met.no/doc/License) |
| [NVE seNorge](https://www.senorge.no/) | Nysnø siste døgn | [NLOD](https://data.norge.no/nlod/no/2.0) |
| [Kartverket](https://www.kartverket.no/) | Bakgrunnskartet, og fjelltopper og tettsteder i katalogen | CC BY 4.0 |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Skianlegg i stedskatalogen, © OpenStreetMap contributors | [ODbL](https://opendatacommons.org/licenses/odbl/) |

# SnowFinder

**Finn stedene i Norge med best prognostiserte snøforhold, rangert med SnowScore fra 0 til 100.**

[![CI](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/ci.yml)
[![E2E](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/e2e.yml/badge.svg?branch=main)](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/workflows/e2e.yml)

SnowFinder er en nettapp som rangerer rundt 300 steder i Norge (skisteder, fjelltopper og byer) etter
prognostiserte snøforhold det neste døgnet. Hvert sted får en SnowScore fra 0 til 100, regnet ut fra
værprognosen time for time fra Meteorologisk institutt (MET). Et dataprogram henter og kontrollerer prognosene
omtrent én gang i timen og publiserer dem som én datafil, som nettsiden leser.

Den som vil finne snø, må i dag sjekke flere tjenester og selv vurdere om nedbøren kommer som snø, om det
blåser for mye og når det klarner opp. SnowFinder samler dette i et kart og en liste. Der kan brukeren
filtrere på egne krav, som nysnø, vind, temperatur, skydekke i dagslys, avstand og stedstype, og se hvilke
steder som oppfyller alle kravene samtidig. Stedssiden viser hva poengsummen bygger på, og foreslår et skivindu.
SnowFinder viser prognoser og modellerte verdier. Den sier ingenting om løypestatus, åpne heiser eller
skredfare.

Prosjektet er gruppeprosjektet til G18 i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026.
Det er utviklet med KI-agenter etter BMad-metoden, og promptene er logget i [`ai-log/`](ai-log/).

**▶ Prøv løsningen: <https://snowfinder-seven.vercel.app>**

**Snarveier:** [Produktbrief](project-phase-folders/1-Oppstartsfasen/SnowFinder-Produktbrief.md) ·
[Krav (PRD)](project-phase-folders/2-Planleggingsfasen/SnowFinder-PRD.md) · [Arkitektur](project-phase-folders/2-Planleggingsfasen/SnowFinder-Arkitektur.md) ·
[Brukertest](project-phase-folders/3-Gjennomføringsfasen/brukertest/resultater.md) · [Målinger](project-phase-folders/4-Avslutningsfasen/målinger/README.md) ·
[Sluttrapport](project-phase-folders/4-Avslutningsfasen/SnowFinder-Sluttrapport.md) · [All dokumentasjon](project-phase-folders/README.md)

## Leserveiledning

**For faglærer og sensor**

| Spørsmål | Dokument |
|---|---|
| Hvilket problem løses, og for hvem? | [Produktbrief](project-phase-folders/1-Oppstartsfasen/SnowFinder-Produktbrief.md) og [faglærers tilbakemelding](project-phase-folders/1-Oppstartsfasen/tilbakemelding-product-brief.md) |
| Hva er kravene og suksessmålene? | [PRD](project-phase-folders/2-Planleggingsfasen/SnowFinder-PRD.md), særlig [§4 Funksjoner](project-phase-folders/2-Planleggingsfasen/SnowFinder-PRD.md#4-funksjoner) og [§9 Suksessmål](project-phase-folders/2-Planleggingsfasen/SnowFinder-PRD.md#9-suksessmål) |
| Hvilke tekniske valg er tatt? | [Arkitektur](project-phase-folders/2-Planleggingsfasen/SnowFinder-Arkitektur.md) (AD-1–AD-12) |
| Hvordan ble arbeidet planlagt og styrt? | [Epics og stories](project-phase-folders/2-Planleggingsfasen/SnowFinder-Epics-og-Stories.md), [sprintplan](project-phase-folders/2-Planleggingsfasen/sprintplan.md), [milepæler](project-phase-folders/2-Planleggingsfasen/milepæler.md) og [fremdriftsplan](project-phase-folders/3-Gjennomføringsfasen/fremdriftsplan.md) |
| Hvordan er løsningen testet? | [Testing](#testing), [brukertesten](project-phase-folders/3-Gjennomføringsfasen/brukertest/resultater.md) og [målingene av ytelse](project-phase-folders/4-Avslutningsfasen/målinger/README.md) |
| Hva ble resultatet? | [Sluttrapport](project-phase-folders/4-Avslutningsfasen/SnowFinder-Sluttrapport.md) (under arbeid, se [status](#status-og-kjente-begrensninger)) |
| Hvordan ble KI brukt? | [KI-loggen](ai-log/logg.md), [promptene](ai-log/prompter/) og [reglene for agentene](AGENTS.md) |

**For studenter og utviklere**

- Kom i gang: [lokalt oppsett](#kom-i-gang-lokalt). `npm ci && npm run dev:demo` virker uten nett og nøkler.
- Oversikt over koden: [mappestrukturen](#mappestruktur) og [arkitekturen](project-phase-folders/2-Planleggingsfasen/SnowFinder-Arkitektur.md).
- SnowScore-formelen: [`shared/snowscore.ts`](shared/snowscore.ts), med fasittabellen [`tests/golden/snowscore.json`](tests/golden/snowscore.json).
- Datafila og kildesvarene: [`shared/contracts/data-dictionary.md`](shared/contracts/data-dictionary.md).
- Drift, publisering og testoppsett: [Utvikling i detalj](#utvikling-i-detalj).

## Innhold

- [Funksjoner](#funksjoner)
- [SnowScore](#snowscore)
- [Teknologi og datakilder](#teknologi-og-datakilder)
- [Kom i gang lokalt](#kom-i-gang-lokalt)
- [Testing](#testing)
- [Mappestruktur](#mappestruktur)
- [Dokumentasjon](#dokumentasjon)
- [Status og kjente begrensninger](#status-og-kjente-begrensninger)
- [Gruppe og emne](#gruppe-og-emne)
- [Utvikling i detalj](#utvikling-i-detalj)

## Funksjoner

<img src="project-phase-folders/4-Avslutningsfasen/målinger/kart-375-etter.png" alt="SnowFinder på en mobilskjerm: søkefeltet, fargeforklaringen og Norgeskartet med ett punkt per sted, fargelagt etter SnowScore, og knappen Filter med 300 treff nederst" width="300" align="right">

Dette er implementert i appen:

- **Norgeskart** med ett punkt per sted, fargelagt etter SnowScore i fire nivåer, og en fargeforklaring over kartet.
- **Listevisning** med de samme stedene, som virker med tastatur og skjermleser. Den kan sorteres etter score, avstand eller navn.
- **Søk etter sted** med forslag mens du skriver. Søket skiller ikke mellom store og små bokstaver, og «tromso» finner Tromsø.
- **Filter** med seks krav: nysnø, vind, temperatur, skydekke i dagslys, avstand fra egen posisjon og stedstype.
  I tillegg kommer hurtigvalgene «Pudderdag» og «Sol etter snøfall». Ved null treff foreslår appen hvilket krav som bør lempes.
- **Delbar adresse:** filteret, visningen og sorteringen ligger i nettadressen.
- **«Best akkurat nå»:** de tre stedene med høyest SnowScore blant treffene.
- **Stedsside** med SnowScore og delpoengene, værdataene bak dem, nysnø siste døgn fra NVE og kortet «Beste skivindu».
- **Forklaringssiden «Slik beregner vi SnowScore»** med formelen, et regneeksempel, datakildene og en kalkulator.
- **Varsel om gamle data:** data som er eldre enn 3 timer, merkes «Utdatert», og steder med data eldre enn 12 timer vises ikke.
- **Demomodus** med et fast datasett for kjøring uten nett.

Skjermbildet er tatt på 375 × 667 px med data fra 20.11.2026, under
[målingen av kartet på små telefoner](project-phase-folders/4-Avslutningsfasen/målinger/README.md#måling-2011-kartet-på-små-telefoner-løsning-1).
Kartbildet er grått fordi kartflisene ikke ble lastet lokalt. På den publiserte siden vises de.

<br clear="right">

<details>
<summary><strong>Funksjonene i detalj</strong> (filter, søk, adresse, stedsside og datas alder)</summary>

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
demodataene (se [Demomodus](#demomodus)).

</details>

## SnowScore

SnowScore (0–100) beskriver **snøpotensialet** på et sted det neste døgnet. Den bygger på METs timesverdier
for nedbør og temperatur og er summen av tre delpoeng:

| Delpoeng | Maks | Hva det måler |
|---|---|---|
| A Nysnøpotensial | 60 | Hvor mye av nedbøren som kommer som snø. Fullt ved 20 mm vann, omtrent 20 cm snø |
| B Kuldebonus | 25 | Hvor kaldt det er i snitt, fullt ved −14 °C. Teller bare når det kommer nedbør |
| C Snøandel | 15 | Hvor stor andel av nedbøren som er snø. Teller bare når det kommer nedbør |

All nedbør ved 0 °C eller kaldere regnes som snø, ingen ved +2 °C eller varmere, og andelen faller lineært
mellom. Omregningen 1 mm vann ≈ 1 cm snø er en forenkling. Mangler mer enn 10 % av timene, vises
«ufullstendige data» i stedet for en poengsum. Formelen finnes bare ett sted i koden,
[`shared/snowscore.ts`](shared/snowscore.ts), og er utledet med et regneeksempel i
[produktbriefen](project-phase-folders/1-Oppstartsfasen/SnowFinder-Produktbrief.md#snowscore).

Forklaringssiden (`/slik-beregner-vi-snowscore`) nås fra toppnavigasjonen og fra en lenke ved hver
SnowScore. Den viser hva tallet måler og ikke måler, formelen steg for steg med én graf per delpoeng,
et regneeksempel fra rådata til poengsum, datakilder og lisenser, kvaliteten på siste datakjøring og
endringsloggen for formelen. Kalkulatoren «Prøv selv» er en læringshjelp: tallene i kartet regnes
alltid automatisk fra prognosen.

## Teknologi og datakilder

| Del | Teknologi |
|---|---|
| Nettapp | React, TypeScript og Vite. Kartet bruker Leaflet |
| Dataprogram | Node-skript (`scripts/pipeline/`), som kontrollerer svarene med zod og publiserer én JSON-fil. Det finnes ingen database |
| Testing | Vitest (enhets-, egenskaps- og kontraktstester) og Playwright med axe (E2E og tilgjengelighet) |
| Drift | GitHub Actions henter data omtrent hver time. Vercel publiserer nettsiden fra `main` |

| Datakilde | Brukes til | Lisens |
|---|---|---|
| [MET Norway, Locationforecast](https://api.met.no/) | Værprognosen time for time: nedbør, temperatur, vind og skydekke | CC BY 4.0 |
| [NVE seNorge](https://www.senorge.no/) | Nysnø siste døgn (modellerte verdier, ikke målt snø) | NLOD |
| [Kartverket](https://www.kartverket.no/) | Bakgrunnskartet og navn og høyde på fjelltopper og tettsteder | CC BY 4.0 |
| [OpenStreetMap](https://www.openstreetmap.org/) | Skianlegg og langrennsarenaer i stedskatalogen | ODbL |

Ingen av kildene krever nøkkel. MET krever bare en User-Agent som identifiserer appen, og den er satt i koden.

## Kom i gang lokalt

Du trenger Node 24, eller Node 26 eller nyere. Node 25 støttes ikke av Vitest.

```sh
git clone https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james.git
cd G18-bikila-dymbe-gela-james
npm ci              # installer avhengighetene fra package-lock.json
npm run dev:demo    # start appen med det faste demodatasettet (uten nett og nøkler)
```

`npm run dev:demo` virker alltid og viser det samme hver gang. `npm run dev` viser ekte værdata og krever nett.

**Miljøvariabler:** Ingen. Appen og dataprogrammet bruker ingen nøkler eller `.env`-fil.

| Kommando | Hva den gjør |
|---|---|
| `npm run dev` | Start appen med ekte værdata (henter siste datafil først, krever nett) |
| `npm run dev:demo` | Start appen med demodata (uten nett) |
| `npm run build` | Bygg produksjonsversjonen (henter siste datafil først) |
| `npm run build:demo` | Bygg produksjonsversjonen med demodata |
| `npm run preview` | Vis produksjonsbygget lokalt |
| `npm run lint` | Kjør ESLint |
| `npm run typecheck` | Sjekk typene |
| `npm test` | Kjør enhetstestene (Vitest) |
| `npm run test:e2e` | Kjør E2E-testene i Chromium (Playwright) |
| `npm run test:e2e:nettlesere` | Kjør slidertestene i Firefox og WebKit |
| `npm run data` | Hent MET- og NVE-data selv og regn ut SnowScore (krever nett) |
| `npm run data:hent` | Hent siste publiserte datafil fra grenen `data` |

## Testing

| Nivå | Hva som testes | Hvor |
|---|---|---|
| Enhetstester | SnowScore med egenskapstester og fasittabell, filteret, søket, skivinduet og stegene i dataprogrammet | `*.test.ts` ved siden av koden, [`tests/golden/`](tests/golden/) |
| Kontraktstester | Dataprogrammet mot lagrede svar fra MET og NVE | [`tests/contract/`](tests/contract/) |
| E2E og tilgjengelighet | Kjerneflyten i nettleseren og en axe-sjekk av WCAG-brudd | [`tests/e2e/`](tests/e2e/) |
| Brukertest | Seks deltakere, SUS-spørreskjema og oppgaver | [`brukertest/resultater.md`](project-phase-folders/3-Gjennomføringsfasen/brukertest/resultater.md) |
| Ytelse | SM-1 (filteret) og SM-12 (kartet), målt for hånd | [`målinger/README.md`](project-phase-folders/4-Avslutningsfasen/målinger/README.md) |

CI (`ci.yml`) kjører lint, typesjekk, enhetstester og `build:demo` på hver pull request og ved push til `main`.
E2E kjøres i `e2e.yml`. Merkene øverst viser siste resultat på `main`.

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

## Mappestruktur

| Mappe | Innhold |
|---|---|
| [`src/`](src/) | Nettappen: Utforsk (kart og liste), stedssiden og forklaringssiden |
| [`shared/`](shared/) | Kode som appen og dataprogrammet deler: SnowScore, filteret, søket, skivinduet og datakontraktene |
| [`scripts/`](scripts/) | Dataprogrammet (`pipeline/`) og skriptet som bygger stedskatalogen (`build-catalog/`) |
| [`tests/`](tests/) | Fasittabeller, kontraktstester med lagrede kildesvar, og E2E-tester |
| [`data/`](data/) | Stedskatalogen `catalog.json` med de rundt 300 stedene |
| [`public/`](public/) | Statiske filer, blant dem demodataene `data/demo.json` |
| [`drift/`](drift/) | Instruksen til overvåkingsagenten |
| [`project-phase-folders/`](project-phase-folders/) | **Gruppens dokumentasjon**, ordnet etter de fire fasene: oppstart, planlegging, gjennomføring og avslutning |
| [`project-workspace/`](project-workspace/) | BMad-verktøyets arbeidsmappe: story-specs med kodegjennomganger, endringsforslag og story-status |
| [`ai-log/`](ai-log/) | Logg over KI-bruken og promptene, ordrett |
| `.github/workflows/` | CI, E2E og timesjobben for data |
| `_bmad/`, `.claude/`, `.agents/`, `.github/agents/` | BMad-verktøyet, installert for hvert KI-verktøy. Det er ikke appens kode og redigeres ikke for hånd |
| `.logs/` | Sesjonslogger fra KI-øktene, én mappe per gruppemedlem |

## Dokumentasjon

[`project-phase-folders/README.md`](project-phase-folders/README.md) er inngangen til all dokumentasjon. Den viser hvilke
dokumenter som gjelder, med en kort forklaring av hvert. Planleggingsdokumentene finnes også som utkast i
`project-workspace/`, men det er kopiene i `project-phase-folders/` som gjelder.
[`AGENTS.md`](AGENTS.md) inneholder reglene KI-agentene følger i repoet.

## Status og kjente begrensninger

Kodefrysen var 28. november 2026, og levering og demo var 2. desember 2026
([milepæler](project-phase-folders/2-Planleggingsfasen/milepæler.md)). Status og tidslinje står i [fremdriftsplanen](project-phase-folders/3-Gjennomføringsfasen/fremdriftsplan.md).

**Dokumenterte resultater**

- **Brukertest:** Seks deltakere testet 17.–19. november. SUS-snittet ble 88,75, og målet var minst 68.
  Hvordan det gikk med oppgavene O1–O5, ble ikke skrevet ned under testen. SM-2, SM-3 og SM-4 er derfor ikke
  dokumentert med brukere ([metodisk begrensning](project-phase-folders/3-Gjennomføringsfasen/brukertest/resultater.md#metodisk-begrensning)).
- **SM-1 (filteret under 500 ms):** På den publiserte siden 29.11 var 98,3 % av endringene under 500 ms, og
  kravet er 95 % ([måling](project-phase-folders/4-Avslutningsfasen/målinger/README.md#måling-2911-den-publiserte-siden-etter-124-og-127)).
- **SM-12 (kartet interaktivt på 3 s):** Kravet holder ikke. Kartet tok rundt 5,8 s på mobilprofilen og rundt 3 s
  på en ekte telefon over 5G. Gruppa godkjente avviket på møtet 23.11
  ([måling](project-phase-folders/4-Avslutningsfasen/målinger/README.md#måling-2811-sm-12-på-en-ekte-telefon),
  [referat](project-phase-folders/3-Gjennomføringsfasen/møtereferater/2026-11-23-møtereferat.md)).

**Kjente begrensninger**

- SnowScore bygger på prognoser og en forenklet omregning (1 mm vann ≈ 1 cm snø). Nysnø siste døgn fra NVE er
  modellerte estimater, ikke målt snø.
- I mørketiden finnes ingen dagslystimer. Nordlige steder har da ingen verdi for skydekke i dagslys.
- Ekte Safari på iPhone og Mac er ikke sjekket av en person. Slidertestene kjører i WebKit i CI.
- Sluttrapporten er under arbeid. Per 3. desember er den et skjelett med noen ferdige deler, og den skal være
  ferdig etter leveringen ([sluttrapport](project-phase-folders/4-Avslutningsfasen/SnowFinder-Sluttrapport.md)).
- Brukerkontoer, snøvarsel, tilbakemeldingsskjema, PWA og database er bevisst utelatt fra v1 etter faglærers råd.
  Kravene står i PRD-en, merket «Ikke i v1».

## Gruppe og emne

Gruppe G18 i IBE160 Programmering med KI, Høgskolen i Molde, høsten 2026 (15 studiepoeng):

- Sena G. Bikila
- Aksel Dymbe
- Kelly B. Gela
- Joseph James

## Utvikling i detalj

### Demomodus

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

### Live-data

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

### Timesjobben og publisering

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

### Drift og overvåking

Stopper kjeden, blir ingen kjøring rød. Derfor sjekker en planlagt Claude-økt på kontoen til Aksel datafila og publiseringen
gjennom GitHub kl. 06, 12, 18 og 24. Har publiseringen feilet, mangler stedene eller er dataene over 2 timer gamle, lager den ett issue med etiketten
`overvåking`, med diagnose og neste steg, og lukker det når alt er i orden igjen. Claude-appen har bare lesetilgang
i organisasjonen, så i praksis sender agenten et push-varsel til Aksel, som lager issuet. Får dere et slikt issue, følg
neste steg i det. Agenten leser og melder fra, men endrer aldri kode. Instruksen står i
[`drift/overvaakingsagent.md`](drift/overvaakingsagent.md).

### Stedskatalogen

`data/catalog.json` er lista over de ca. 300 stedene appen viser (skisteder, fjelltopper og byer). Den er committet og endres bare når vi bygger den på nytt for hånd:

```sh
npm run catalog     # bygg data/catalog.json på nytt (krever nett)
```

Skriptet i `scripts/build-catalog/` henter skisteder fra OpenStreetMap og slår opp fjelltoppene og byene i `scripts/build-catalog/seeds.json` hos Kartverket, sammen med høyden. Resultatet sjekkes mot skjemaet `Catalog` i `shared/contracts/catalog.ts` før fila skrives. Feiler en kilde, eller finnes et navn i `seeds.json` ikke, avsluttes skriptet med feil og den gamle fila står urørt. Overpass (OpenStreetMap) er ofte opptatt; da prøver skriptet igjen og bytter speil, og ellers kan du kjøre det på nytt senere. Se over endringene i `data/catalog.json` før du committer dem.

### Sjekk før push

`npm ci` (eller `npm install`) slår på en git-hook, `.githooks/pre-push`, som kjøres hver gang du pusher:

- Push direkte til `main` avvises. Lag en grein og en pull request.
- Har du endringer som ikke er committet, stoppes pushen, slik at sjekkene tester det du faktisk pusher.
- `lint`, `typecheck`, `test` og `build:demo` kjøres, og pushen stoppes hvis én av dem feiler.

Klonet du repoet før hooken kom, slår du den på med `npm run prepare`. Sjekk at den er aktiv med `git config core.hooksPath`; svaret skal være `.githooks`.

GitHub Actions kjører de samme sjekkene (`ci.yml`) på hver PR. Hooken gir deg svaret før du pusher. Den er ikke helt det samme:
- den kjører på din maskin og Node-versjon;
- den tester ikke den flettede tilstanden i pull requesten.

Bare i et nødstilfelle med feilende sjekker kan den hoppes over med `git push --no-verify`. Skriv i så fall i pull requesten hvorfor. Bruk det aldri for å pushe til `main`.

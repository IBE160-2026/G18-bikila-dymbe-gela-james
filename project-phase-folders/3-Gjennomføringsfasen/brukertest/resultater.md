# Resultater fra brukertesten

*Målene står i
[brukertestplanen i EXPERIENCE.md](../../2-Planleggingsfasen/SnowFinder-EXPERIENCE.md#brukertestplan-steg-8c-2026-10-28)
og PRD §9.3.*

> **Status 2026-12-06:** den publiserte siden er også testet i Safari-motoren (WebKit) på iPhone og
> skrivebord, se [Kontroll av den publiserte siden](#kontroll-av-den-publiserte-siden-612).
>
> **Status 2026-11-30:** spørreskjemaet (SUS og fritekst) er ført inn for alle seks deltakerne.
> Observasjonene fra oppgavene O1–O5 ble ikke skrevet ned under testen. Utfall, tid, enhet, dato og
> Safari-sjekken finnes derfor ikke for noen deltaker, og SM-2, SM-3 og SM-4 kan ikke dokumenteres med
> brukertesten (se [Metodisk begrensning](#metodisk-begrensning)). Det appen selv gjør i oppgavene, er
> kontrollert teknisk i en egen del, [Teknisk verifisering](#teknisk-verifisering-ikke-brukertest),
> som ikke er brukertestresultater.

**Gjennomført:** 6 deltakere (D1–D6), 17.–19.11 etter tidsplanen. Datoen per deltaker ble ikke
registrert. Det var minst fem deltakere, så den minimale testen for SM-3 trengtes ikke.

**Testledere:** Joseph og Aksel, etter rollene i [README](README.md#roller)

## Del 1: Brukertestresultater

Alt i denne delen kommer fra de seks deltakerne.

### Deltakerne

| Bakgrunn | Svar |
|---|---|
| Hvor ofte på ski | Hver uke eller oftere: 2 · Omtrent én gang i måneden: 1 · Noen ganger: 1 · Aldri: 2 |
| Sjekker været før skitur | Alltid: 4 · Som regel: 1 · Aldri: 1 |

To av seks går aldri på ski. Det trekker ned svaret på «vil bruke ofte» (S1), men ikke resten av
SUS-skjemaet.

### Oppgavene

Alle seks deltakerne fikk oppgavene O1–O5 etter [testmanuset](testmanus.md), men utfall og tid ble
ikke notert. Kolonnene står derfor som «ikke registrert», og ingen verdier er anslått i ettertid.

| Deltaker | Enhet | O1 tid | O1 | O2 | O3 | O4 | O5 | SUS |
|---|---|---|---|---|---|---|---|---|
| D1 | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | 87,5 |
| D2 | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | 87,5 |
| D3 | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | 87,5 |
| D4 | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | 92,5 |
| D5 | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | 85,0 |
| D6 | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | ikke registrert | 92,5 |

### SUS per påstand

Snitt for de seks deltakerne, på skalaen 1–5. For oddetallene er høyt bra, for partallene er lavt bra.

| # | Påstand | Snitt |
|---|---|---|
| S1 | Jeg tror jeg vil bruke SnowFinder ofte. | 2,7 |
| S2 | Jeg syntes SnowFinder var unødvendig komplisert. | 1,0 |
| S3 | Jeg syntes SnowFinder var lett å bruke. | 5,0 |
| S4 | Jeg tror jeg ville trengt hjelp fra en teknisk person for å bruke SnowFinder. | 1,0 |
| S5 | Jeg syntes funksjonene i SnowFinder hang godt sammen. | 4,0 |
| S6 | Jeg syntes det var for mye som ikke stemte overens i SnowFinder. | 1,8 |
| S7 | Jeg tror de fleste vil lære seg SnowFinder raskt. | 4,7 |
| S8 | Jeg syntes SnowFinder var tungvint å bruke. | 1,0 |
| S9 | Jeg følte meg trygg da jeg brukte SnowFinder. | 5,0 |
| S10 | Jeg måtte lære meg mye før jeg kom i gang med SnowFinder. | 1,0 |

Svakest er S1 (bruke ofte). Ellers er S6 den eneste med et klart negativt svar: D6 ga 4.

### Mot målene

| Mål | Krav | Resultat | Nådd? |
|---|---|---|---|
| SM-2, oppgave 1 | Minst 4 av 5 på under 2 minutter uten hjelp | Ikke registrert | Ikke dokumentert |
| Oppgave 2 | Minst 4 av 5 uten hjelp | Ikke registrert | Ikke dokumentert |
| SM-3, oppgave 3 (Må ha) | Minst 4 av 5 (minimal test: minst 2 av 3) | Ikke registrert | Ikke dokumentert |
| Oppgave 4 | Minst 4 av 5 uten hjelp | Ikke registrert | Ikke dokumentert |
| SM-4, oppgave 5 | Minst 4 av 5 uten å bli fortalt det | Ikke registrert | Ikke dokumentert |
| SUS (SM-16) | Snitt minst 68 | 88,75 (85,0–92,5, n = 6) | Ja |
| Alle oppgaver (SM-16) | Minst 80 % fullført uten hjelp | Ikke registrert | Ikke dokumentert |
| Safari | Sliderne virker som i CI | Ikke registrert | Ikke dokumentert |

SUS-svarene gir indirekte støtte: alle seks ga 5 på «lett å bruke» (S3) og «trygg» (S9), og 1 på
«trengte hjelp fra en teknisk person» (S4). Det erstatter ikke målingen av SM-2, SM-3 og SM-4, som
krever observert utfall per oppgave.

### Funn

Fra fritekstsvarene i spørreskjemaet. Det finnes ingen funn fra observasjonene, fordi de ikke ble
skrevet ned.

Prioritet: **kritisk** (hindrer en oppgave, rettes før kodefrys 28.11 som `fix`-PR), **viktig**
(gjør oppgaven tung, rettes hvis det er tid), **senere** (skrives inn i sluttrapporten som videre
arbeid).

| # | Funn | Oppgave | Hvor mange av deltakerne | Prioritet | Oppfølging (PR eller «videre arbeid») |
|---|---|---|---|---|---|
| 1 | Tilbakepilen på stedssiden er vanskelig å se | – | 1 av 6 (D6) | viktig | «Tilbake» ble flyttet øverst på stedssiden i PR #113, merget 18.11 kl. 21:08:24 UTC (22:08 norsk tid). Tidspunktet for D6s test ble ikke registrert, så det kan ikke avgjøres om D6 testet før eller etter |
| 2 | Ønsker værmelding for de neste dagene på stedssiden | – | 2 av 6 (D1, D2) | senere | Videre arbeid. Prognosen i v1 går 24–48 timer fram |
| 3 | Et sted kan få SnowScore 0 selv om det ligger snø fra en uke siden | – | 1 av 6 (D2) | senere | SnowScore måler nysnø, ikke snødybde. Forklares i sluttrapporten, og snødybde blir videre arbeid |
| 4 | «Litt mange filter» | – | 1 av 6 (D2) | senere | Videre arbeid. Hurtigvalgene finnes allerede |
| 5 | Ønsker en app-versjon | – | 1 av 6 (D6) | senere | Videre arbeid (PWA er v2) |

Ingen av deltakerne oppga noe som var vanskelig utenom funn 1. Fem av seks skrev «ingenting».

### Sitater

- «Hvis jeg kunne se værmeldingen for de neste tre dagene når jeg trykker på et sted, for eksempel Trysil.» (D1)
- «Huske på at det kan ligge snø og ha gode snøforhold selv om det ikke har kommet nysnø.» (D2)
- «Tilbakepilen er ikke lett synlig» (D6)
- «Jeg står ikke på ski, men hadde brukt den hvis jeg gjorde det.» (D5)

## Metodisk begrensning

Observasjonsskjemaet ([`observasjonsskjema.md`](observasjonsskjema.md)) skulle fylles ut av
notattakeren under hver test, men det ble ikke gjort, og ingen notater er tatt vare på. Det som
mangler, er for alle seks deltakerne:

- utfall (uten hjelp, med hjelp, ga opp) og tid for O1–O5, og forklaringen i O3;
- enhet og nettleser, dato og tid, og hvem som var testleder og notattaker;
- Safari-sjekken.

Følgene:

- SM-2, SM-3 og SM-4 og andelen oppgaver fullført uten hjelp (SM-16) kan ikke dokumenteres med
  brukertesten. SM-3 er Må ha.
- Funn 1 kan ikke knyttes til en versjon av appen, fordi tidspunktet for D6 mangler.
- Ekte Safari på iPhone og Mac er ikke sjekket av en person. Det nærmeste er WebKit i CI og i den
  tekniske verifiseringen under, også mot den publiserte siden 6.12.

Det som er sikkert: seks personer gjennomførte testen, og spørreskjemaet deres er ført inn uendret
(SUS 88,75). Ingen observasjonsdata er rekonstruert eller anslått i ettertid.

**Forbedringspunkt:** observasjonene må skrives ned i det øyeblikket de skjer, og sjekkes før
deltakeren går. Konkret: én notattaker per test med et utskrevet skjema eller én fil per deltaker,
en kontroll etter hver test av at alle fem oppgavene har utfall og tid, og en lagringsfrist samme
dag (for eksempel en PR med de anonyme resultatene). Hvis en ny test kjøres, gjelder dette.

## Teknisk verifisering (ikke brukertest)

Denne delen viser at appen gir svarene i fasiten for hver oppgave. Den sier ingenting om hvorvidt
folk finner dem, og den teller ikke som resultat for SM-2, SM-3, SM-4 eller SM-16.

### Automatiske tester i CI

E2E-testene kjører på hver PR og hver push til `main`. Siste kjøring på `main` (a0c2ed4, 29.11,
[kjøring 46316478735](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/actions/runs/46316478735))
var grønn i begge jobbene, `e2e` (Chromium) og `nettlesere` (Firefox og WebKit).

| Oppgave | Hva fasiten krever | Tester som dekker det |
|---|---|---|
| O1 Finn et sted (SM-2) | Nysnø minst 10 cm og vind høyst 10 m/s gir Trysil, som åpnes | `filter.spec.ts` (filteret på kart og liste, «Bruk forslaget» gir Trysil), `sok.spec.ts` (søk åpner stedet), og filterregelen mot fasittabellen `tests/golden/filter.json` i `shared/filter.test.ts` |
| O2 Beste skivindu (Hafjell) | Kortet «Beste skivindu» på stedssiden | `sted.spec.ts`: «Hafjell shows the best ski window …» (fredag 13–17), også på 375 px |
| O3 Forklar poengsummen (SM-3) | Gaustatoppen 58 · Godt med delpoeng A, B og C, og forklaringssiden | `sted.spec.ts` (delpoengene), `forklaring.spec.ts` (siden, lenken fra stedssiden og kalkulatoren) |
| O4 Del søket | Adressen bærer filteret og gjenoppretter det | `filter.spec.ts`: «a shared list link opens the list with the same filter …» og flere |
| O5 Prognose og dataalder (SM-4) | «Prognose», dataalderen og «Utdatert» for Kirkenes | `sted.spec.ts`: «Kirkenes is marked «Utdatert» …», `gamle-data.spec.ts`, `tom.spec.ts` |
| Safari-sjekken | Sliderne starter på «Alle», og høyre er strengere | `slidere.spec.ts`, i Chromium, Firefox og WebKit |

### Egen kontroll av O1–O5, 30.11

Skriptet [`teknisk-kontroll.cjs`](teknisk-kontroll.cjs) gjør oppgavene slik fasiten beskriver dem, på
demobygget, i tre profiler: Chromium på 1280 px, WebKit desktop («Desktop Safari») og WebKit på
iPhone 13 (375 px, med Filter-arket). WebKit er motoren i Safari, men ikke selve Safari.

| Kontroll | Chromium 1280 | WebKit desktop | WebKit iPhone 13 | Hva som ble sjekket |
|---|---|---|---|---|
| O1 | OK | OK | OK | Nysnø «minst 10 cm» og vind «høyst 10 m/s» gir ett treff, Trysil, og det åpnes |
| O2 | OK | OK | OK | Hafjell viser «Beste skivindu»: fredag 13–17 |
| O3 | OK | OK | OK | Gaustatoppen viser 58 · Godt med A, B og C, og lenken åpner «Slik beregner vi SnowScore» |
| O4 | OK | OK | OK | Adressen `/?visning=liste&nysno=10&vind=10` gir Trysil i en ny fane |
| O5 | OK | OK | OK | Kirkenes viser «Prognose fra MET …» og «Utdatert · data fra 7. oktober 2026 kl. 18:30», også i lista |
| Safari-sjekken | OK | OK | OK | Alle fem sliderne starter på «Alle», pil høyre gir «høyst 24 m/s», og et klikk til høyre på vind-sporet gir et strengere krav |

Kontrollen sjekker ikke «Pil høyre på Mac» i ekte Safari, og heller ikke dra med fingeren på en ekte
iPhone.

### Kontroll av den publiserte siden, 6.12

Etter leveringen ble <https://snowfinder-seven.vercel.app/> testet med Playwright CLI (0.1.25) og ekte
data, i Chromium (Pixel 10-emulering og 1280 px) og i WebKit 27.2 (iPhone 15-emulering og skrivebord
1280 px). WebKit er motoren i Safari, men ikke Safari-appen på en ekte enhet. Dataene var oppdatert
kl. 21:02 og 21:59, og ingen av de 300 stedene var utdaterte.

| Kontroll | Chromium mobil | Chromium 1280 | WebKit iPhone 15 | WebKit 1280 |
|---|---|---|---|---|
| Forsiden med 300 markører, uten feil i konsollen | OK | OK | OK (6,0 s) | OK (5,0 s) |
| Mobil: kartet rett under søket og fargeforklaringen (løsning 1) | OK | – | OK | – |
| Søk «trys» + Enter åpner Trysil, «Tilbake» øverst | OK | – | OK (71 × 48 px) | OK |
| Stedssiden: SnowScore med A, B og C, «Beste skivindu» og prognosetiden | OK | – | OK | OK |
| Safari-sjekken: alle fem sliderne starter på «Alle» | – | – | OK | OK |
| Safari-sjekken: pil høyre på vind gir «høyst 24 m/s» | – | – | OK | OK |
| Safari-sjekken: dra vind mot høyre gir et strengere krav («høyst 10 m/s», 179 treff) | – | – | OK | OK |
| Hurtigvalg uten treff gir forslag, og «Bruk forslaget» gir 75 treff | OK | – | OK | OK |
| Liste → sted → «Tilbake» beholder filteret og de 75 radene | OK | – | OK | OK |
| Delt lenke i en ny fane gir de samme treffene | OK | – | OK | OK |
| Forklaringssiden: sju seksjoner, ingen sidelengs rulling | OK | – | OK | OK |

Funn:

- **Kreditteringen av kartet er skjult på mobil.** «Leaflet | © Kartverket» står nederst til høyre i
  kartet, og på forsiden ligger den under Filter-arket (Chromium og WebKit). Kartverket krever at
  kreditteringen vises. Først utsatt i
  [`deferred-work.md`](../../../project-workspace/implementation-artifacts/deferred-work.md) på grunn av kodefrysen.
  **Rettet 2026-12-06** etter leveringen, etter ønske fra Aksel: under 768 px står kreditteringen nå øverst til høyre
  i kartet ([spec](../../../project-workspace/implementation-artifacts/spec-fix-kart-kreditering.md)), og
  `kart.spec.ts` sjekker at den er synlig over arket.
- Markørene tegnes før kartbildene fra Kartverket er lastet, så kartet kan være grått i noen sekunder
  på en treg forbindelse. Etter 8 s var alle seks kartbildene lastet (HTTP 200). Det er ikke en feil.
- «Pudderdag» og «Sol etter snøfall» ga ingen treff 6.12 fordi det var lite nysnø. Nulltreff-meldingen
  foreslo et mildere krav, slik den skal.

## Konklusjon

**Brukertesten:** SUS-målet er godt nådd: snittet er 88,75, og laveste deltaker har 85,0. Alle seks
synes SnowFinder er lett å bruke og føler seg trygge på den. Det svakeste er om de vil bruke den ofte,
og fritekstsvarene peker på hvorfor: de vil ha en prognose for flere dager og et mål på snøen som
ligger, ikke bare nysnøen. Begge er videre arbeid. SM-2, SM-3 og SM-4 er ikke dokumentert, fordi
observasjonene ikke ble skrevet ned.

**Teknisk verifisering:** appen gir svarene i fasiten for alle fem oppgavene og sliderne i Chromium og
WebKit, både i CI og i kontrollen 30.11. Den publiserte siden besto den samme gjennomgangen i begge
motorene 6.12, med ett funn: kreditteringen av kartet er skjult under Filter-arket på mobil. Det viser at oppgavene kan løses, ikke at brukerne løste dem.

# Fremdriftsplan

Oversikt over hvordan vi går fram, steg for steg, så alle kan følge med selv om de ikke var
på møtet. Oppdater statusen når et steg er ferdig.

**Sist oppdatert:** 2026-12-06

## Slik holder du deg oppdatert

1. Se **Hvor er vi nå?** under.
2. Se [tidslinjen](#tidslinje) og [milepælene](../2-Planleggingsfasen/milepæler.md) for datoene,
   og [aktivitetsdiagrammet](aktivitetsdiagram.md) for arbeidsflyten fram til levering.
3. Les siste referat i [`møtereferater/`](møtereferater/).
4. Se promptene fra siste økt i [`ai-log/prompter/`](../../ai-log/prompter/).

## Hvor er vi nå?

**6. desember, etter leveringen: kreditteringen av kartet er rettet på mobil.**

- Testen av den publiserte siden 6.12 fant at «Leaflet | © Kartverket» lå under Filter-arket på mobil. Etter
  ønske fra Aksel er den rettet med CSS ([spec](../../project-workspace/implementation-artifacts/spec-fix-kart-kreditering.md)),
  med E2E-tester i `kart.spec.ts`. Det er den eneste kodeendringen etter leveringen 2.12.

**30. november: brukertesten er dokumentert så langt det finnes data, med observasjonene som en metodisk begrensning.**

- Observasjonene fra oppgavene O1–O5 ble ikke skrevet ned under testen 17.–19.11. SM-2, SM-3 (Må ha) og
  SM-4 kan derfor ikke dokumenteres med brukertesten. SUS-målet er nådd (88,75).
- Appen er kontrollert teknisk mot fasiten for O1–O5 og Safari-sjekken i Chromium og WebKit. Det står
  for seg i [`brukertest/resultater.md`](brukertest/resultater.md#teknisk-verifisering-ikke-brukertest)
  og i kravmatrisen i §4 i [sluttrapporten](../4-Avslutningsfasen/SnowFinder-Sluttrapport.md), og
  teller ikke som brukertestresultat.
- Igjen: generalprøven 1.12, og sluttrapporten fra Joseph, Kelly og Sena til levering og demo 2.12.

**29. november: kartet på små telefoner er rettet (løsning 1), og SM-1 holder på den publiserte siden.**

- Gruppa godkjente løsning 1 fra [endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-20-kart-sma-telefoner.md).
  På mobil kommer kartet før «Best akkurat nå», og synlig kart på 375 × 667 går fra 59 til 291 px
  ([målinger](../4-Avslutningsfasen/målinger/README.md#måling-2011-kartet-på-små-telefoner-løsning-1)). PR #127 er
  godkjent av Joseph og merget 29.11, etter kodefrysen 28.11, med Aksels godkjenning.
- Rettingen av SM-1 (PR #124) ble merget 20.11, etter review fra Joseph. På den publiserte siden 29.11 er 98,3 % av
  endringene under 500 ms (krav 95 %), og alle ti øktene holder. SM-12 er fortsatt rundt 5,8 s mot kravet på 3 s, og rundt 3 s på en iPhone 17 Pro over 5G (28.11)
  ([målinger](../4-Avslutningsfasen/målinger/README.md#måling-2911-den-publiserte-siden-etter-124-og-127)).
- Gruppa godkjente på møtet 23.11 avviket for SM-12 og PRD-beslutningene fra 14.11
  ([referat](møtereferater/2026-11-23-møtereferat.md)). Joseph, Kelly og Sena skriver sluttrapporten.

**20. november: SM-1 holder etter en retting av kartet. SM-12 holder ikke og føres trolig som avvik.**

- Kartet oppdaterer nå bare markørene som endres. Med 10 målinger per variant på mobilprofilen går SM-1 fra 94,8 % til
  99,4 % av endringene under 500 ms, og kravet er 95 %
  ([målinger](../4-Avslutningsfasen/målinger/README.md#måling-2011-tiltak-a-og-b),
  [spec](../../project-workspace/implementation-artifacts/spec-ytelse-mobil.md)). PR-en venter på review fra Joseph og Kelly.
- SM-12: kartet er interaktivt etter rundt 5 s, mot kravet på 3 s. Det å hente datafila og Leaflet parallelt ga ingen
  målbar effekt og er tatt ut igjen. Kartet venter på CPU-en, ikke på nettet. Et utkast til avvik ligger i
  målingene, og gruppa avgjør innen 25.11. SM-12 skal også måles på en ekte telefon.

**19. november: brukertesten er gjennomført med seks deltakere, og SUS-snittet er 88,75 (målet er minst 68).**

- Svarene fra spørreskjemaet (SUS og fritekst) står i [`brukertest/resultater.md`](brukertest/resultater.md).
  Oppgavene O1–O5 (SM-2, SM-3 og SM-4) ble ikke registrert under testen. Det er ført inn som en metodisk
  begrensning 30.11, sammen med en teknisk verifisering av oppgavene som holdes adskilt fra brukertesten.
- Ingen funn hindrer en oppgave. Det eneste som var vanskelig, var tilbakepilen (1 av 6), og «Tilbake» ble
  flyttet øverst i PR #113. Ønsket om værmelding for flere dager (2 av 6) og snødybde blir videre arbeid.
- PR #113 (rettinger), #114 (Story 1.12) og #116 (forklaringslenken på mobil) er merget og publisert.
- **Overvåkingsagenten er i drift fra 20. november** (NFR-6). En planlagt Claude-økt kjører kl. 06, 12, 18 og 24 og leser
  datafila og publiseringen gjennom GitHub. Skymiljøet slipper den ikke fram til nettsiden
  ([endringsforslag](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-19-overvaaking-fra-data-grenen.md)).
  Claude-appen har bare lesetilgang i organisasjonen, så agenten sender Aksel et push-varsel, og Aksel lager issuet
  ([endringsforslag](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-19-overvaaking-push-varsel.md)).
  Prøvene 20.11 er bestått:
  - avvik ga push-varsel;
  - et åpent issue ga ingen nytt varsel;
  - «I orden igjen. Lukk #N» kom som push-varsel.

  Prøve-issuet er [#121](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/issues/121).

**18. november: kodefrysen og leveringen er utsatt én uke. Ny kodefrys er 28. november, levering og demo 2. desember, og sluttrapporten skrives etterpå.**

- Aksel foreslo de nye fristene 2026-11-18, og gruppa bekreftet dem samme dag, se
  [milepælene](../2-Planleggingsfasen/milepæler.md#vedtaket-fra-2026-11-18). Faglærer har godtatt den nye leveringsdatoen.
- Den ekstra uka brukes til rettinger og forsiden «Best akkurat nå» (topp 3 steder). Rettingene kommer
  fra en gjennomgang av nettsiden 2026-11-18: navn som brytes midt i ordet, søkefelt uten hint,
  for mange desimaler, ulike enheter for nysnø, tegnforklaring på kartet, hvor ferske dataene er på
  forsiden, og en linje som skiller SnowScore fra skivinduet.
- Rettingene fra gjennomgangen er bygget på `fix/rettinger-etter-gjennomgang`
  ([spec](../../project-workspace/implementation-artifacts/spec-fix-rettinger-etter-gjennomgang.md)). PR #113 er merget.
  - Kartet har fått tegnforklaring, og forsiden viser «Oppdatert kl. …».
  - Stedsnavn brytes ikke lenger midt i ordet, og søkefeltet har fått en plassholder.
  - Stedssiden viser NVE-nysnø i cm og har «Tilbake» øverst.
  - Skivinduet sier at det gjelder været, ikke snøen.
  - Desimalene er beholdt, fordi de stemmer med filteret.
- Lenken «Slik beregner vi SnowScore» er flyttet fra Kart | Liste til overskriftslinjen i «Best akkurat nå» på mobil,
  så kartet får plass og FR-8 fortsatt er oppfylt
  ([endringsforslag](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-18-forklaring-bare-i-meny.md)).
- «Best akkurat nå» er godkjent av Aksel som Story 1.12 og FR-33 (Bør ha), se
  [endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-18-best-akkurat-naa.md).
  Den er bygget på `story/1-12-best-akkurat-naa` ([spec](../../project-workspace/implementation-artifacts/spec-1-12-best-akkurat-naa.md))
  og står som `done`. Øverst på Utforsk står de tre beste stedene blant treffene, med overskriften «Best blant treffene»
  når et filter er aktivt. PR #114 er merget.
  Favoritter, «nær meg», minikart på stedssiden og PWA er v2 og skrives inn i sluttrapporten som videre arbeid.
- En agent skal overvåke nettsiden, godkjent av Aksel 2026-11-18 etter et rundbord med agentene, se
  [endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-18-overvaakingsagent.md).
  En planlagt Claude-økt sjekker siden utenfra kl. 06, 12, 18 og 24, og lager ett issue med etiketten `overvåking` når
  siden er nede, stedene mangler eller dataene er over 2 timer gamle. Den leser og melder fra, men endrer aldri kode.
  NFR-6, SRS-N-11 (versjon 2.5) og AD-11 er oppdatert, og instruksen står i
  [`drift/overvaakingsagent.md`](../../drift/overvaakingsagent.md). Aksel setter opp den planlagte økten etter merge,
  med to prøvekjøringer. Den skal være i drift før kodefrysen 28. november.
- Brukertesten pågår 17.–19. november. Resultatene kommer 19. november, og gruppa velger da høyst tre rettinger
  fra funnene.

**15. november: Story 1.8b (PR #83) er merget, og Story 1.11 er ferdig, så alle v1-stories er bygget. Brukertesten og sluttrapporten er ikke startet.**

- Story 1.8b, destinasjonskort, er merget med godkjenning (PR #83) og står som `done`.
- Story 1.11 er satt til `done`, og M1 (pipeline i drift) er nådd: `data.yml` har kjørt 232 ganger siden 8. november,
  alle grønne. Det lengste oppholdet var 136 min, og siste døgn 58 min, så dataene var under 90 min gamle alle 24 timene
  (kravet i 1.11g, målt fra kjøringene i Actions). Nettsiden viste 300 steder med 18 min gamle data. Hele Epic 1 er ferdig.
- Fristene for kodefrysen (11. november) og brukertesten (16. november) holdt ikke. Nye forslag fra Aksel
  2026-11-15: ingen nye stories etter 16. november, brukertest 17.–19. november (F4), kritiske rettinger og
  kodefrys 21. november (M5). Gruppa bekrefter dem på neste møte.
- Materiellet til brukertesten ligger i [`brukertest/`](brukertest/): tidsplan, roller, testmanus,
  observasjonsskjema og resultatmal. Ingen deltakere er rekruttert ennå. Sluttrapporten og presentasjonen er ikke startet.
- Fortsatt åpent for gruppa: formelen, dagvalg, datoen for kodefrysen og beslutning 1–6 i PRD-en fra 14. november.

**14. november: PR #85 (søk) og #99 (PRD etter faglærers tilbakemelding) er merget. #83 venter på ny godkjenning.**

- Story 3.9, søk etter sted, er merget (PR #85) og står som `done`, så hele Epic 3 er bygget.
- PRD-en er revidert etter faglærers tilbakemelding 2026-11-12 og har status `final` (PR #99,
  [endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-14-prd-tilbakemelding.md)).
  Beslutning 1–6 ble tatt av Aksel 2026-11-14 på grunn av tidsfristen, og gruppa kan ta dem opp igjen:
  - `SnowFinder-PRD.md` er kilden til sannhet, og SRS-en følger den;
  - NFR-1 er 500 ms;
  - NFR-3 er under 3 timer, med rundt én time som mål (en bevisst svekkelse fra 90 minutter);
  - poengnivåene er 70/45/20;
  - dagslystimen er definert slik koden regner den;
  - SM-3 er Må ha, med en minimal test (minst 2 av 3) som reserve.
- SRS-en (versjon 2.3), kravinventaret i epics og brukertestplanen i EXPERIENCE.md følger PRD-en.
- Story 1.8b, destinasjonskort (PR #83), er oppdatert mot main og grønn, men Josephs godkjenning gjelder en eldre
  commit. Den trenger ny godkjenning før merge.
- Brukertesten er ikke startet, og ingen testpersoner er rekruttert. Sluttrapporten og presentasjonen er ikke startet.
- Fortsatt åpent for gruppa: formelen, dagvalg og datoen for kodefrysen.

**8. november (kveld): PR #89–#96 er merget etter review. Story 1.8b (#83) og 3.9 (#85) mangler fortsatt godkjenning.**

- Story 1.6b (PR #90), 3.1b (PR #92) og 2.5 (PR #94) er merget med godkjenning fra Joseph, og står som `done`.
  UX-steg 2–4 (PR #91, #93 og #95), PRD/SRS versjon 2.2 (PR #96) og sesjonsloggen for versjon 2.1 (PR #89) er også merget.
- Story 1.8b, destinasjonskort (PR #83), og Story 3.9, søk etter sted (PR #85), har ingen godkjenning på GitHub og er ikke
  merget. De har også flettekonflikter mot main som må løses før merge.
- Neste: godkjenning av #83 og #85, bygging av fargeforklaringen (steg 4) og mobil- og kvalitetsrunden (steg 5).
  SRS-F-34 beskriver banneret slik det var før 1.6b, og oppdateres nå som #90 er merget.

**8. november: PRD/SRS versjon 2.2 retter funnene fra en gjennomgang mot koden. Seks punkter venter på vedtak i gruppa.**

- [`SnowFinder-PRD-og-SRS.html`](../2-Planleggingsfasen/SnowFinder-PRD-og-SRS.html) er versjon 2.2. Brukerreisene har de
  opprinnelige ID-ene igjen (Kelly UJ-3, Sensor UJ-5), og banneret for gamle data står som SRS-F-34. Avstandssorteringen,
  poengnivåene, timeren og måleprofilen er beskrevet slik de er bygget. `SnowFinder-PRD.md` (begge kopiene) er rettet i
  FR-30, §6.1, §8.2 og SM-8. Alle endringene står i endringsloggen i dokumentet.
- Venter på vedtak i gruppa: formelen, dagvalg, skala, 500 ms eller 2 s for filteret, hvilket dokument som gjelder ved
  konflikt, og datoen for kodefrysen (11. november er et forslag). Dokumentene merker disse som forslag. Det finnes ikke
  noe referat fra møtet 1. november, der formelen ble besluttet.
- Neste: vedtak på neste møte, deretter `bmad-correct-course` for filtertid og dokumentkonflikt. Funnene i epics tas i en
  egen PR når #83, #85 og #90–#94 er merget.

**8. november: steg 3 i UX-forbedringen, delpoengstolper (Story 2.5), er bygget og venter på review.**

- A, B og C har hver sin grå stolpe i SnowScore-kortet, i regneeksemplet og i kalkulatoren, fylt mot 60, 25 og 15
  ([spec](../../project-workspace/implementation-artifacts/spec-2-5-delpoengstolper.md)). Teksten «x av N» og
  SnowScore-beregningen er uendret. Storyen gjenåpnet Epic 2.
- Neste: steg 4 (fargeforklaring på kartet) og steg 5 (mobil og kvalitet).

**7. november (kveld): steg 2 i UX-forbedringen, et ryddigere filter (Story 3.1b), er bygget og venter på review.**

- Aktive krav står som chips med × øverst i filteret, sliderne er delt i gruppene «Vær» og «Sted», og de lange
  forklaringene ligger bak «Mer om» ([spec](../../project-workspace/implementation-artifacts/spec-3-1b-ryddigere-filter.md)).
  Filterlogikken, adressen og hurtigvalgene er uendret.
- Neste: steg 3 (poengfordeling på forklaringssiden), steg 4 (fargeforklaring på kartet) og steg 5 (mobil og kvalitet).

**7. november (ettermiddag): Story 1.6b, rettinger etter reviewen av Story 1.6, er bygget og venter på review.**

- Banneret for gamle data blir nå lest opp av skjermlesere, vises ikke sammen med «Ingen ferske data», og en fane
  som har stått åpen henter datafila på nytt før banneret vises. Dataprogrammet prøver ikke på nytt når en vert
  ikke tar imot tilkoblingen ([spec](../../project-workspace/implementation-artifacts/spec-1-6b-rettinger-etter-review.md)).
- Fargene på banneret avviker fra DESIGN.md og må avgjøres med Sally (`bmad-ux`).

**7. november: Story 1.11g er merget (PR #87), og PRD/SRS versjon 2.1 ligger i repoet. Story 1.8b og 3.9 venter på review.**

- [`SnowFinder-PRD-og-SRS.html`](../2-Planleggingsfasen/SnowFinder-PRD-og-SRS.html) er versjon 2.1 av PRD/SRS-dokumentet, med søket som SRS-F-32.
  Den er rettet etter vedtaket om søk: steder med data eldre enn 12 timer finnes ikke i søket (FR-32, NFR-3).
  Dagvalg og skala er fortsatt til beslutning, og fargeforklaringen i SRS-F-15 er ikke bygget ennå.
- Story 1.8b, destinasjonskort (PR #83), og Story 3.9, søk etter sted (PR #85), har grønne sjekker og venter på
  godkjenning fra et annet gruppemedlem.
- Neste: review av #83 og #85, de fire andre stegene i UX-forbedringen, og at timesjobben går hver time fram til
  kodefrysen 11. november. Ingen testpersoner er rekruttert til brukertesten ennå.

**4. november (kveld): søk på stedsnavn er vedtatt og bygget (Story 3.9), og venter på review.**

- Et gruppemedlem spurte om Utforsk kunne være søkbar. Tre av fem oppgaver i brukertesten ber deltakeren finne et bestemt sted, så søket er Må ha ([endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-04-sok.md), FR-32 og UJ-4).
- Feltet «Søk etter sted» står over kart og liste og gir forslag mens man skriver, også for steder filteret skjuler ([spec](../../project-workspace/implementation-artifacts/spec-3-9-sok-etter-et-sted-ved-navn.md)). Fargeforklaring for kartet er utsatt.

**4. november: timesjobben får en timer, så dataene kan oppdateres hver time (Story 1.11g).**

- Etter 1.11f startet GitHub bare 7 planlagte kjøringer på 49 timer, og dataene var ofte 4–8 timer gamle. Hver kjøring
  som har hentet, starter nå `data-timer.yml`, som starter neste kjøring når dataene er rundt 55 minutter gamle
  ([endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-04-timer.md),
  [spec](../../project-workspace/implementation-artifacts/spec-1-11g-timer.md)).
- Story 1.11 settes til ferdig etter et døgn med måling på nettsiden etter merge.

**2. november (kveld): Story 2.1b er bygget og venter på review.**

- Story 2.1b: logoen står ved «SnowFinder», «Slik beregner vi SnowScore» vises bare én gang på Utforsk, og alle fem
  filterslidere starter på «Alle» til venstre ([spec](../../project-workspace/implementation-artifacts/spec-2-1b-toppnav-og-slidere.md)).
- Aksel valgte fem steg i UX-forbedringen før kodefrysen: destinasjonskort i listen, et ryddigere filter, poengfordeling på
  forklaringssiden, fargeforklaring på kartet og en mobil- og kvalitetsrunde. Vindvarsel og markørgruppering er
  ikke med.
- Steg 1, Story 1.8b, gjør listen om til kort med de samme feltene på samme plass
  ([spec](../../project-workspace/implementation-artifacts/spec-1-8b-destinasjonskort.md)).
- Timesjobben og Vercel (PR #81) er merget, og produksjonen bygges fra `main`. Et døgn med målinger av timesjobben pågår.

**2. november: timesjobben startet bare 2 av 14 ganger i natt, så den prøver nå hvert 10. minutt.**

- Kjøringene som startet, nådde nettsiden uten nytt bygg, men dataene ble opptil 6 t 36 min gamle, og banneret
  sto det meste av natten ([endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-02-timesjobb.md)).
- I PR #81: `data.yml` prøver hvert 10. minutt, og jobben `gate` hopper over når dataene er under 50 minutter
  gamle, så MET fortsatt spørres omtrent én gang i timen.
- Neste: review og merge av PR #81, og et døgn med målinger på nettsiden. Story 1.11 står på `in-progress` til da.

**1. november (kveld): Vercel erstatter GitHub Pages, så publiseringen av appen må endres.**

- Faglærer har slått av Pages i grupperepoene, og Vercel er eneste publiseringsløsning emnet støtter.
  Aksel eier prosjektet. Det trengs ingen nøkler.
- Nettsiden <https://snowfinder-seven.vercel.app> henter datafila fra grenen `data`, så dataene er ferske uten
  nytt bygg. En kjøring av `data.yml` nådde nettsiden uten nytt bygg
  ([endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-01-vercel.md)).
- Den første publiseringen ble lagt ut fra Aksels maskin, fordi Vercel gjør den første til produksjon. Til PR-en er
  merget, har `main` ingen `vercel.json`, så ingen annen PR må merges først.
- Neste: review og merge av `vercel.json` og `data.yml`, og at planlagte kjøringer faktisk starter.

**1. november: Story 1.11 er merget og kjører på `main`, men appen er ikke publisert, fordi Pages ikke er på.**

- PR #78 ble merget 1. november. `data.yml` har kjørt to ganger på `main`: grenen `data` er oppdatert, og
  `runId` er lest tilbake fra den faktiske adressen. Et rent klon med `npm run dev` viser 300 steder med ekte
  data uten demobanner.
- **Merget uten ny review:** Josephs godkjenning gjelder commit `c3642e2`, før steg 4. Joseph ser over
  `data.yml` i etterkant og skriver funnene på PR-en.
- **Gjenstår av 1.11:** at planlagte kjøringer faktisk starter, en rød kjøring på ekte, og steg 7: Pages,
  nettsiden og en direkte lenke. Pages er fortsatt av (`build_type: none`), så det må tas med faglærer.
  Storyen står derfor på `in-progress`.

**1. november (kort møte): PR #78 godkjent, formelen og hosting tas opp.**

- Joseph godkjente PR #78 (Story 1.11), fordi Kelly og Sena fortsatt har flaggede kontoer. Aksel
  merger den.
- Gruppa vil at SnowFinder skal bruke den rette formelen for SnowScore, så prediksjonene blir
  riktige. Endringer i formelen eller kravene går via `bmad-correct-course`.
- På neste møte skulle gruppa se på Vercel, hostingløsningen fra kunngjøringen. Vercel ble vedtatt
  allerede samme kveld (se over).
- Aksel hadde gyldig fravær. Se [referatet](møtereferater/2026-11-01-møtereferat.md).

**31. oktober: Story 1.11 er bygget, så alle v1-stories er ferdige. Igjen står brukertesten, rettinger, sluttrapporten og generalprøven.**

- Aksel bygde 1.11 med `bmad-build`. `data.yml` kjører dataprogrammet én gang i timen og velger selv i
  hver kjøring: `latest.json` skrives alltid til grenen `data`, og står Pages på «GitHub Actions»,
  publiseres appen også der. En egen jobb leser fila tilbake fra hver adresse og sammenligner `runId` med
  kjøringen, så kjøringen blir rød hvis det publiserte ikke kom ut (endret 1. november).
- **Pages og grenbeskyttelse er ikke bekreftet.** Faglærer skal ha endret dem, men 31. oktober viste
  API-et `has_pages: false`, nettstedet ga 404, og `main` var ikke beskyttet. Gruppa må be faglærer se
  på det igjen. Til da oppdateres bare grenen `data`, og kjøringen er grønn med en advarsel.
- **Endret krav:** `npm run dev` skal vise ekte data som standard, og demodata vises bare med
  `npm run dev:demo`. Brukertesten bruker det faste demodatasettet. FR-30, AD-10 og testplanen er endret
  ([endringsforslaget](../../project-workspace/planning-artifacts/sprint-change-proposal-2026-10-31-ekte-data-som-standard.md)).
  Koden følger stegvis, med godkjenning fra Aksel for hvert steg. PR #78 er satt til utkast til det er gjort.
- **Review av PR #77 (1.6) i etterkant:** ingenting må reverteres, men fire funn og noen testhull bør
  rettes i en egen `fix`-PR ([kommentaren](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/pull/77#issuecomment-6546891809)).
- Neste: bygge resten av endringen, review av 1.11, verifisere publiseringen på den faktiske nettsiden, og rekruttere minst fem testpersoner.

**28. oktober (kveld): Steg 8c ferdig, en uke før forslaget.**

- Aksel kjørte steg 8c med Sally (`bmad-ux`). Wireframes for Utforsk, stedssiden og
  forklaringssiden på mobil og desktop ligger i [wireframes/](../2-Planleggingsfasen/wireframes/).
- Kursets skjermkrav er koblet til skjermer som finnes: profil og innsjekking til stedssiden, sosial
  feed til listevisningen og arrangementer til beste skivindu. Ingen nye funksjoner og ingen avvik.
- Brukertestplanen har fem oppgaver, SUS-skjema og mål fra PRD-en (SM-2, SM-3, SM-4), pluss SUS ≥ 68
  og 80 % fullført. Se «Brukertestplan» i [EXPERIENCE.md](../2-Planleggingsfasen/SnowFinder-EXPERIENCE.md).
- Neste: rekruttere minst fem testpersoner (Joseph og Aksel, forslag 11. november).

**28. oktober (møte): arbeidet fram til kodefrys er fordelt.**

- Aksel bygger 1.11 (timesjobb og publisering), 1.6 (robusthet ved nedetid) og 4.2 (beste
  skivindu) fram til kodefrys 2026-11-11.
- Joseph koordinerer med Aksel steg 8c, brukertesten, sluttrapporten og generalprøven.
- Kelly og Sena har fortsatt flaggede GitHub-kontoer og kan ikke jobbe i repoet før GitHub Support
  har sluppet dem fri.
- GitHub Pages er på, men med kilden «Deploy from branch». Faglærer må endre den til «GitHub
  Actions» for Story 1.11. Ellers brukes reserven fra 2026-11-04.
- Fristene står fortsatt som forslag og vedtas på neste møte. Se
  [referatet](møtereferater/2026-10-28-møtereferat.md).

**28. oktober: Story 3.7 og 3.8 ferdige, og hele Epic 3 (filteret) er bygget.**

- Story 3.7 (filter på stedstype) er godkjent av Aksel og merget (PR #66).
- Story 3.8 (nysnø siste 24 timer) er bygget av Sena med `bmad-build`, etter to review-runder:
  - Nysnøkravet kan bruke NVEs modellerte nysnø siste døgn i stedet for MET-prognosen. Valget er to
    radioknapper under nysnø-slideren, i adressen som `nysnokilde=nve`.
  - Etiketten og hjelpeteksten sier at NVE-verdiene er modellerte estimater, ikke målt snø.
  - Listen viser nysnø fra kilden filteret bruker, og appen sier fra når NVE-data mangler for alle steder.
- Senas grein ble ikke synlig som PR, fordi kontoen hennes er flagget. Aksel åpnet en synlig PR med
  commitene hennes, løste flettekonflikten med `main` og satte 3.7 og 3.8 til `done`. Joseph godkjente
  den, og den er merget (PR #71).
- Igjen i v1: 1.11 (venter på faglærer), 4.2 (beste skivindu), steg 8c, brukertesten og
  sluttrapporten. 1.6 er Bør ha. Se KI-loggen for [3.8](../../ai-log/prompter/2026-10-27-sena-story-3-8-nysno-siste-24t.md).
- Nytt forslag til frister fram til levering, med kodefrys 11. november og en uke til rettinger
  etter brukertesten ([milepæler](../2-Planleggingsfasen/milepæler.md#forslaget-fra-2026-10-28)).
  Alle aktivitetene fra epics og stories står i
  [aktivitetslisten](aktivitetsdiagram.md#aktivitetsliste). Gruppa vedtar fristene på neste møte.

**27. oktober: Story 3.4 og 3.6 ferdige, Story 3.7 venter på review, og tidslinje med datoer er lagt til.**

- Story 3.4 er satt til `done` (PR #64). Story 3.6 er merget på nytt (PR #63, merget av Aksel, uten
  formell «Approve» på GitHub) og satt til `done`.
- Story 3.7 (filter på stedstype) er bygget av Sena og ligger i PR #66, med grønne sjekker. Den
  venter på review. PR-en er en synlig kopi av Senas PR #65: GitHub har flagget kontoene til Sena og
  Kelly, så PR-ene deres er usynlige for andre og starter ingen sjekker. De må få kontoene sluppet fri
  via GitHub Support.
- Ny [tidslinje](#tidslinje) med datoer for alle fasene, datoer i
  [milepælene](../2-Planleggingsfasen/milepæler.md), og et
  [aktivitetsdiagram](aktivitetsdiagram.md) for arbeidsflyten fram til levering. Fristene etter i dag er forslag som gruppa
  bekrefter på neste møte.
- Igjen i v1: 3.7 (review), 3.8 (nysnø siste 24 timer), 1.11 (venter på faglærer), 4.2 (beste
  skivindu), steg 8c, brukertesten og sluttrapporten.

**25. oktober (kveld): Story 3.4 ferdig. Story 3.6 bygget, men revertert.**

- Story 3.4 (hurtigvalg «Pudderdag»/«Sol etter snøfall») ferdig og merget (PR #57), med godkjenning fra Joseph.
- Story 3.6 (filter på avstand fra egen posisjon, med knappen «Hele Norge» lagt til etter tilbakemelding) ble bygget og merget som PR #58 — men Joseph fikk ikke åpnet review-lenken (404), så Kelly merget selv uten godkjenning fra et annet gruppemedlem, i strid med regelen i `AGENTS.md`. Rettet opp med en revertering av PR #58 (PR #61): koden er borte fra `main` igjen, men intakt på branchen `story/3-6-filtrer-pa-avstand`, og venter på en reell gjennomgang før den merges på nytt.
- `sprint-status.yaml`: 3-4 satt til `done`, 3-6 satt til `review` (ikke `done`, siden den ikke lenger er i `main`).

**25. oktober: Round table med agentene, og opprydding i regler og mappestruktur.**

- Agentene gikk gjennom prosjektet og fant feil og svakheter: skjev fordeling av arbeidet, ingen
  møtereferater, steg 8c (wireframes og brukertestplan) ikke startet, og UX-dokumenter som har
  glidd fra koden. Se [KI-loggen](../../ai-log/prompter/2026-10-25-joseph-round-table-og-agentregler.md).
- Nye regler i `AGENTS.md` (PR #54): et annet gruppemedlem tar review før en story merges,
  referat etter hvert møte, og ferdige stories oppdateres i samme PR. Denne planen er flyttet hit
  fra `2-Planleggingsfasen/`, og status står nå bare her og i `sprint-status.yaml`.
- Story 3.4 (hurtigvalg) hadde en godkjent spec og var klar til å bygges. Ferdig samme kveld (PR #57), se oppføringen over.
- Gruppemøte ([referat](møtereferater/2026-10-25-møtereferat.md)): levering og demo 25. november.
  Stories bygges i rekkefølgen Kelly (3.4, i kveld), Sena og Aksel. Resten av oppgavene fordeles
  på neste møte.

**23. oktober: Epic 1 (kjernen) og Epic 2 (forklaringssiden) er bygget, og Må ha i Epic 3 (filter) er ferdig.**

- **Epic 1:** Story 1.1–1.5 og 1.7–1.10 er ferdige: stedskatalog, værdata, SnowScore, kart, liste,
  stedsside og demodata. Story 1.6 (Bør ha), nye forsøk og banner for gamle data, er bygget av Joseph etter avtale med Aksel (2026-10-29). Story 1.11 (timesjobb og publisering) er bygget 2026-10-31, se øverst.
- **Epic 2:** Story 2.1–2.4 er ferdige (PR #33–#36): forklaringssiden «Slik beregner vi SnowScore» med
  regneeksempel, datakilder, datakvalitet og kalkulatoren «Prøv selv». Retrospektiven (PR #37) og
  tiltakene fra den (PR #38) er merget.
- **Revisjon 9. oktober:** En gjennomgang av alt arbeidet fant at E2E på GitHub hadde vært rød siden
  PR #33, uten at noen så det. Feilen er rettet (PR #39), og heretter merges en PR bare når alle
  sjekkene på GitHub er grønne. Revisjonen fant også tre feil i dataprogrammet. De er rettet
  22. oktober (PR #43–#45): terskelen teller steder med poengsum, høyst 10 kall i sekundet per
  kilde, og NVE-verdier eldre enn 24 timer vises ikke.
- **Neste steg:** Må ha i Epic 3 er ferdig: Story 3.1 (filter, PR #48), 3.2 (filteret i nettadressen, PR #49 og #50) og 3.3 (antall treff og forslag ved null treff, PR #52). Story 1.11 (timesjobb og publisering) venter på at faglærer setter GitHub Pages til «GitHub Actions». Til da bygges Bør ha-storyene i Epic 3: 3.5 (sol, PR #53) og 3.4 (hurtigvalg, PR #57) er ferdige. 3.6 (avstand) er bygget, men revertert (PR #61) etter en merge uten godkjenning — venter på ny review. 3.7 (stedstype) og 3.8 (nysnø siste 24 t) står igjen.
  De to valgene fra revisjonen er tatt (PR #41): NVE-nedetid stopper ikke publisering (FR-6a v4),
  og mørk modus er «Ikke i v1». Pålogging er droppet fra kursets skjermkrav (PR #42). Faglærer
  har ikke bekreftet det ennå.

### Tidligere: 7. oktober, faglærers tilbakemelding er innarbeidet, og planen er forenklet

Faglæreren vurderte prosjektet som «Vanskelig», med flest eksterne tjenester som største risiko
([tilbakemeldingen](../1-Oppstartsfasen/tilbakemelding-product-brief.md)). To godkjente
endringsrunder (PR #8–#13) har gjort dette:
- **Ingen database og ingen Supabase.** Dataprogrammet er et Node-script (`npm run data`) som
  lager én JSON-fil, og appen er en statisk side som filtrerer i nettleseren.
- **Ikke i v1:** snøvarsel (push, PWA), tilbakemeldingsskjema og analyse av treffsikkerhet. De
  fjernede kravene står merket «Ikke i v1» i PRD-en, så historikken synes.
- **Nytt i Må ha:** lokal kjøring med demodata, så sensor kan starte appen med
  `npm ci && npm run dev` uten nøkler. Kvalitetsrapport for hver kjøring og fasittabeller.
- Oppdatert: [produktbrief](../1-Oppstartsfasen/SnowFinder-Produktbrief.md),
  [PRD v3](../2-Planleggingsfasen/SnowFinder-PRD.md) og [arkitektur v4](../2-Planleggingsfasen/SnowFinder-Arkitektur.md). Endringsforslagene
  ligger i [`project-workspace/planning-artifacts/`](../../project-workspace/planning-artifacts/).

**Story 1.1** (prosjektskjelett, CI-fil og design-tokens) er bygget, gjennomgått og merget (PR #10).

**Også merget:**
- #14: oppdatert `AGENTS.md` (regler for agentene);
- #15: lokal pre-push-hook som kjører lint, typesjekk, tester og bygg før hver push, og avviser push til `main`;
- #16: denne planen.

Gruppa bestemte 7. oktober at godkjenning fra et annet gruppemedlem ikke kreves før merge.
**Endret 25. oktober:** En story-PR merges først når sjekkene er grønne og et annet gruppemedlem
har godkjent den. Vi bytter på hvem som tar review, så alle kjenner koden. Se `AGENTS.md`.

**GitHub Actions er på.** CI (`ci.yml`) kjører på hver PR og ved push til `main`. Pre-push-hooken
kjører de samme sjekkene lokalt. Alle som har klonet repoet før #15, kjører `npm run prepare` én gang.
GitHub Pages er slått på (2026-10-08), men kilden står på «Deploy from a branch». Faglærer må sette den til «GitHub Actions» før Story 1.11 kan publisere appen.

**Neste steg den gang** (se også tabellen under):
1. **Sally (`bmad-ux`)** lager wireframes for Utforsk, Stedsside og forklaringsside, kobler
   kursets skjermkrav (pålogging, profil, innsjekking, feed, arrangementer) til SnowFinder, og
   lager en brukertestplan.
2. ~~**John** oppdaterer epics og stories etter forenklingen.~~ Ferdig 2026-10-07 (PR #19): epics v3, sprintplan og `sprint-status.yaml`.
3. **Amelia (`bmad-build`)** bygger Story 1.4 (SnowScore-modulen) og 1.10 (demodata).

Forslag til annet videre arbeid eller endringer: legg dem fram som en PR eller i et
møtereferat. Endringer i krav eller omfang går gjennom `bmad-correct-course`.

## Tidslinje

Hele prosjektet fra start til levering. Ferdige deler har datoene fra PR-historikken. Det som
gjenstår, har frister som er forslag til gruppa ([milepæler](../2-Planleggingsfasen/milepæler.md)
sier hva som er vedtatt). Oppdater tidslinjen i samme PR når et steg, en sprint eller en milepæl
er ferdig, eller når en frist endres. Diagrammet vises på GitHub.

```mermaid
gantt
    title SnowFinder, fra oppstart til levering
    dateFormat YYYY-MM-DD
    axisFormat %d.%m

    section 1 Oppstart
    Repo og gruppe                                : done, 2026-09-07, 2026-09-22
    F1 Produktbrief ferdig                        : milestone, done, 2026-09-22, 0d

    section 2 Planlegging
    Arkitektur, PRD, UX, epics (steg 2-7)         : done, 2026-09-22, 2026-09-27
    Sprintplan (steg 8)                           : done, 2026-09-27, 2026-10-03
    Faglærers tilbakemelding, forenkling (8b, 8d) : done, 2026-10-03, 2026-10-07
    F2 Planleggingen ferdig                       : milestone, done, 2026-10-07, 0d
    Wireframes, skjermkrav, brukertestplan (8c)   : done, 2026-10-28, 2026-10-28
    F3 Steg 8c ferdig                             : milestone, done, 2026-10-28, 0d

    section 3 Gjennomføring
    Sprint 1 skjelett, SnowScore, Epic 2          : done, 2026-10-03, 2026-10-09
    Sprint 2 ekte data, kart, liste, stedsside    : done, 2026-10-07, 2026-10-08
    M3 Kart og stedssider                         : milestone, done, 2026-10-08, 0d
    M2 SnowScore og forklaringsside               : milestone, done, 2026-10-09, 0d
    Revisjon og rettinger                         : done, 2026-10-09, 2026-10-22
    Sprint 3 filter (3.1-3.8)                     : done, 2026-10-22, 2026-10-28
    M4 Filter ferdig                              : milestone, done, 2026-10-28, 0d
    Retrospektiv Epic 3 (valgfri)                 : 2026-11-02, 2026-11-03
    Sprint 4 robusthet (1.6) og skivindu (4.2)    : done, 2026-10-28, 2026-10-29
    Story 1.11 timesjobb og publisering           : done, 2026-10-31, 2026-11-15
    M1 Pipeline i drift                           : milestone, done, 2026-11-15, 0d
    Rekruttering til brukertesten                 : 2026-11-15, 2026-11-17
    Brukertest med fem personer                   : 2026-11-17, 2026-11-20
    F4 Brukertest ferdig                          : milestone, 2026-11-19, 0d
    Rettinger og «Best akkurat nå»                : 2026-11-19, 2026-11-28
    M5 Kodefrys                                   : milestone, 2026-11-28, 0d

    section 4 Avslutning
    Generalprøve etter README                     : 2026-12-01, 2026-12-02
    M6 Levering og demo                           : milestone, crit, 2026-12-02, 0d
    Sluttrapport og presentasjon (dato ikke satt) : 2026-12-02, 2026-12-09
```

| Dato | Hva | Fase | Status |
|---|---|---|---|
| 2026-09-07 | Repo opprettet | Oppstart | ✅ |
| 2026-09-22 | F1 Produktbrief og første arkitektur (steg 1–2) | Oppstart | ✅ |
| 2026-09-27 | PRD, UX, oppdatert arkitektur, epics og stories (steg 3–7) | Planlegging | ✅ |
| 2026-10-03 | Sprintplan (steg 8, PR #6) og første story-PR (PR #7) | Planlegging | ✅ |
| 2026-10-07 | F2 Faglærers tilbakemelding innarbeidet, planen forenklet (PR #8–#21) | Planlegging | ✅ |
| 2026-10-08 | M3 Kart, liste og stedsside med ekte data (PR #23–#32) | Gjennomføring | ✅ |
| 2026-10-09 | M2 Epic 2 ferdig: forklaringssiden og kalkulatoren (PR #33–#38) | Gjennomføring | ✅ |
| 2026-10-22 | Revisjonens feil rettet (PR #43–#47), filteret startet (PR #48) | Gjennomføring | ✅ |
| 2026-10-27 | Story 3.1–3.6 ferdige (PR #48–#64) | Gjennomføring | ✅ |
| 2026-10-28 | M4 Filteret ferdig: 3.7 (PR #66) og 3.8 (PR #71, frist var 2026-11-01) | Gjennomføring | ✅ |
| 2026-10-28 | F3 Wireframes, skjermkrav og brukertestplan (steg 8c), frist var 2026-11-04 | Planlegging | ✅ |
| 2026-10-29 | Story 4.2 (PR #74, 28. oktober) og 1.6 (PR #77) ferdige | Gjennomføring | ✅ |
| 2026-10-31 | Story 1.11 bygget. Jobben velger Pages eller reserven selv i hver kjøring, så valget 4. november trengs ikke | Gjennomføring | 🔄 venter på review |
| 2026-11-01 | Story 1.11: jobben skriver alltid grenen `data` og leser den tilbake (PR #78 merget). Faglærer slo av Pages, så Vercel publiserer appen | Gjennomføring | 🔄 venter på Vercel |
| 2026-11-16 | Ingen nye stories etter dette: denne versjonen brukertestes ([brukertest/](brukertest/)) | Gjennomføring | ⬜ forslag |
| 2026-11-19 | F4 Brukertest med fem personer, 17.–19. november (reserve: minimal test for SM-3 hvis under fem 18. november) | Gjennomføring | ✅ seks deltakere, SUS 88,75 ([resultater](brukertest/resultater.md)); oppgavene føres inn |
| 2026-11-15 | M1 Timesjobb og publisering (1.11) i drift: 232 grønne kjøringer siden 8. november | Gjennomføring | ✅ (frist var 2026-11-11) |
| 2026-11-28 | Rettinger og «Best akkurat nå» ferdige, M5 kodefrys | Gjennomføring | ⬜ vedtatt (var 2026-11-11, 2026-11-20 og 2026-11-21) |
| 2026-12-01 | Generalprøve: `npm ci`, så `npm run dev:demo` og `npm run dev`, etter README på en ren maskin | Avslutning | ⬜ vedtatt (var 2026-11-24) |
| 2026-12-02 | M6 Levering og demo | Avslutning | ⬜ vedtatt (var 2026-11-25), godtatt av faglærer |
| Etter 2026-12-02 | F5 Sluttrapport og presentasjon, dato ikke satt | Avslutning | ⬜ vedtatt (var 2026-11-23) |

## Stegene

Vi bruker BMad Method med fem agenter. Hvert steg bygger på det forrige.

| # | Steg | Agent | Resultat | Ansvarlig | Frist | Status |
|---|---|---|---|---|---|---|
| 1 | Produktbrief | Emnets BMAD-mal | [Produktbrief](../1-Oppstartsfasen/SnowFinder-Produktbrief.md) | Aksel | 2026-09-22 | ✅ Ferdig |
| 2 | Første arkitekturgrunnlag | Winston (arkitekt) | [Arkitektur](../2-Planleggingsfasen/SnowFinder-Arkitektur.md) | Joseph | 2026-09-22 | ✅ Ferdig |
| 3 | Rette opp briefen (SnowScore-formel m.m.) | Mary (analytiker) | Oppdatert produktbrief | Joseph | 2026-09-27 | ✅ Ferdig |
| 4 | Krav (PRD) | John (produktleder) | [PRD](../2-Planleggingsfasen/SnowFinder-PRD.md) | Joseph | 2026-09-27 | ✅ Ferdig |
| 5 | Design og brukeropplevelse | Sally (UX-designer) | [DESIGN.md](../2-Planleggingsfasen/SnowFinder-DESIGN.md) / [EXPERIENCE.md](../2-Planleggingsfasen/SnowFinder-EXPERIENCE.md) | Joseph | 2026-09-27 | ✅ Ferdig |
| 6 | Oppdatere arkitekturen mot PRD og UX | Winston (arkitekt) | [Oppdatert arkitektur](../2-Planleggingsfasen/SnowFinder-Arkitektur.md) | Joseph | 2026-09-27 | ✅ Ferdig |
| 7 | Epics og stories | John (produktleder) | [Epics og stories](../2-Planleggingsfasen/SnowFinder-Epics-og-Stories.md) | Joseph | 2026-09-27 | ✅ Ferdig |
| 8 | Sprintplanlegging | bmad-sprint-planning | [Sprintplan](../2-Planleggingsfasen/sprintplan.md) og [sprint-status.yaml](../../project-workspace/implementation-artifacts/sprint-status.yaml) | Aksel | 2026-09-27 | ✅ Ferdig |
| 8b | Innarbeide faglærers tilbakemelding og forenkle (to endringsrunder) | `bmad-correct-course`, John, Winston | [Endringsforslag](../../project-workspace/planning-artifacts/), oppdatert brief, PRD v3 og arkitektur v4 | Joseph | 2026-10-07 | ✅ Ferdig |
| 8c | Wireframes, kursets skjermkrav (uten pålogging, droppet 2026-10-09) og brukertestplan | Sally (UX-designer) | Oppdatert EXPERIENCE.md og wireframes | Joseph og Aksel | 2026-10-28 | ✅ Ferdig ([wireframes](../2-Planleggingsfasen/wireframes/), skjermkrav og brukertestplan i EXPERIENCE.md) |
| 8d | Oppdatere epics, stories og sprintplan etter forenklingen | John og `bmad-sprint-planning` | Epics og stories, sprintplan, `sprint-status.yaml` | Aksel | 2026-10-07 | ✅ Ferdig (epics v3, sprintplan og `sprint-status.yaml`) |
| 9 | Bygge appen, én story om gangen | Amelia (utvikler) | Kode, tester, PR-er. Story 1.1 ferdig (PR #10). Story 1.2 ferdig (PR #18). Story 1.4 ferdig (PR #20). Story 1.10 ferdig (PR #22). Story 1.3 ferdig (PR #23). Story 1.5 ferdig (PR #24). Story 1.7 ferdig (PR #25). Story 1.8 ferdig (PR #27), 1.7b markører etter zoom (PR #28). Story 1.9 ferdig (PR #30), fullført med 1.9b og 1.9c (alder i åpen fane, tom tilstand, trykkmål, felles datalagring). Story 2.1 forklaringssiden «Slik beregner vi SnowScore» ferdig (PR #33). Story 2.2 regneeksempelet ferdig (PR #34). Story 2.3 datakilder, begrensninger og datakvalitet ferdig (PR #35). Story 2.4 kalkulatoren «Prøv selv» ferdig (PR #36), så hele Epic 2 er bygget. Retrospektiv for Epic 2 ferdig (PR #37, accepted-with-open-items, 11 tiltak). Tiltak A1–A5 og A11 ferdige (PR #38). Rød E2E på GitHub rettet (PR #39), dokumentene oppdatert etter revisjonen (PR #40). Revisjonens tre feil i dataprogrammet rettet (PR #43–#45). Tiltak A8 (toppnavigasjonen) og A7 (delt kortstil og `Formel`) fra retrospektiven ferdige (PR #46–#47). Story 3.1 filter på nysnø, vind og temperatur ferdig (PR #48). Story 3.2 filteret i nettadressen ferdig (PR #49), fullført med 3.2b: stedssidens adresse bærer søket (PR #50). Tre åpne punkter avgjort (PR #51). Story 3.3 antall treff og forslag ved null treff ferdig (PR #52), så Må ha i Epic 3 er ferdig. Story 3.5 filter på skydekke i dagslys ferdig (PR #53), før 3.4 fordi hurtigvalget trenger det. Story 3.4 hurtigvalg ferdig (PR #57). Story 3.6 filter på avstand, med knappen «Hele Norge», bygget men revertert (PR #58 merget uten godkjenning, reversert i PR #61), og merget på nytt (PR #63). Story 3.4 og 3.6 satt til `done` (PR #64 og denne). Story 3.7 filter på stedstype ferdig (PR #66). Story 3.8 nysnø siste 24 timer ferdig (bygget av Sena, synlig PR åpnet av Aksel), så hele Epic 3 er bygget. Story 4.2 beste skivindu ferdig (PR #74). Story 1.6 nye forsøk i dataprogrammet og banner for gamle data ferdig (bygget av Joseph, 2026-10-29, PR #77). Story 1.11 timesjobb og publisering bygget av Aksel (2026-10-31), endret stegvis etter at FR-30 og AD-10 ble endret, og ferdig etter måling i drift (2026-11-15). Vercel og timesjobb hvert 10. minutt merget (PR #81, 2026-11-02). Timer som starter neste kjøring, Story 1.11g, merget (PR #87). Story 2.1b logo, én forklaringslenke og slidere fra venstre merget (PR #82). Story 3.9 søk etter sted ferdig (PR #85, 2026-11-14), så hele Epic 3 er bygget. Story 1.8b destinasjonskort ferdig (PR #83, 2026-11-15). Story 1.6b rettinger etter review av 1.6 ferdig (2026-11-07). Story 3.1b ryddigere filter, steg 2 i UX-forbedringen, ferdig (2026-11-07). Story 2.5 delpoengstolper, steg 3 i UX-forbedringen, ferdig (2026-11-08). Story 1.6b, 3.1b og 2.5 merget etter godkjenning (PR #90, #92 og #94, 2026-11-08). Alle v1-stories ferdige 2026-11-15. Story 1.12 «Best akkurat nå» lagt til etter endringsforslaget 2026-11-18 og bygget samme dag. Rettinger bygges som `fix`-PR-er fram til kodefrysen 2026-11-28. | Aksel (sprint 1 og 4) | 2026-11-15 (frist var 2026-11-11) | ✅ Ferdig |
| 10 | Brukertest, sluttrapport og demo | Hele gruppen | [Avslutningsfasen](../4-Avslutningsfasen/) | Joseph og Aksel | 2026-11-25 | 🔄 Pågår: brukertesten er gjennomført ([resultater](brukertest/resultater.md)); sluttrapport og demo gjenstår |

Steg 1 og 2 ble gjort før gruppen bestemte seg for denne rekkefølgen. Derfor kommer
arkitekturen før PRD-en, og Winston går gjennom den på nytt i steg 6.

## Hvorfor denne rekkefølgen?

- **Briefen rettes først** fordi PRD-en bygger direkte på den. Feil i SnowScore-formelen ville
  ellers blitt med videre.
- **Sally kommer etter PRD-en** fordi hun trenger kravene for å designe skjermene: kart,
  stedsside, filter og forklaringsside.
- **Stories lages etter arkitektur og UX**, slik at hver story kan vise til både krav, design
  og tekniske regler.
- **Amelia bygger én story om gangen** på egen branch, med Pull Request og grønne sjekker.

## Regler for alle

- Logg promptene fra hver KI-økt i [`ai-log/prompter/`](../../ai-log/prompter/).
- Skriv et møtereferat etter hvert gruppemøte.
- Ingen kode går rett inn i `main`. Alt går via Pull Request med grønne tester.

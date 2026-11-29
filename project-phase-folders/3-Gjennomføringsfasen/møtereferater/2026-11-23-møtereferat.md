# Møtereferat — 2026-11-23

> **Ført inn 29.11 av Aksel med Claude Code.** Ifølge Aksel godkjente gruppemedlemmene alle sakene muntlig. Klokkeslettet
> og kapittelfordelingen i sluttrapporten er ikke skrevet ned.

**Til stede:** Aksel, Joseph, Kelly og Sena
**Fravær:** ingen

## Saker *(til sammen 45 min)*

1. **Avviket for SM-12 (8 min).** Kartet blir interaktivt etter rundt 5 s mot kravet på 3 s. SM-1 holder etter
   [#124](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/pull/124), som er merget 20.11. Godkjenn utkastet til
   avvik i `målinger/README.md` (frist 25.11). Hvem måler på en ekte telefon, og når?
   Beslutning: **avviket er godkjent.** På den publiserte siden 29.11 er medianen 5,8 s, og SM-1 holder (98,3 %).
   · Ansvarlig for telefonmålingen: Aksel, før 2.12.
   *Tillegg 29.11: målt 28.11 på iPhone 17 Pro, Safari og 5G, rundt 4 s. Se `målinger/README.md`.*
2. **Kartet på små telefoner (8 min).** Bare rundt 60 px av kartet er synlig over Filter-arket på 375 × 667
   ([#125](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/pull/125)). Aksel foreslår løsning 1 (kartet
   før «Best akkurat nå» på mobil), og avvik som reserve hvis den ikke er merget innen 26.11. Løsningen er bygget i
   [#127](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/pull/127) og godkjent av Joseph (291 px synlig kart).
   Beslutning: **løsning 1 er godkjent.** #125 og #127 ble merget 29.11, etter kodefrysen 28.11, med Aksels
   godkjenning. · Ansvarlig: Aksel
3. **PRD-beslutningene fra 14.11 (8 min).** Aksel tok dem alene på grunn av fristen
   ([endringsforslag](../../../project-workspace/planning-artifacts/sprint-change-proposal-2026-11-14-prd-tilbakemelding.md)).
   Ja eller nei til hver:
   1. `SnowFinder-PRD.md` er kilden til sannhet, `prd.md` er en speilkopi, og SRS-en følger PRD-en. ☒ ja ☐ nei
   2. NFR-1/SM-1: 500 ms for 95 % av endringene, målt manuelt på mobilprofilen. ☒ ja ☐ nei
   3. Nivåene 70–100 / 45–69 / 20–44 / 0–19, med ett fargetrinn per nivå. ☒ ja ☐ nei
   4. NFR-3: kravet er under tre timer, og målet er rundt én time (SM-13). ☒ ja ☐ nei
   5. En dagslystime: solen står over 0° ved timens start eller en halvtime senere. ☒ ja ☐ nei
   6. SM-3 er Må ha. Den minimale testen er minst 2 av 3, og SM-2, SM-4 og SM-16 er Bør ha. ☒ ja ☐ nei

   Beslutning: **ja til alle seks.**
4. **Status på oppgavene til Kelly og Sena (6 min).** Bare status:
   - a. **Godkjenning i etterkant av #113, #114 og #116:** gjort. Kelly godkjente alle tre 21.11 etter å ha testet
     lokalt, og godkjenningene vises på GitHub.
   - b. **D6 og tilbakepilen:** Kelly har ført inn når #113 ble merget (18.11 kl. 22.08) i `resultater.md`
     ([#129](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/pull/129), merget 22.11). Det gjenstår å slå
     det opp mot «Dato og tid» i D6s observasjonsskjema, som ikke er i repoet. Var testmaskinen oppdatert fra `main`?
   - c. **Opprydding i `issues.md`:** ikke gjort. Fila har 46 åpne punkter på `main`.
   - d. **Referatet fra 1.11:** skrevet av Joseph
     ([#128](https://github.com/IBE160-2026/G18-bikila-dymbe-gela-james/pull/128), merget 22.11).

   Status per punkt (29.11):
   - a. Gjort: Kelly godkjente #113, #114 og #116 den 21.11.
   - b. Tidspunktet for #113 står i `resultater.md` (#129). Sammenligningen med D6s observasjonsskjema er ikke ført inn.
   - c. Sena har lukket alle sju punktene i `.logs/missbikila/issues.md` (#132, 23.11). Joseph har 19 åpne punkter og
     Aksel 40.
   - d. Gjort: referatet fra 1.11 er merget (#128, 22.11).
5. **GitHub-kontoene og review (3 min).** `Missbikila` og `SenaBikila` står som collaborators, men ingen av dem er på
   lista over bidragsytere. `Kellygela1` står der. Kellys godkjenninger vises fra 21.11 (#113, #114 og #116), men
   Senas konto har ennå ingen synlig review. Hva svarer GitHub Support? Fram til kodefrysen er Joseph reviewer.
   Status (29.11): Kellys godkjenninger vises fra 21.11. `SenaBikila` merget #132 den 23.11, men har ingen synlig review.
6. **Sluttrapporten (9 min).** [Skjelettet](../../4-Avslutningsfasen/SnowFinder-Sluttrapport.md) har §1–10. Den skal ha
   med:
   - Bårds to refleksjonsspørsmål (krav som er endret uten brukersamtale, og når kompleksiteten i FR-2 ble for
     stor);
   - KI-autonomi;
   - begrensningene i overvåkingen (agenten når ikke nettsiden, og bare Aksel får varsel);
   - brukertesten (SUS 88,75, og O1–O5 som ennå ikke er ført inn).

   Beslutning: Joseph, Kelly og Sena skriver sluttrapporten. Aksel skriver ikke. · Hvem tar hvilke kapitler, og dato
   for første utkast: ikke avklart
7. **Datoer (3 min).** Kodefrys 28.11, generalprøve 1.12, levering og demo 2.12. Er de fortsatt riktige? **Ja.** #127 ble merget 29.11, dagen etter kodefrysen, med
   gruppas godkjenning av løsning 1.

## Beslutninger

- Avviket for SM-12 er godkjent (sak 1).
- Løsning 1 for kartet på små telefoner er godkjent (sak 2).
- PRD-beslutning 1–6 fra 14.11 er bekreftet (sak 3).
- Joseph, Kelly og Sena skriver sluttrapporten (sak 6).
- Datoene står: generalprøve 1.12, og levering og demo 2.12 (sak 7).

## Oppgaver til neste møte

| Oppgave | Ansvarlig | Frist |
|---|---|---|
| Sluttrapporten, med avviket for SM-12 og tallene fra 29.11 | Joseph, Kelly og Sena | 2.12 |
| Mål SM-12 på en ekte telefon | Aksel | før 2.12. Gjort 28.11 (rundt 4 s) |
| Generalprøve etter README på en ren maskin | gruppa | 1.12 |

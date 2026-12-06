---
title: 'Kreditteringen av kartet synlig på mobil'
type: 'bugfix'
created: '2026-12-06'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Under 768 px står kreditteringen «Leaflet | © Kartverket» nederst til høyre i kartet, og på forsiden
ligger den under det lukkede Filter-arket (funnet 2026-12-06 i Chromium og WebKit, se `deferred-work.md` og
`brukertest/resultater.md`). Kartverket (CC BY 4.0) krever synlig kreditering.

**Approach:** Under 768 px i kartvisningen flyttes kreditteringen til øverst til høyre i kartet, bare med CSS, så den
er synlig uten å rulle på 375 × 667 og 390 × 844 når arket er lukket. Fra 768 px er alt uendret. En E2E-test på
375 × 667 sjekker at kreditteringen er synlig og ikke dekket av arket. Aksel ba om rettingen 2026-12-06, etter
leveringen 2.12 (kodefrysen 28.11 gjaldt før levering).

</frozen-after-approval>

## Implementation Notes

- **Lisensen:** Kartverket er oppført med CC BY 4.0 i `src/components/Datakilder.tsx` og i tabellen over datakilder i
  `README.md`. CC BY krever kreditering.
- **`src/App.css`:** i blokken `@media (max-width: 767px)` for løsning 1 får `.utforsk-resultat--kart .kart .leaflet-bottom.leaflet-right`
  `top: 0; bottom: auto`. Hele hjørnet nederst til høyre flyttes med vilje. Der står bare kreditteringen, som
  Leaflet viser med `margin: 0` kant i kant med hjørnet. Zoomknappene står øverst til venstre. `KartVisning.tsx` er
  ikke endret, så det er ingen JavaScript, og `attributionControl` står der Leaflet legger den fra 768 px.
- **`tests/e2e/kart.spec.ts`:** to nye tester, på 375 × 667 og 390 × 844. De sjekker:
  - at kreditteringen er synlig og nevner «Leaflet» og «Kartverket»;
  - at den ligger innenfor kartet (venstre og høyre kant og toppen) og over toppen av Filter-arket;
  - at ingenting dekker den (trial-klikk);
  - at den ikke overlapper zoomknappene.

  En tredje test på 1280 px gjør de samme sjekkene av synlighet og dekning, og sjekker at kreditteringen står nederst
  til høyre i kartet.
- **Uten CSS-rettingen** feiler begge mobiltestene, fordi kreditteringen ligger under arket. Testen på 1280 px består.
- **Utført:** `deferred-work.md` er merket `resolved`, og funnet i `brukertest/resultater.md` sier at det er rettet.
- **Sjekker:** Full E2E kjørte lokalt med 180 av 180 grønne før funnene fra gjennomgangen ble rettet. Testene av
  kreditteringen kjørte på nytt etter rettingene, og alle tre er grønne.

## Review Triage Log

Blind Hunter (én gjennomgang, ti funn):

- **medium:** datoen var 2026-12-07 i specen og i `deferred-work.md`, men systemdatoen er 2026-12-06. Rettet.
- **false:** specen mangler seksjoner. Ruten `oneshot` sletter dem med vilje (step-02). Triageloggen legges til når
  specen fullføres, slik som her.
- **low:** notatene stemte ikke med testene, og venstre kant ble ikke sjekket. Notatene er rettet, og
  `box.x >= mapBox.x` er lagt til.
- **medium:** `brukertest/resultater.md` sa fortsatt «utsatt». Rettet, med lenke til specen.
- **medium:** AI-loggen manglet. Lagt til i samme PR.
- **low:** fremdriftsplanen nevnte ikke rettingen etter leveringen. Én linje er lagt til.
- **low:** selektoren flytter hele hjørnet. Det er med vilje, og CSS-kommentaren sier det nå.
- **low:** ingen sjekk av overlapp med zoomknappene. Sjekken er lagt til. Den åpne arkstilstanden dekker kartet med
  vilje, så den testes ikke.
- **low:** testen på 1280 px sjekket mindre. Den har nå de samme sjekkene av synlighet, tekst og dekning.
- **low:** lisensen sto uten kilde. Kilden står nå i notatene (`Datakilder.tsx` og README).

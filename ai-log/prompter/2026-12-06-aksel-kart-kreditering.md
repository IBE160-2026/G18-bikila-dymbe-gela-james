# 2026-12-06: kreditteringen av kartet synlig på mobil

**Hvem:** Aksel
**Verktøy / agent:** Claude Code (Opus 5.5), `bmad-build` (oneshot) med en uavhengig gjennomgang (Blind Hunter)
**Fase:** Avslutning (etter leveringen)
**Resultat:**
- Under 768 px står «Leaflet | © Kartverket» øverst til høyre i kartet, ikke under Filter-arket (CSS i `src/App.css`).
- Nye E2E-tester i `kart.spec.ts` (375 × 667, 390 × 844 og 1280 px). Uten rettingen feiler mobiltestene.
- Gjennomgangen ga ti funn: ett var falskt, og ni ble rettet (se Review Triage Log i specen).

## Prompter

### 1
> hvilke karrakter ligger oppgaven på nå?

### 2
> rett krediteringen av kartet

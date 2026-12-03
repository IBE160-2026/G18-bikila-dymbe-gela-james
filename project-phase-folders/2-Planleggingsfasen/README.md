# 2 — Planleggingsfasen

Formål: oversette produktbrief til konkrete krav, arkitektur og en gjennomførbar plan.

## Innhold

- **[`SnowFinder-PRD.md`](SnowFinder-PRD.md)** — produktkravdokument og kilden til sannhet for kravene: 33 funksjonelle
  krav (FR-1–FR-33, flere merket «Ikke i v1»), ikke-funksjonelle krav, målgruppe og suksessmål
- **[`SnowFinder-PRD-og-SRS.html`](SnowFinder-PRD-og-SRS.html)** — PRD og SRS (ISO/IEC/IEEE 29148) i ett
  dokument (last ned og åpne i en nettleser). `SnowFinder-PRD.md` gjelder ved avvik
- **[`SnowFinder-Arkitektur.md`](SnowFinder-Arkitektur.md)** — arkitekturspine: designparadigme,
  bindende regler (AD-1–AD-12), teknologivalg med versjoner, og repo-mappestruktur for
  React/TypeScript/Vite-frontend, et Node-dataprogram som publiserer én JSON-fil (ingen database), datapipeline mot
  MET/NVE/Kartverket/OpenStreetMap og SnowScore-beregning
- **[`SnowFinder-DESIGN.md`](SnowFinder-DESIGN.md)** og
  **[`SnowFinder-EXPERIENCE.md`](SnowFinder-EXPERIENCE.md)** — hvordan appen ser ut (farger,
  typografi, komponenter) og hvordan den oppfører seg (skjermer, tilstander, brukerflyter)
- **[`SnowFinder-Epics-og-Stories.md`](SnowFinder-Epics-og-Stories.md)** — 5 epics og 36
  stories, organisert etter brukerverdi
- **[`fremdriftsplan.md`](../3-Gjennomføringsfasen/fremdriftsplan.md)** (flyttet til
  `3-Gjennomføringsfasen/` 2026-10-25) — stegene fra brief til ferdig app, hvilken BMad-agent
  som brukes i hvert steg, og hvor vi er nå
- **[`sprintplan.md`](sprintplan.md)** — readiness-sjekk, fire sprinter og hva gruppa må sette
  opp før sprint 2
- **[`milepæler.md`](milepæler.md)** — fasemilepæler (F1–F5) og produktmilepæler (1–6) med dato,
  og om datoen er nådd, vedtatt eller et forslag (status og tidslinje står i fremdriftsplanen,
  og aktivitetene som fører fram til milepælene i
  [aktivitetslisten](../3-Gjennomføringsfasen/aktivitetsdiagram.md#aktivitetsliste))
- **[`wireframes/`](wireframes/)** — designskisser i Excalidraw fra steg 8c (2026-10-28). De viser ikke den
  ferdige løsningen
- **Testplan** — ble ikke laget som eget dokument. Teststrategien står i [`AGENTS.md`](../../AGENTS.md),
  brukertestplanen i [EXPERIENCE.md](SnowFinder-EXPERIENCE.md#brukertestplan-steg-8c-2026-10-28), og testene er
  beskrevet i [README](../../README.md#testing)

## Forrige / neste steg

Bygger videre på [`1-Oppstartsfasen/`](../1-Oppstartsfasen/). Når planen er klar, styres
utviklingen i [`3-Gjennomføringsfasen/`](../3-Gjennomføringsfasen/).

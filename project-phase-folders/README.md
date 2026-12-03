# Dokumentasjon for SnowFinder (G18, IBE160)

Her ligger gruppens dokumentasjon av **SnowFinder**, ordnet etter de fire fasene i prosjektmodellen i
IBE160: oppstart, planlegging, gjennomføring og avslutning. Hva SnowFinder er og hvordan den kjøres, står i
[README for repoet](../README.md).

**Hva som gjelder:** Dokumentene i `project-phase-folders/` gjelder. Ved avvik mellom kravdokumentene gjelder
[`SnowFinder-PRD.md`](2-Planleggingsfasen/SnowFinder-PRD.md). Krav som er tatt ut, er ikke slettet, men merket
«Ikke i v1», så det går an å se hvordan planen utviklet seg.

## Prosjektoversikt og krav

| Dokument | Innhold |
|---|---|
| [Produktbrief](1-Oppstartsfasen/SnowFinder-Produktbrief.md) | Problemet, målgruppene, løsningen, SnowScore-formelen med regneeksempel, datakilder og risiko |
| [Faglærers tilbakemelding på produktbriefen](1-Oppstartsfasen/tilbakemelding-product-brief.md) | Rådet om å holde v1 enkel. Forklarer hvorfor kontoer, snøvarsel og database er «Ikke i v1» |
| [PRD](2-Planleggingsfasen/SnowFinder-PRD.md) | **Kravene som gjelder:** funksjonelle krav (FR), ikke-funksjonelle krav (NFR), MVP-omfang og suksessmål (SM) |
| [PRD og SRS (HTML)](2-Planleggingsfasen/SnowFinder-PRD-og-SRS.html) | PRD og SRS etter ISO/IEC/IEEE 29148 i ett dokument. Last ned og åpne i en nettleser. PRD-en gjelder ved avvik |
| [Epics og stories](2-Planleggingsfasen/SnowFinder-Epics-og-Stories.md) | Kravene delt opp i epics og stories med akseptkriterier (Given/When/Then) |

## Design og arkitektur

| Dokument | Innhold |
|---|---|
| [Arkitektur](2-Planleggingsfasen/SnowFinder-Arkitektur.md) | Bindende arkitekturbeslutninger (AD-1–AD-12), teknologivalg og mappestruktur. Skrevet på engelsk |
| [DESIGN](2-Planleggingsfasen/SnowFinder-DESIGN.md) | Hvordan appen ser ut: farger, typografi og komponenter |
| [EXPERIENCE](2-Planleggingsfasen/SnowFinder-EXPERIENCE.md) | Hvordan appen oppfører seg: skjermer, tilstander, brukerflyter, kursets skjermkrav og brukertestplanen |
| [Wireframes](2-Planleggingsfasen/wireframes/) | Designskisser i Excalidraw fra 2026-10-28 (steg 8c). Historiske: de viser ikke den ferdige løsningen |
| [Dataordbok](../shared/contracts/data-dictionary.md) | Feltene i datafila og i svarene fra MET og NVE |

## Planlegging og gjennomføring

| Dokument | Innhold |
|---|---|
| [Fremdriftsplan](3-Gjennomføringsfasen/fremdriftsplan.md) | **Status nå** («Hvor er vi nå?»), tidslinjen og stegene fra brief til levering |
| [Milepæler](2-Planleggingsfasen/milepæler.md) | Datoene for fase- og produktmilepælene, og om de er nådd, vedtatt eller bare foreslått |
| [Sprintplan](2-Planleggingsfasen/sprintplan.md) | Readiness-sjekken, sprintene og avvik fra rekkefølgen |
| [Aktivitetsdiagram](3-Gjennomføringsfasen/aktivitetsdiagram.md) | Arbeidsflyten fram til levering og aktivitetslisten med ansvarlig og frist |
| [Møtereferater](3-Gjennomføringsfasen/møtereferater/) | Ett referat per gruppemøte |
| [Endringsforslag](../project-workspace/planning-artifacts/) | `sprint-change-proposal-*.md`: hver endring i krav eller omfang, med begrunnelse |
| [Story-specs og kodegjennomganger](../project-workspace/implementation-artifacts/) | `spec-*.md` per story, med «Review Triage Log» over funnene fra KI-gjennomgangen |
| [Utsatte funn](../project-workspace/implementation-artifacts/deferred-work.md) | Funn fra kodegjennomganger som ble utsatt, og hvordan de senere ble løst |
| [Retrospektiv for Epic 2](../project-workspace/implementation-artifacts/epic-2-retro-2026-10-09.md) | Hva som fungerte og hva som ble endret etter Epic 2 |

## Testing og brukertesting

| Dokument | Innhold |
|---|---|
| [Brukertest: resultater](3-Gjennomføringsfasen/brukertest/resultater.md) | SUS og fritekst fra seks deltakere, og den metodiske begrensningen (O1–O5 ble ikke registrert) |
| [Brukertest: materiell](3-Gjennomføringsfasen/brukertest/) | Testmanus, observasjonsskjema og spørreskjema |
| [Målinger av ytelse](4-Avslutningsfasen/målinger/README.md) | SM-1 og SM-12: metode, rådata, resultater og avviket for SM-12 |
| Automatiske tester | Fasittabeller i [`tests/golden/`](../tests/golden/), kontraktstester i [`tests/contract/`](../tests/contract/) og E2E i [`tests/e2e/`](../tests/e2e/). Se [Testing i README](../README.md#testing) |

## Resultater og sluttrapport

| Dokument | Innhold |
|---|---|
| [Sluttrapport](4-Avslutningsfasen/SnowFinder-Sluttrapport.md) | Mål, resultat mot suksessmålene, brukertest, avvik og refleksjon. **Under arbeid:** fila er et skjelett der noen deler er ferdige, og den skal være ferdig etter leveringen 2026-12-02 |

## KI-bruk

| Dokument | Innhold |
|---|---|
| [KI-logg](../ai-log/logg.md) | Én rad per vesentlig KI-økt: hvem, verktøy, oppgave, endrede eller avviste forslag og hvem som godkjente |
| [Prompter](../ai-log/prompter/) | Promptene ordrett, én fil per økt |
| [AGENTS.md](../AGENTS.md) | Reglene KI-agentene følger i repoet |

## `project-phase-folders/` og `project-workspace/`

- **`project-phase-folders/`** (denne mappen) er gruppens dokumentasjon, og den gjelder.
- **`project-workspace/`** er arbeidsmappen til BMad-verktøyet. `planning-artifacts/` har utkastene bak
  produktbriefen, PRD-en, UX og arkitekturen, som holdes like med kopiene her, i tillegg til endringsforslagene.
  `implementation-artifacts/` har story-specs, epic-kontekst og
  [`sprint-status.yaml`](../project-workspace/implementation-artifacts/sprint-status.yaml).
- **Koden** ligger i repo-roten. Se [mappestrukturen i README](../README.md#mappestruktur).

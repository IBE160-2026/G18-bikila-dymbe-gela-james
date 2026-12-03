# 2026-12-03 – Kelly – README som forside og dokumentasjonsoversikt

Verktøy: Claude Code (Opus 5.5), uten BMad-agent.

## Prompter (ordrett)

1. rydd opp i mappestrukturen i github, gjør den mer oversiktlig
2. (Lang prompt limt inn: forbedre dokumentasjon, navigasjon og presentasjon av repoet på GitHub. README som
   forside med innledning, lenke til løsningen, leserveiledning, innholdsfortegnelse, funksjoner, SnowScore,
   teknologi og datakilder, lokalt oppsett, testing, mappestruktur, status og gruppe. Dokumentasjonsoversikt,
   varsom mappestruktur, bare etterprøvbart innhold, kontroll av lenker, ingen commit, push eller deploy, og
   ingen endringer i kode, konfigurasjon eller AGENTS.md.)

## Resultat

- `README.md` skrevet om som forside. De detaljerte tekniske avsnittene er beholdt ordrett under «Utvikling i
  detalj», og funksjonsbeskrivelsen ligger i en sammenleggbar blokk.
- Skjermbildet `målinger/kart-375-etter.png` (ekte skjermbilde fra 20.11) brukes som hovedbilde.
- `project-phase-folders/README.md` er inngangen til dokumentasjonen, med hva som gjelder og hva som er historisk.
  Ingen ny `docs/`-mappe, fordi mappen fantes allerede.
- Utdaterte datoer, versjonsnummer og lovede dokumenter som ikke finnes, er rettet i README-ene i fasemappene.
- Ingen filer er flyttet. Lenker og ankere er sjekket med et skript, og README er gjengitt med GitHubs Markdown-API.
- Ikke committet, etter ønske.

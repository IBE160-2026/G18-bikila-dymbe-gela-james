# 2026-12-03 – Kelly – README som forside og dokumentasjonsoversikt

Verktøy: Claude Code (Opus 5.5), uten BMad-agent.

## Prompter (ordrett)

1. rydd opp i mappestrukturen i github, gjør den mer oversiktlig
2. (Lang prompt limt inn: forbedre dokumentasjon, navigasjon og presentasjon av repoet på GitHub. README som
   forside med innledning, lenke til løsningen, leserveiledning, innholdsfortegnelse, funksjoner, SnowScore,
   teknologi og datakilder, lokalt oppsett, testing, mappestruktur, status og gruppe. Dokumentasjonsoversikt,
   varsom mappestruktur, bare etterprøvbart innhold, kontroll av lenker, ingen commit, push eller deploy, og
   ingen endringer i kode, konfigurasjon eller AGENTS.md.)
3. hvordan ser jeg igjennom dette
4. push og committte til git
5. er ingenting av det jeg har gjort her inne loggført?
6. ja, gjør det

Prompter fra samme økt, før README-oppgaven (oppfølging av PR #131):

- hvor er vi nå (og «hvor er vi»)
- 3 (svar på spørsmålet om hva som skulle skje med #131: la den ligge)
- bytt til main

Oppfølging 2026-12-09:

7. jeg sier ifra til aksel om at det må merges. er det både 138 og 131?
8. bytt til main
9. hvor er vi nå
10. vil du sende meg link til PR #131 i github
11. git pull
12. ja, sammenlign #138 med det Aksel har gjort
13. ja, gjør det

## Resultat

- `README.md` skrevet om som forside. De detaljerte tekniske avsnittene er beholdt ordrett under «Utvikling i
  detalj», og funksjonsbeskrivelsen ligger i en sammenleggbar blokk.
- Skjermbildet `målinger/kart-375-etter.png` (ekte skjermbilde fra 20.11) brukes som hovedbilde.
- `project-phase-folders/README.md` er inngangen til dokumentasjonen, med hva som gjelder og hva som er historisk.
  Ingen ny `docs/`-mappe, fordi mappen fantes allerede.
- Utdaterte datoer, versjonsnummer og lovede dokumenter som ikke finnes, er rettet i README-ene i fasemappene.
- Ingen filer er flyttet. Lenker og ankere er sjekket med et skript, og README er gjengitt med GitHubs Markdown-API.
- Committet, pushet og levert som PR #138 etter ønske. Loggene fra økten er gjort komplette.
- 2026-12-09: Aksel hadde skrevet om README og mappeoversikten i #140 og #141, og det dekket det meste av #138. #138 ble lukket. Bare rettingene i README-ene for fase 1 og fase 2, som ikke var dekket, og loggene ble levert i en ny PR.

# 2026-12-06: test av den publiserte siden i Chromium og Safari-motoren

**Hvem:** Aksel
**Verktøy / agent:** Claude Code (Opus 5.5) med Playwright CLI 0.1.25
**Fase:** Avslutning
**Resultat:**
- Skillen `playwright-cli` er installert globalt (`~/.claude/skills`), ikke i repoet, etter regelen om `.claude/skills/` i AGENTS.md.
- Den publiserte siden besto gjennomgangen (forside, søk, stedsside, slidere, hurtigvalg, liste og tilbake, delt lenke, forklaringssiden) i Chromium og WebKit 27.2, på mobil og skrivebord.
- Funn: kreditteringen «Leaflet | © Kartverket» ligger under Filter-arket på mobil. Utsatt til `deferred-work.md` fordi kodefrysen gjelder.
- `brukertest/resultater.md` har fått avsnittet «Kontroll av den publiserte siden, 6.12».

## Prompter

### 1
> playwright-cli install --skills

### 2
> est nettsiden med Playwright CLI

### 3
> test

### 4
> ja test på safari også

### 5
> ja lag docks pr

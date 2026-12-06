# 2026-12-06: README og mappeoversikt gjort tydeligere for sensor

**Hvem:** Aksel
**Verktøy / agent:** Claude Code (Opus 5.5)
**Fase:** Avslutning
**Resultat:**
- README i repo-roten har fått en ny topp: logo, kort intro, statusmerker for CI, E2E og Data, lenker
  og et skjermbilde. Den har også en tabell «For sensor», funksjonene, «Kom i gang», en arkitekturskisse
  (Mermaid), mappestrukturen, teknologi, kvalitetssikring, arbeidsmåte og KI-bruk, gruppe og datakilder
  med lisenser.
- De detaljerte delene om bruk og drift står uendret, men i sammenleggbare seksjoner.
- Tre skjermbilder av den publiserte siden er lagt i `project-phase-folders/assets/`.
- README-ene i `project-phase-folders/`, `assets/`, `3-Gjennomføringsfasen/` og `4-Avslutningsfasen/`
  er oppdatert, slik at de ikke lenger sier «kommer etter hvert» eller viser gamle datoer.

## Prompter

### 1
> Kan du få github oversikten og inntroen til å se skikkelig profisjonell ut slik at det blir lett for sensor å finne mappestruktur osv. Kan introen på snowfinder i github gjøres enda bedre og tydliger ei git

### 2
> hva tenker du om Readme teksten? er den profisjonell og god?

### 3
> ja 1,3, 4

Claude foreslo fire forbedringer. Aksel valgte nr. 1, en resultattabell øverst; nr. 3, å fjerne «Data»-merket som kan bli rødt ved én feilet timeskjøring; og nr. 4, å skrive to setninger enklere. Nr. 2, roller per gruppemedlem, venter på at Aksel oppgir rollene.

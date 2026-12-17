# Lara JV digital · Portfolio & App Studio

Persönliches Webportfolio und Sammlung interaktiver Webanwendungen.

## Websites und Anwendungen

- [Portfolio](https://larajacqueline-volkmer.github.io/)
- [Digitales Portfolio](https://larajacqueline-volkmer.github.io/lara-jv-digital/) · statische Kopie der ChatGPT-Site
- [App Studio](https://larajacqueline-volkmer.github.io/studio-apps/) · 15 Anwendungen
- [App-Verzeichnis](./studio-apps/README.md) und [dokumentierter Teststand](./studio-apps/STATUS.md)

- [LJV Development Center](https://larajacqueline-volkmer.github.io/development-center/) · Projektübersicht, Teststand und lokale Prüfliste

## Weitere Repositories

- [Memoria](https://github.com/larajacqueline-volkmer/memoria-by-ljv)
- [Neon Block Jump](https://github.com/larajacqueline-volkmer/neon-block-jump-by-ljv)
- [MindBridge](https://github.com/larajacqueline-volkmer/mindbridge-website)
- [Lebenslauf LJV](https://github.com/larajacqueline-volkmer/LebenslaufLJV)

## Lokal starten

Die statischen Seiten benötigen keinen Build-Schritt. Repository klonen und über einen lokalen HTTP-Server bereitstellen (z. B. VS Code Live Server). Service Worker benötigen HTTPS oder localhost. Der direkte Aufruf über `file://` ist für PWA-Tests ungeeignet.

## Qualitätssicherung

Der [Browser-Test](./studio-apps/checks/browser.py) enthält Prüfungen für 15 Apps und das Development Center. Der Lauf vom 15. Dezember 2026 bestätigte 13 von 15 App-Hauptfunktionen; Brutto-Rechner und Brain App scheiterten. Der erneute Test nach den QA-Änderungen steht aus. Die Live-Verfügbarkeit und weitere Funktionen sind gesondert zu prüfen. Einige Apps verwenden lokale Speicherung statt Cloud-Synchronisierung.

## Eigenständige App-Repositories

- [pianoflow-ai](https://github.com/larajacqueline-volkmer/pianoflow-ai) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/pianoflow/)
- [chess-strategic-by-ljv](https://github.com/larajacqueline-volkmer/chess-strategic-by-ljv) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/chess-strategic/)
- [portal-run-by-ljv](https://github.com/larajacqueline-volkmer/portal-run-by-ljv) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/portal-run/)
- [mindmap-studio](https://github.com/larajacqueline-volkmer/mindmap-studio) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/mindmap/)
- [vicara](https://github.com/larajacqueline-volkmer/vicara) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/vocara/)
- [studytown-3d](https://github.com/larajacqueline-volkmer/studytown-3d) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/studytown3d/)
- [flow-focus-timer](https://github.com/larajacqueline-volkmer/flow-focus-timer) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/focus-timer/)
- [vocabit](https://github.com/larajacqueline-volkmer/vocabit) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/vocabit/)
- [block-adventure](https://github.com/larajacqueline-volkmer/block-adventure) · [Live-Demo](https://larajacqueline-volkmer.github.io/studio-apps/block-adventure/)

Der Abgleich vom 17. Dezember 2026 ergab 120 von 127 identischen Dateien; sieben Dateien weichen ab. Die Synchronisierung wird in separaten QA-Branches geprüft. Das zentrale App Studio bleibt die veröffentlichte Referenz; Änderungen an den Kopien müssen bewusst abgeglichen werden.

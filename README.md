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

Der [Browser-Test](./studio-apps/checks/browser.py) deckt neun App-Hauptfunktionen ab. Die Live-Verfügbarkeit und weitere Funktionen sind gesondert zu prüfen. Einige Apps verwenden lokale Speicherung statt Cloud-Synchronisierung.

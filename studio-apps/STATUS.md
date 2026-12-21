# Projektprüfung vom 22. November 2026

Sechs App-Kopien wurden aus vorhandenen Quellen zusammengestellt. Alle sechs bestanden den mobilen Chromium-Test mit 390 × 844 Pixeln, Offline-Neuladen nach dem Erstaufruf und PNG-Iconprüfung. Das prüft die genannten Hauptfunktionen. Eine vollständige Prüfung aller Menüs und Sonderfälle steht aus.

| Projekt | Geprüfte Hauptfunktion | Quellen und Änderungen |
| --- | --- | --- |
| Memoria | Demo-Deck, Antwort zeigen, Bewertung und XP | Core-Full-Oberfläche, Plus-Full-Lernlogik, separates Iconpaket. Syntaxfehler behoben. PDF-Seite auf lokale Browser-Vorschau begrenzt. |
| PianoFlow AI | Demo-Wiedergabe, Fortschritt, Pause | Functional GitHub Final. Bild komprimiert und PNG-App-Icons ergänzt. |
| Chess Strategic | Zweispielermodus, e2–e4, Rücknahme | Mockup Board Final V2. Mobile Steuerung und Scrollverhalten korrigiert. |
| Portal Run | Spielstart, Punkte, Touch-Steuerung | Vier bytegleiche HTML-Sicherungen. Bilder ausgelagert und komprimiert. |
| Mindmap Studio | Knoten erstellen, umbenennen, speichern, neu laden, Undo | Canvas-Logik aus LocalAccounts-Paket und Gestaltung aus Cloud-Pro-Paket. Neue lokale Minimaloberfläche mit Touch-Steuerung. |
| Vicara | Wort hinzufügen, Lernkarte umdrehen | vicara_project-Sicherung. Eingaben in HTML-Ausgaben zusätzlich maskiert. |

## Umfang der Bestandsaufnahme

Die Google-Drive-Verzeichnisaufnahme erfasste 4.225 Ordner und 56.009 Einträge. Der Filter lieferte 1.154 mögliche Code-/Archivdateien. Diese Zahlen bezeichnen Dateien und Verzeichnisse. Der Quelltext aller Kandidaten wurde noch nicht vollständig untersucht.

Lokal wurden 25 Dateien aus der ersten Auswahl anhand von SHA-256 geprüft. Darin sind 20 verschiedene Inhalte enthalten, einschließlich eines Datenexports. Hinzu kommen vier identische Portal-Run-Dateien und zwei ergänzende PianoFlow-/Schacharchive. Damit wurden 31 Quelldateien mit 23 unterschiedlichen Inhalten geprüft. Zusätzliche Quellordner und Archive können weitere Versionen enthalten.

In diesen Inhalten sind mindestens neun eigenständige Projektfamilien belegt. Sechs wurden veröffentlicht. Weitere drei sind Brain/Notizen, StudyTown3D und Portfolio-Lara. Bei ihnen fehlen in diesem Durchlauf die vollständigen Laufzeit-, Funktions- und Abhängigkeitsprüfungen. Eine genaue Restdauer wurde nicht ermittelt.

In OneDrive wurde GECODED erreichbar bestätigt. Die erste Liste umfasst 200 Einträge und ist begrenzt. Die vorherigen Gesamtabfragen über Composio endeten mit Timeouts. Namen deuten auf zusätzliche Projekte wie Focus Timer, AI Study Quiz, Snake und BlockAdventure hin. Ihre Eigenständigkeit und Versionen sind noch durch Inhaltsvergleich zu prüfen.

Eine abschließende Gesamtzahl aller Coding-Projekte über beide Speicher ist offen.

## Veröffentlichung und Abgrenzungen

Die sechs Apps liegen gemeinsam unter studio-apps im bestehenden Portfolio-Repository. Diese Ablage wurde für die gemeinsame Übersicht gewählt. Jede App hat ein eigenes Manifest, einen auf ihren Pfad begrenzten Service Worker und eine README.

Mindmap Studio verwendet lokale Speicherung. Die umfangreichen Account-/Cloud-Erweiterungen der Quelle wurden nicht in diese neue App-Kopie übernommen. Memoria verwendet beim PDF-Öffnen den Viewer des Browsers. OCR und PDF-Zusammenfassung sind in dieser Kopie offen. Für beide Projekte gelten diese bewusst gewählten Minimalumfänge.

Die Originalquellen in Google Drive und OneDrive wurden durch diesen Auftrag ausschließlich gelesen.

## Ergänzung StudyTown 3D

StudyTown 3D wurde als siebte App ergänzt. Der mobile Chromium-Test prüfte den Start der WebGL-Szene, die Modulauswahl, Speichern und Wiederladen von Notizen sowie Checklisten und den Offline-Start. Der vollständige Testlauf für alle sieben Apps war erfolgreich.

Die Kamera-Initialisierung und defekten Bibliotheksverweise der Vorlage wurden korrigiert. Bibliotheken werden lokal geladen. Eine zusätzliche Modulauswahl macht Gebäude auf kleinen Displays erreichbar. Avatar-Platzhalter wurden durch einfache selbst erstellte Symbole ersetzt. Die App startet mit unbestätigten Modulfortschritten. Die älteren Modulnamen der Quelle müssen mit der aktuellen Prüfungsordnung abgeglichen werden.

Chess fängt nun beschädigte gespeicherte Listen ab. Piano pausiert bei Wechsel der App in den Hintergrund.

Ein eigenständiges AI-Chatbot-Projekt konnte aus den bisherigen Suchtreffern nicht eindeutig bestimmt werden. Ein Dateiname oder Projektlink wird für die Zuordnung benötigt. Die Brain App ist laut ihren Quelldaten ein lokaler Wissensbereich und wurde nicht als Chatbot veröffentlicht.


## Aktualisierung vom 9. Dezember 2026

15 App-Einstiegsseiten sind im Hauptbranch vorhanden. Der [Browser-Testlauf](https://github.com/larajacqueline-volkmer/larajacqueline-volkmer.github.io/actions/runs/48388334776) meldet PASS für PianoFlow, Chess Strategic, Portal Run, Memoria, Vicara, Mindmap, StudyTown 3D, Focus Timer und Vocabit. Ein vorheriger Schach-Touch-Test scheiterte mit Timeout. Die sechs weiteren Apps haben noch keine bestätigten Hauptfunktionstests. Das [Pages-Deployment](https://github.com/larajacqueline-volkmer/larajacqueline-volkmer.github.io/actions/runs/48388333118) war erfolgreich. Ein erneuter direkter Live-Abruf von App Studio und beiden Portfolio-Versionen war nicht möglich.

Die Code-Suche fand in Google Drive und OneDrive weitere Kandidaten zu vorhandenen Projektfamilien. Namens- und Größenübereinstimmungen sind kein Beweis identischer Inhalte; es wurde nichts gelöscht oder durch ungeprüfte Archive ersetzt. Private Cloud-Pfade werden nicht veröffentlicht. Das [Development Center](../development-center/) hält den dokumentierten Status und eine lokale persönliche Prüfliste getrennt.


## Repository-Abgleich und QA-Erweiterung · 9. Dezember 2026

Neun eigenständige App-Repositories wurden mit insgesamt 127 identischen Git-Blobs abgeglichen. Der letzte bestätigte [Pages-Lauf](https://github.com/larajacqueline-volkmer/larajacqueline-volkmer.github.io/actions/runs/48389317895) und [Browser-Lauf](https://github.com/larajacqueline-volkmer/larajacqueline-volkmer.github.io/actions/runs/48389319002) waren erfolgreich. Die Browser-Suite wird um Snake, Brutto-Rechner, Block Adventure, Studienübersicht, Brain App, Farmspiel und Development Center erweitert. Die neuen Tests sind noch nicht als bestanden bestätigt. Die verbleibenden sieben Repository-Erstellungen waren zuvor durch ein GitHub Secondary Rate Limit blockiert. Cloud-Fundstellen wurden nur anhand der Metadaten gesichtet; Originale wurden nicht verändert.

## Audit vom 17. Dezember 2026

Der jüngste [Browser-Lauf vom 15. Dezember](https://github.com/larajacqueline-volkmer/larajacqueline-volkmer.github.io/actions/runs/49463415617) meldete 13 von 15 App-Hauptfunktionstests als PASS; Brutto-Rechner und Brain App scheiterten. Das Development Center bestand. Pages-Deployment war erfolgreich. Der QA-Branch enthält einen responsiven Fix für die Brain-App-Toolbar und präzisere numerische Rechner-Regressionstests. Ein neuer grüner CI-Lauf ist vor dem Merge erforderlich.

Der aktuelle Abgleich ergab 120 identische und 7 abweichende Dateien von 127 in neun Einzelrepositories. Die Studio-Fassung enthält neuere Änderungen bei PianoFlow, Chess und StudyTown sowie einen Unterstützungslink im Focus Timer. Memoria ist eine separate abweichende Fassung und muss funktional verglichen werden. Main-Branches sind bis zum Review nicht geändert.


## Aktualisierung vom 21. Dezember 2026

Die auf dieser Seite genannte Fehlermeldung zu Brutto-Rechner und Brain App beschreibt einen älteren Testlauf. Die Korrekturen aus dem QA-Branch sind inzwischen im Hauptbranch. Der [Browser-Lauf vom 21. Dezember](https://github.com/larajacqueline-volkmer/larajacqueline-volkmer.github.io/actions/runs/50520066733) war erfolgreich. Die Testdatei prüft die Hauptfunktionen aller 15 Studio-Apps und das Development Center. Ein erfolgreicher Hauptfunktionstest ersetzt keine vollständige Prüfung aller Menüs und Sonderfälle.

Die Portfolio-Startseite zeigt jetzt drei ausgewählte Projekte. Für MindBridge gibt es eine Fallstudie. StudyTown kennzeichnet die älteren Modulnamen sichtbar als Beispieldaten; Memoria bezeichnet seine PDF-Funktion ausdrücklich als lokale Vorschau ohne automatische Lernkartenerstellung.

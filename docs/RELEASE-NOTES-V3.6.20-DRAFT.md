# Weather Station Premium · V3.6.20 FINAL
Originalentwicklung und ursprünglicher Urheber: Christian Köhler.
Lokale Wetterdaten. Intelligente Auswertung. Präzise Instrumente.

Gepinnter Quellstand: `a21dc68b67102630f224307cdc67f9c0b5a88562`.

## Highlights gegenüber V3.5.6
- Einrichtungsassistent: technische Diagnose, priorisierte Wetterstationsauswahl, sichtbare Geräteauswahl, korrekte Zuordnungsherkunft, lesbare Auswahllisten, semantische Innenklima-Filter und automatisch berechneter Innentaupunkt mit manueller Alternative.
- Blitzortung: Zählereinheit ↯, gemeinsame standortbezogene Zuordnung mit manueller Einzeländerung, korrekter Bereitschaftsstatus bei noch unbekannter Entfernung/Azimut. Keine amtliche Warnfunktion.
- Kompass: eisblaue Spitze bei schwachem Wind, Bernstein-Stufe, Richtungsschwankungen mit nachglühendem Streubogen, Böen-Flattern und zeitstabile Federbewegung.
- Wetterkarussell: frei drehbar mit sanftem Einrasten, auch wenn alle Zustände sichtbar sind; korrigierter Schwung und stabilisiertes Verhalten bei zwei Zuständen.
- Premium-Instrumente: Gold-Lockup, Sonne-/Mond-Embleme, einheitliche goldene Chevrons, Glas-Instrumente optional, Außenklima-Spektrum in Edelstahl und Bronze mit wählbaren Platin-Markern, kompaktere Kacheln und verbesserte Historienansichten.
- Wind-Kachel und Wetterglas stabilisieren kleine Layoutänderungen; Detailstatistik kompakter, Verlauf optional vergrößerbar; WebKit-Chevron-Fix bei initial noch nicht vermessener Ansicht.
- Mondfenster im Master öffnet nach oben, sofern Platz vorhanden. Bestehende Wetter-/Astronomieeffekte bleiben erhalten.

## Installation und Aktualisierung
HACS Custom Repository https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation, Kategorie Integration. Vor Update HA-Backup inkl. Datenbank. Freigegebene Version installieren, HA neu starten. Bestehende Integration und Zuordnungen behalten; kein PKG, keine manuelle Ressourcenregistrierung, kein Löschen der Registry/Recorder. Home Assistant 2026.9.0 ist die geprüfte Mindestbasis des nativen Testharness. Reale PROD-Aktualisierung und Downgrade wurden nicht separat abgenommen.

## Grenzen und Qualitätssicherung
- DWD/SWIS/SWSMOS: Machbarkeitsprüfung; keine aktive Datenanbindung in diesem Release.
- Regionale Wetterdaten sind keine lokale Messung; AIE-Risikohinweise keine amtlichen Warnungen.
- [DEV-CI 48436385334](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/48436385334): 24/24 Gruppen, Preservation-Gate, HA 16/16, Chromium 777 und WebKit 776 Einzelprüfungen, Node und Offline-Demo bestanden. [Transfer 48490765616](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/48490765616) und [isolierte Kandidatenprüfung 48490771640](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/48490771640) bestanden.
- [Erweiterte FINAL-QA 48537200011](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/48537200011): 13/13 Gruppen, 1.553/1.553 Browserprüfungen, Offline-Demo in beiden Engines bestanden. Frühere WebKit-Auffälligkeiten (48491410342, 48505696171) transparent dokumentiert; A/B-Diagnose 48530841150 zeigte denselben sporadischen Sonnenlabel-Fehler auch im Original-DEV, FINAL 3/3 bestanden. Nach Angleichung der Testumgebung vollständiger Lauf erfolgreich; Einzelursache nicht abschließend bewiesen. Keine Produktcodeänderung.
- Betreiber bestätigt fehlerfreien Betrieb der installierten V3.6.20 DEV und gezielte reale Geräte-Testliste 9/9 (iPad/Android). Simulierte Tests und reale Geräteabnahme bleiben getrennt. Master-Luftfeuchteprüfung ist nicht gleichbedeutend mit synthetischem Clean-DOM-Klick.
- Gemeinschaftslizenz, Urheber- und Drittanbieterhinweise unverändert; Neue Marken- und Astronomie-Embleme sind in den Quellarchiven als vom Projektinhaber bereitgestellte Originale dokumentiert. HACS Custom Repository ist nicht offizieller Standardkatalog.

## Stabilisierung V3.6.18–V3.6.20
- Chevron zum Vergrößern des Verlaufs bleibt bei asynchronem Datenempfang und Zeitraumwechsel bestehen; getrennt vom neu gezeichneten Verlaufsmarkup.
- Detailstatistik berücksichtigt sichtbare Zellen anhand des berechneten Stils; reagiert selbstständig auf verspätete Verlaufs- und Statistikdaten. Einzeilige Darstellung bei ausreichend Platz, auch unter WebKit.
- Karussell-Ruheprüfung misst nach dem Stillstand; Kriterien bleiben unverändert. Neue Regressionen für Verlauf-Neuzeichnung und verspätete Statistikdaten bestanden im vollständigen DEV-CI. Betreiber bestätigte Chevron-Sichtbarkeit/Bedienbarkeit, einzeilige Statistik und Verlaufspersistenz auf dem iPad sowie Karussell auf Android. Eine separate zeitgesteuerte Reproduktion verspäteter Daten auf echten Geräten ist nicht belegt.

## Lizenz und Support
Die unveränderte Gemeinschaftslizenz regelt private, berufliche und kommerzielle Nutzung. [Projekt und Demos](https://thedaimos.github.io/project-hub/) · [Support](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/issues)

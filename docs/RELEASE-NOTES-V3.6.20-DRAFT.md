# Weather Station Premium · V3.6.20 FINAL — ENTWURF (nicht veröffentlicht)
Originalentwicklung und ursprünglicher Urheber: Christian Köhler.
Stand 10.12.2026, Quelle a21dc68b67102630f224307cdc67f9c0b5a88562. Änderungen laut DEV-Changelog; Erweiterte FINAL-QA, Rechteprüfung und Freigabe noch offen. Gezielte reale Geräte-Testliste am 10.12.2026 durch Betreiber bestätigt (9/9).

## Highlights gegenüber V3.5.6
- Einrichtungsassistent: technische Diagnose, priorisierte Wetterstationsauswahl, sichtbare Geräteauswahl, korrekte Zuordnungsherkunft, lesbare Auswahllisten, semantische Innenklima-Filter und automatisch berechneter Innentaupunkt mit manueller Alternative.
- Blitzortung: Zählereinheit ↯, gemeinsame standortbezogene Zuordnung mit manueller Einzeländerung, korrekter Bereitschaftsstatus bei noch unbekannter Entfernung/Azimut. Keine amtliche Warnfunktion.
- Kompass: eisblaue Spitze bei schwachem Wind, Bernstein-Stufe, Richtungsschwankungen mit nachglühendem Streubogen, Böen-Flattern und zeitstabile Federbewegung.
- Wetterkarussell: frei drehbar mit sanftem Einrasten, auch wenn alle Zustände sichtbar sind; korrigierter Schwung und stabilisiertes Verhalten bei zwei Zuständen.
- Premium-Instrumente: Gold-Lockup, Sonne-/Mond-Embleme, einheitliche goldene Chevrons, Glas-Instrumente optional, Außenklima-Spektrum in Edelstahl und Bronze mit wählbaren Platin-Markern, kompaktere Kacheln und verbesserte Historienansichten.
- Wind-Kachel und Wetterglas stabilisieren kleine Layoutänderungen; Detailstatistik kompakter, Verlauf optional vergrößerbar; WebKit-Chevron-Fix bei initial noch nicht vermessener Ansicht.
- Mondfenster im Master öffnet nach oben, sofern Platz vorhanden. Bestehende Wetter-/Astronomieeffekte bleiben erhalten.

## Installation und Aktualisierung
HACS Custom Repository https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation, Kategorie Integration. Vor Update HA-Backup inkl. Datenbank. Freigegebene Version installieren, HA neu starten. Bestehende Integration und Zuordnungen behalten; kein PKG, keine manuelle Ressourcenregistrierung, kein Löschen der Registry/Recorder. Mindest-HA 2026.9.0 als bisheriger Testharness, erneut zu bestätigen. Reale Upgrade-/Downgrade-Prüfung gesondert dokumentieren.

## Grenzen und Qualitätssicherung
- DWD/SWIS/SWSMOS: Machbarkeitsprüfung, keine aktive Datenanbindung in diesem Release behaupten.
- Regionale Wetterdaten sind keine lokale Messung; AIE-Risikohinweise keine amtlichen Warnungen.
- DEV CI 48436385334: 24/24 Gruppen, Preservation-Gate, HA 16/16, Chromium 777 und WebKit 776 Einzelprüfungen, Node und Offline-Demo bestanden. Isolierter FINAL-Kandidat und Transferprüfung bestanden. Erweiterte FINAL-QA 48491410342: 10/13 Gruppen; drei WebKit-Befunde bleiben offen. Unveränderte Wiederholungsprüfung ausgelöst. Gezielte reale Geräte-Testliste 9/9 bestanden (iPad/Android); Master-Luftfeuchteprüfung ist nicht gleichbedeutend mit synthetischem Clean-DOM-Klick.
- Platzhalter vor Veröffentlichung ersetzen: exakte QA-Zahlen/Run-IDs, Kandidatenprüfung, genauen Umfang der bestätigten Betreiberabnahme, bekannte Einschränkungen, Install-SHA256/Archivnachweise, Demo-URL.
- Gemeinschaftslizenz, Urheber- und Drittanbieterhinweise unverändert; neue Assets/Weitergaberechte gesondert prüfen. HACS Custom Repository ist nicht offizieller Standardkatalog.

## Stabilisierung V3.6.18–V3.6.20
- Chevron zum Vergrößern des Verlaufs bleibt bei asynchronem Datenempfang und Zeitraumwechsel bestehen; getrennt vom neu gezeichneten Verlaufsmarkup.
- Detailstatistik berücksichtigt sichtbare Zellen anhand des berechneten Stils; reagiert selbstständig auf verspätete Verlaufs- und Statistikdaten. Einzeilige Darstellung bei ausreichend Platz, auch unter WebKit.
- Karussell-Ruheprüfung misst nach dem Stillstand; Kriterien bleiben unverändert. Neue Regressionen für Verlauf-Neuzeichnung und verspätete Statistikdaten bestanden im vollständigen DEV-CI. Betreiber bestätigte Chevron-Sichtbarkeit/Bedienbarkeit, einzeilige Statistik und Verlaufspersistenz auf dem iPad sowie Karussell auf Android. Keine separate zeitgesteuerte Reproduktion der verspäteten Daten behauptet.

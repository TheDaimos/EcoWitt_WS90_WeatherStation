# Weather Station Premium · V3.6.17 FINAL — ENTWURF (nicht veröffentlicht)
Originalentwicklung und ursprünglicher Urheber: Christian Köhler.
Stand 09.12.2026, Quelle 8ddbdf4b314ad1b854b2c412d3b0af4af72d0aca. Änderungen laut DEV-Changelog; vollständige QA, Rechteprüfung und Freigabe noch offen. Keine Aussage über bestandene reale Geräteabnahme.

## Highlights gegenüber V3.5.6
- Einrichtungsassistent: technische Diagnose, priorisierte Wetterstationsauswahl, sichtbare Geräteauswahl, korrekte Zuordnungsherkunft, lesbare Auswahllisten, semantische Innenklima-Filter und automatisch berechneter Innentaupunkt mit manueller Alternative.
- Blitzortung: Zählereinheit ↯, gemeinsame standortbezogene Zuordnung mit manueller Einzeländerung, korrekter Bereitschaftsstatus bei noch unbekannter Entfernung/Azimut. Keine amtliche Warnfunktion.
- Kompass: eisblaue Spitze bei schwachem Wind, Bernstein-Stufe, Richtungsschwankungen mit nachglühendem Streubogen, Böen-Flattern und zeitstabile Federbewegung.
- Wetterkarussell: frei drehbar mit sanftem Einrasten, auch wenn alle Zustände sichtbar sind; korrigierter Schwung und Flackerfreiheit bei zwei Zuständen als zu verifizierender Fix.
- Premium-Instrumente: Gold-Lockup, Sonne-/Mond-Embleme, einheitliche goldene Chevrons, Glas-Instrumente optional, Außenklima-Spektrum in Edelstahl und Bronze mit wählbaren Platin-Markern, kompaktere Kacheln und verbesserte Historienansichten.
- Wind-Kachel und Wetterglas stabilisieren kleine Layoutänderungen; Detailstatistik kompakter, Verlauf optional vergrößerbar; WebKit-Chevron-Fix bei initial noch nicht vermessener Ansicht.
- Mondfenster im Master öffnet nach oben, sofern Platz vorhanden. Bestehende Wetter-/Astronomieeffekte bleiben erhalten.

## Installation und Aktualisierung
HACS Custom Repository https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation, Kategorie Integration. Vor Update HA-Backup inkl. Datenbank. Freigegebene Version installieren, HA neu starten. Bestehende Integration und Zuordnungen behalten; kein PKG, keine manuelle Ressourcenregistrierung, kein Löschen der Registry/Recorder. Mindest-HA 2026.9.0 als bisheriger Testharness, erneut zu bestätigen. Reale Upgrade-/Downgrade-Prüfung gesondert dokumentieren.

## Grenzen und Qualitätssicherung
- DWD/SWIS/SWSMOS: Machbarkeitsprüfung, keine aktive Datenanbindung in diesem Release behaupten.
- Regionale Wetterdaten sind keine lokale Messung; AIE-Risikohinweise keine amtlichen Warnungen.
- DEV CI 48396107209 läuft bei Erfassung, volle QA noch nicht bestätigt. Lokale Chromium-Ergebnisse laut Claude: Layout 271, Instrumente 156. V3.6.16 WebKit-Fehler, Fix in 3.6.17 noch vollständig zu bestätigen.
- Platzhalter vor Veröffentlichung ersetzen: exakte QA-Zahlen/Run-IDs, Kandidatenprüfung, echte Betreiberabnahme, bekannte Einschränkungen, Install-SHA256/Archivnachweise, Demo-URL.
- Gemeinschaftslizenz, Urheber- und Drittanbieterhinweise unverändert; neue Assets/Weitergaberechte gesondert prüfen. HACS Custom Repository ist nicht offizieller Standardkatalog.

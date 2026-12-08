# Weather Station Premium · V3.5.6 FINAL — Veröffentlichungsvorbereitung

**Originalentwicklung und ursprünglicher Urheber: Christian Köhler**

Lokale Wetterdaten. Intelligente Auswertung. Präzise Instrumente.

Weather Station Premium verbindet Wetterstationen wie die Ecowitt WS90 und frei zuordenbare Einzelsensoren mit Home Assistant. Die Version 3.5.6 erweitert die native Integration um atmosphärische Wetter- und Astronomieeffekte, eine stabilisierte Instrumentenoberfläche sowie eine verbesserte Sensorerkennung.

## Highlights gegenüber V3.0.17

- Erweiterte Wetterglas-Effekte in Living und Living+, darunter Schnee, Frost, Eiszapfen, Mondkorona und optionale saisonale Effekte. Die Vorschau ist von der Live-Auswertung getrennt; simulierte Himmelsereignisse sind keine tatsächlichen Beobachtungen.
- Astronomie mit originalen Mondphasen-Grafiken, acht Blutmond-Motiven, Ereignisvorschau und Hinweisen auf anstehende Himmelsereignisse.
- Premium-Mondfenster mit verschiebbarem Chevron und Transparenzschalter; die wetterfreie Aussparung folgt dem Fensterzustand synchron. Die geometrische Aussparung reduziert den Aufwand beim Umschalten.
- Verbesserter One-Pager mit stabilisierter Rückkehr aus Instrumentendetails, links verankertem Branding, Wettericon-Karussell und gerätebezogener Positionsspeicherung.
- Profilbasierte WS90-Sensorerkennung, manuelle und generische Zuordnung weiterhin möglich; verbesserte kumulative Niederschlagsverarbeitung und berechnete Regenintensität. Die frühere Solarstrahlungsrolle entfällt; UV-Index und Beleuchtungsstärke bleiben verfügbar. HA-Quellentitäten und Recorder werden nicht gelöscht.
- Inhaltsbasierte Frontend-Cache-Pfade, Diagnose des installierten Builds und robustere Migration älterer Laufzeitspeicher.
- Reparierte interaktive Standalone-Demo, ohne zusätzliche native Installationsschritte.

## Installation und Aktualisierung

HACS → Benutzerdefinierte Repositories → https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation → Kategorie Integration. Freigegebene Version installieren, Home Assistant neu starten und die Integration unter Einstellungen → Geräte & Dienste einrichten. Vor einem Update ein HA-Backup erstellen. Die Sensoren müssen bereits als HA-Entitäten verfügbar sein. Keine zusätzliche YAML-Paketinstallation oder manuelle Ressourcenregistrierung erforderlich. Home Assistant 2026.9.0 als geprüfte Mindestbasis des nativen Testharness; tatsächliche Geräteinstallation ist gesondert abzunehmen.

## Qualitätssicherung und bekannte Grenzen

Gepinnter Quellstand: cfd8936543d141c9834eda0f365f0b9d6ab98ef0. [DEV-CI 47962567781](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47962567781): 20 Testgruppen, je 183 Browser-, 260 Layout- und 120 Effektprüfungen in Chromium und WebKit, native HA-Tests und Standalone-Demo erfolgreich. [Transferprobe 48016533000](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/48016533000): 280 Integrationsdateien und 242 Runtime-Einträge bestätigt. FINAL-Kandidatenprobe 48026142646: 7 Node-Regressionen, 9 native HA-Tests, Chromium/WebKit-Smoke-Test erfolgreich. Vollständige Chromium-Regression und WebKit-Browser-/Effektregression bestanden (48028097031, erster Versuch). Ein WebKit-Layouttest bei 768 px meldete eine Überlappung; isolierte Wiederholung 48035499452: 48/48 Prüfungen bestanden, Ursache nicht abschließend geklärt. Unveränderte vollständige WebKit-Wiederholung erfolgreich (48028097031, Versuch 2): insgesamt 1126/1126 Browser-, Effekt- und Layoutprüfungen in Chromium und WebKit. Hassfest und HACS-Custom-Repository-Vorprüfung einschließlich unveränderter Gemeinschaftslizenz erfolgreich (48031369000). Offline-FINAL-Demo in beiden Engines erfolgreich (48031566740). Positive Betreiber-Rückmeldung zum Mondfenster auf iPad und Android liegt vor; vollständige reale Geräteabnahme nicht separat belegt. Endgültige Release-Gates stehen aus. Das Master-Preset kann bei geöffnetem Mondfenster in V3.5.6 die Kartenhöhe erhöhen; keine V3.6.x-Funktionen zugesagt. Automatische Wetterrisikohinweise sind keine amtlichen Warnungen.

## Lizenz und Support

Die bestehende Gemeinschaftslizenz, Urheber- und Drittanbieterhinweise bleiben unverändert. Kostenlose private Nutzung nach Lizenzbedingungen; berufliche und kommerzielle Nutzung unterliegt den dort festgelegten Genehmigungsbedingungen. HACS-Custom-Repository ist nicht gleich Aufnahme in den Standardkatalog.

[Projekt und Demos](https://thedaimos.github.io/project-hub/) · [Support](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/issues)

**Entwurf — nicht zur Veröffentlichung freigegeben.** Keine Übernahme von V3.6.x, keine automatische Freigabe aufgrund erfolgreicher CI.

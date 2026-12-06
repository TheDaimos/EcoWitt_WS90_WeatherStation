# Weather Station Premium · Erste offizielle FINAL-Version

**Freigabeentwurf für V3.0.17 FINAL** – exakter geprüfter DEV-Quellstand `cf52186bf2ba8b680f61ad6e73d737830a734e45`. Produktdesign entspricht der abgenommenen V3.0.16; einzige Funktionskorrektur: WebKit-Kopierkompatibilität. Noch kein veröffentlichtes Release.

**Originalentwicklung und ursprünglicher Urheber: Christian Köhler**

## Lokale Wetterdaten. Präzise Instrumente.

Weather Station Premium verbindet Wetterstationen wie die Ecowitt WS90 und frei zuordenbare Einzelsensoren mit einer nativen Home-Assistant-Integration. Die erste offizielle Version vereint intelligente Wetterauswertung, historische Messdaten und eine eigenständige Premium-Oberfläche.

### Highlights

- Native Integration mit zentraler Sensorzuordnung, Einrichtungsassistent und optionalem Seitenpanel. Kein separates YAML-Paket erforderlich.
- Atmospheric Intelligence Engine (AIE): Auswertung von Wetterzuständen, lokalen Messwerten, Datenqualität und Kommunikationsstatus. Abgeleitete Wetterrisiken sind Hinweise, keine amtlichen Warnungen.
- Wetterglas-Effekte, Premium-Kompass, Wettergrafiken, einheitliche Instrumente und anpassbare Ansichten einschließlich One-Pager.
- Historien für Temperatur, Niederschlag und weitere Messgrößen, abhängig von verfügbaren Sensoren und Recorder-Daten.
- Sonnen-/Mondinformationen, Dämmerung und astronomischer Kontext.
- Neues abgenommenes Header-Branding: WEATHER STATION, kompaktes Emblem, feine bronzefarbene Editionszeile.
- Dashboard-Karte und Vollbild-View auf Basis derselben nativen Integration; kopierbare Beispiele im Über-Bereich.
- Lokale Projektvorstellung, Systemdiagnose, Urheber- und Lizenzinformationen.

### Installation und Updates

HACS → Benutzerdefinierte Repositories → https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation → Kategorie Integration. Freigegebene Version installieren, Home Assistant neu starten, anschließend unter Einstellungen → Geräte & Dienste die Integration hinzufügen und die Sensoren zuordnen. Weitere Details in der README. Voraussetzung: vorhandene HA-Sensorentitäten; die Wetterstation selbst wird über ihre geeignete HA-Anbindung eingebunden. HA 2026.9.0 ist die bisherige automatisierte Testbasis; endgültige Kompatibilitätsangabe nach Freigabe.

Vor Updates Backup erstellen. Bei Migration von früheren YAML-/PKG- oder DEV-Installationen vorhandene Konfiguration und Entitätskonflikte prüfen. Keine doppelte Frontend-Registrierung.

### Lizenz und Support

Kostenlose private Nutzung nach der mitgelieferten Gemeinschaftslizenz. Berufliche und kommerzielle Nutzung unterliegt den dort festgelegten Genehmigungsbedingungen. HACS als benutzerdefiniertes Repository, keine Aufnahme in den Standardkatalog zugesagt.

[Projekt und Demos](https://thedaimos.github.io/project-hub/) · [Support](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/issues)

### Automatisierte Qualitätssicherung

- [V3.0.17 DEV QA](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47681818660): 15 Testgruppen, 162 Chromium- und 162 WebKit-Prüfungen, 8 HA-Core-Prüfungen, 266 remote verifizierte Integrationsdateien, DRA-Rückfall und Standalone-Demo erfolgreich.
- [Isolierte FINAL-Übertragungsprobe](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47682167353): 266 Integrationsdateien, 230 Runtime-Manifest-Einträge, native HA-Tests, Chromium/WebKit, lokale Archiv-/Tag-/Promotion-Probe erfolgreich. Keine Veröffentlichung und kein realer HACS-Installationsnachweis.
- Reale HA-/iPad-Abnahme, direkte Dashboard-Initialisierung, OS-Clipboard, HACS-Installation und unabhängige Archive bleiben separate Freigabeschritte. Der Teststand wird nicht als bereits veröffentlichte FINAL-Version bezeichnet.

# Weather Station Premium · Erste offizielle FINAL-Version

**Entwurf zur Freigabe – Basis V3.0.16 DEV, minimaler Qualitätskandidat V3.0.17 DEV.** Die endgültige Versionsnummer, Quell-SHA und tatsächlichen Testergebnisse werden erst nach bestandener Freigabeprüfung eingetragen. Noch kein veröffentlichtes Release.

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

### Freigabenachweis (intern vor Veröffentlichung vervollständigen)

- Endgültige Version und Quell-SHA: offen, Ausgangsstand c6d6ce72226c976405d7bd0aa52f5e1f8070a675.
- Isolierter WebKit-Korrekturversuch 47681288877: je 162 Chromium-/WebKit-Prüfungen erfolgreich. V3.0.17 DEV cf52186bf2ba8b680f61ad6e73d737830a734e45 übernimmt exakt den Fix; vollständige QA 47681818660 offen. Keine vollständige Freigabe behaupten.
- Reale HA-/iPad-Abnahme, direkte Dashboard-Initialisierung, Clipboard, HACS-Installation, Rechteprüfung, unabhängige Archive: offen.

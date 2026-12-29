# Weather Station Premium · 3.8.67 FINAL

**Originalentwicklung und ursprünglicher Urheber: Christian Köhler**

<p align="center">
  <img src="docs/assets/branding/emblem-1024.png" width="240" alt="Weather Station Premium – offizielles Emblem">
</p>

<p align="center"><strong>WEATHER STATION · PRECISION INSTRUMENTS</strong></p>

Lokale Wetterdaten. Intelligente Auswertung. Eine hochwertige Instrumentenoberfläche für Home Assistant.

Weather Station Premium verbindet Wetterstationen wie die Ecowitt WS90 und frei zuordenbare Einzelsensoren mit einer nativen Home-Assistant-Integration. Messwerte, Wetterzustände, Historien und Astronomie werden in einer gemeinsamen, individuell anpassbaren Oberfläche zusammengeführt.

## Funktionen

- Atmospheric Intelligence Engine (AIE): Auswertung lokaler Wetterdaten, Wetterzustände und Datenqualität.
- Premium-Instrumente, Wetterglas-Effekte, Kompass, Temperatur- und Niederschlagshistorien.
- Sonnen- und Mondinformationen, verschiedene Ansichten und One-Pager.
- Zentrale Sensorzuordnung über den Einrichtungsassistenten, unabhängig vom Hersteller.
- Optionale Seitenleiste und frei platzierbare Dashboard-Karte.
- Lokale Verarbeitung ohne zusätzliches WSP-Cloudkonto. Die Datenanbindung der verwendeten Sensoren hängt von deren eigener Integration ab.

## Neu in Version 3.8: Weather Station PRO

Mit der optionalen, separat installierten Integration [WeatherRouter](https://github.com/TheDaimos/weather-router-pub) erweitert Weather Station Premium seine eigenen Sensoren um regionale DWD-Messwerte, Niederschlagsradar (DWD und ergänzend OPERA), amtliche Wetterwarnungen und Straßenwetter. Erweiterte Ansichten erscheinen automatisch bei erkanntem kompatiblem WeatherRouter. Ohne WeatherRouter funktioniert Weather Station Premium weiterhin eigenständig.

Amtliche Warnungen, Messwerte, modellierte Wetterlagen und Vorhersagen werden unterschieden. Fehlende Daten sind keine Entwarnung. Die Kartenansichten zeigen Quellen und Datenstatus. WeatherRouter verwaltet die externen Daten; Weather Station Premium benötigt keine zusätzliche externe Wetterdaten-Speicherung für diesen Zweck.

## Wartungsrelease 3.8.67

Dieses Release hält die Download- und Entpackgrenze von Home Assistant Marketplace ein. Originalgrafiken bleiben unter `artwork/originals/v3.8.66/` erhalten. Für die automatische Installation ist das eigenständige Release-Asset `weather_station_premium.zip` vorgesehen; das manuelle INSTALL-ZIP bleibt separat verfügbar. Die Wetterlogik bleibt unverändert. Ausgewählte Grafik-Auslieferungsauflösungen wurden reduziert; WebP wird verlustfrei kodiert.

## Installation über HACS

**Kategorie: Integration** · Home Assistant 2026.9.0 oder neuer (geprüfte Release-Basis; neuere Versionen nicht pauschal abgenommen).

Voraussetzungen: HACS ist eingerichtet, Home Assistant läuft und die gewünschten Messwerte sind bereits als HA-Entitäten verfügbar. Weather Station Premium ersetzt nicht die Anbindung der Wetterstation oder ihrer Sensoren.

1. HACS öffnen und über das Drei-Punkte-Menü **Benutzerdefinierte Repositories** auswählen.
2. `https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation` als Repository eintragen und die Kategorie **Integration** auswählen.
3. Weather Station Premium öffnen und die freigegebene Release-Version herunterladen.
4. Home Assistant neu starten.
5. Unter **Einstellungen → Geräte & Dienste → Integration hinzufügen** nach Weather Station Premium suchen und die Integration einrichten.
6. Den Einrichtungsassistenten starten, vorhandene Wetterstation auswählen oder Sensoren manuell zuordnen und die Konfiguration abschließen. Die Seitenleiste kann bei Bedarf deaktiviert werden.

Die Integration stellt ihre Oberfläche selbst bereit. Es ist keine zusätzliche Ressourcenregistrierung oder separate YAML-Paketinstallation erforderlich.

## Dashboard

Die native Einrichtung muss abgeschlossen sein. Für eine manuelle Dashboard-Karte:

```yaml
type: custom:weather-station-premium
title: Weather Station Premium
```

Für eine eigene Panel-Ansicht:

```yaml
type: panel
title: Weather Station Premium
path: wetterstation
icon: mdi:weather-partly-cloudy
cards:
  - type: custom:weather-station-premium
    title: Weather Station Premium
```

Weitere direkt kopierbare Beispiele findest du unter **Einstellungen → Projekt → Über Weather Station Premium → Home Assistant · Dashboard-Tipps**. Die zentralen Sensorzuordnungen gelten für beide Ansichten.

## Updates und Wechsel von älteren Entwicklungsständen

Vor einem Update ein HA-Backup erstellen. Die Integration über HACS aktualisieren, Home Assistant neu starten und den Browser bzw. die Companion-App neu laden. Bestehende native Zuordnungen sollen erhalten bleiben. Beim Wechsel von einer alten YAML-/PKG-basierten Installation zuerst die Migration und mögliche Entitätskonflikte prüfen; alte Komponenten nicht ungeprüft entfernen und nicht gleichzeitig zwei Versionen laden.

## Projekt und Support

[Projektseite & Live-Demos](https://thedaimos.github.io/project-hub/) · [Fehler melden](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/issues)

[Release Notes](RELEASE-NOTES.md) · [Versionshistorie](CHANGELOG.md) · [Quellstand](release-source.json) · [Vollständiger Quellcode](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/tree/182ba4aa8644131087314b0762e0c19b178b14a3) · [Lizenz](LICENSE) · [Rechte Dritter](THIRD_PARTY_NOTICES.md)

Kostenlose private Nutzung nach der mitgelieferten Gemeinschaftslizenz. Berufliche und kommerzielle Nutzung unterliegt den dort festgelegten Genehmigungsbedingungen. Die Einbindung als HACS-Custom-Repository ist von einer Aufnahme in den HACS-Standardkatalog zu unterscheiden.

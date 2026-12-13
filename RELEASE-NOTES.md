# Weather Station Premium · V3.7.13 FINAL

**Originalentwicklung und ursprünglicher Urheber: Christian Köhler**

Lokale Wetterdaten. Intelligente Auswertung. Präzise Instrumente.

Weather Station Premium verbindet lokale Wetterdaten mit einer lebendigen Darstellung des Wetters. Mit V3.7.13 erhält die Wetterstation eine verständlichere Wettersprache, eine ruhigere Instrumentenoberfläche und eine besondere Überraschung für den Jahreswechsel: eine eigens entwickelte digitale Feuerwerksschau.

## Silvester – ein Feuerwerk zum Jahreswechsel

Für die Silvester-Effekte wurde eine eigene Feuerwerks-Engine entwickelt, die sich an den physikalischen Gegebenheiten eines echten Feuerwerks orientiert. Schwerkraft, Luftwiderstand, Wind und die Bewegung einzelner Leuchtpartikel bilden die Grundlage für die eigens entwickelten visuellen Effekte.

Raketen steigen mit leuchtenden Schweifen in den Himmel. Aus den aufblühenden Feuerwerksfiguren entstehen goldene Weiden, Brokatkronen, farbige Sterne und glitzernde Funken, die langsam verglühen. Der Wind lässt Funken und Rauch abdriften. So entsteht eine abwechslungsreiche Feuerwerksschau, die sich in das Wetterglas einfügt und die eingestellten Schutzbereiche sowie das Mondfenster berücksichtigt.

Acht individuell gestaltete Programme stehen zur Auswahl: Professional Grand Show, Classic New Year's Eve, Golden Elegance, Japanese Style, Silver & Ice, Grand Bombardement, Mega-Bombardement und Ambient New Year. Vom einzelnen Effekt bis zum großen Finale lassen sich die Szenen in der Effektvorschau ausprobieren, einschließlich einer beschleunigten Mitternachtsvorschau.

Am Silvesterabend beginnt das Live-Feuerwerk noch vereinzelt, wird im Laufe der Nacht immer lebhafter und erreicht um Mitternacht seinen Höhepunkt. Wer nicht bis zum Jahreswechsel warten möchte, kann die Silvesternacht über einen zeitlich begrenzten Live-Test erleben oder die Feuerwerksschau direkt in der interaktiven Web-Demo ausprobieren. Die Darstellung bleibt bewusst lautlos.

## Weitere Highlights gegenüber V3.6.20

- **Instrumente und Übersicht:** Zwei Wetterzustände stehen direkt nebeneinander; ab dem dritten steht das frei drehbare Wetterkarussell zur Verfügung. Größere Außenklima-Werte, mittig ausgerichtete kleine Kacheln und goldene Windrichtungsbeschriftungen verbessern die Lesbarkeit. Bei ausreichendem Platz stehen die Statistikwerte in einer Zeile und lassen dem Verlauf mehr Raum.
- **Mobile Darstellung:** Die Verfügbarkeitsanzeige ist auf kleinen Displays kompakter, das Logo behält seine Größe und die Messwerte sind einheitlich angeordnet. Auf größeren Displays bleibt die ausführliche Verfügbarkeitsanzeige erhalten. Das Mondfenster lässt sich blickdicht einstellen, damit die Mondphasen auch bei intensiven Wettereffekten gut zu erkennen bleiben.
- **Atmospheric Intelligence Engine (AIE):** Die Wetterlage wird mit Begriffen beschrieben, die sich stärker an den tatsächlichen Messwerten orientieren. Sommertage, Schwüle, böiger Wind und ein erhöhter UV-Index ergänzen die Auswertung. Bei uneindeutigen Messwerten bleibt die Beschreibung bewusst zurückhaltend. Bei sehr hoher Luftfeuchtigkeit und geringem Taupunktabstand wird mindestens eine neblige Lage beschrieben.
- **Lichtphasen und kleine Begleiter:** Vom ersten Morgenlicht über den Sonnenaufgang und die Dämmerung bis zur einbrechenden Nacht werden die Übergänge des Tages verständlicher beschrieben. Ein optionaler Leitspruch bringt Abwechslung in den Alltag. Risikohinweise haben Vorrang und erscheinen in Bernstein; sie ersetzen keine amtlichen Wetterwarnungen.
- **Wetterglas und Himmelseffekte:** Die Vorschau ist in Wetter, Himmel, Gimmicks, Silvester und Darstellung unterteilt. Jeder Bereich lässt sich einzeln öffnen; das Vorschaubild bleibt beim Scrollen sichtbar. Geöffnete Bereiche bleiben gespeichert und kleine Info-Symbole erläutern die Einstellungen. Astronomische Hinweise und lockere Sprüche sind unabhängig schaltbar. Alle bisherigen Wetterglas- und Astronomieeffekte bleiben erhalten.
- **Einrichtung und Wiederherstellung:** Der Einrichtungsassistent lässt sich erneut öffnen. Sensorzuordnungen können gezielt geändert, zurückgesetzt oder aus einer vorhandenen Sicherung wiederhergestellt werden. Änderungen lassen sich vor der Übernahme prüfen. Die bisherige Zuordnung wird gesichert, Entitätsidentitäten und Messwertverläufe bleiben erhalten.

## Performance und Stabilität

Wechselnde Wetterbegriffe erhalten einen festen zweizeiligen Bereich, damit sie die Kopfzeile nicht verschieben. WebKit erhält eine zusätzliche Reserve für die Textbreite. Auch die Rückkehr aus den Instrumentendetails wurde überarbeitet, damit der One-Pager und das Himmelsfeld ihre vorgesehene Höhe behalten. Abgeschlossene Karussellanimationen werden sauber entfernt; das vertraute Nachfedern bleibt erhalten.

Die Feuerwerks-Engine wird erst bei Bedarf geladen. Während die Effektvorschau geöffnet ist, pausiert das Live-Feuerwerk. Außerhalb des Jahreswechsels bleibt die Engine ohne aktiven Test inaktiv.

## Installation und Aktualisierung

HACS → Benutzerdefinierte Repositories → https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation → Kategorie Integration. Vor einem Update ein Home-Assistant-Backup erstellen. Die freigegebene Version installieren und Home Assistant neu starten. Bestehende Integration und Sensorzuordnungen beibehalten; keine zusätzliche YAML-Paketinstallation oder manuelle Ressourcenregistrierung erforderlich.

## Qualitätssicherung und bekannte Grenzen

- DEV: 27/27 Prüfgruppen, 18/18 HA-Tests, 36/36 Wetterwortprüfungen, beide Browser und Offline-Demo erfolgreich (Run 49026999272).
- FINAL: 15/16 Prüfgruppen bestanden (Run 49028390280). Einmalige Wiederholung (49036920986): ursprüngliche Luftfeuchte-Tap-Abweichung nicht erneut aufgetreten; stattdessen fehlende gemessene Böenbewegung im Messfenster und 4 px Höhenabweichung bei 390 px. Diese drei Beobachtungen bleiben dokumentiert, sind nicht als bestandene Prüfungen ausgewiesen und wurden vom Betreiber nach Offenlegung zur Veröffentlichung akzeptiert. Kein Eingriff in gewolltes Nachfedern, keine Änderung von Zeitgrenzen.
- Geräteabnahme: V3.7.10 vollständig getestet; V3.7.13 positiv mit Wetterkarussell und Sprüchen mangels geeigneter natürlicher Wetterlage nicht separat verprobt.

## Lizenz und Support

Die bestehende Gemeinschaftslizenz sowie Urheber- und Drittanbieterhinweise bleiben unverändert. Die private Nutzung ist nach Maßgabe der Lizenz kostenlos; berufliche und kommerzielle Nutzung unterliegt den dort festgelegten Genehmigungsbedingungen. HACS-Custom-Repository ist nicht gleich Aufnahme in den Standardkatalog.

[Projektseite und interaktive Web-Demo](https://thedaimos.github.io/EcoWitt_WS90_WeatherStation/) · [Project Hub](https://thedaimos.github.io/project-hub/) · [Support](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/issues)

## English – What's new

### New Year – a fireworks celebration

A dedicated fireworks engine was developed for New Year, inspired by the physical behavior of real fireworks. Gravity, air resistance, wind and the movement of individual luminous particles form the foundation of the custom visual effects. Rockets rise with glowing trails before blooming into golden willows, brocade crowns, colorful stars and glittering sparks. Wind carries sparks and smoke away, and the deliberately silent show respects the station's protected areas and lunar window.

Choose from eight individually designed programmes, from Professional Grand Show and Golden Elegance to Grand Bombardement and Ambient New Year. Individual effects, a finale and an accelerated midnight preview are available. On New Year's Eve, the live fireworks gradually build towards midnight. A time-limited live test and the interactive web demo let you explore the celebrations before the actual date.

### Further highlights

- Two weather conditions appear side by side, with the freely rotating carousel available from the third condition onward. Larger climate readings, centered tiles and statistics, and gold wind direction labels make the instruments easier to read. A more compact mobile layout and optional opaque lunar window improve clarity.
- The AIE describes weather in terms more closely tied to actual readings, including summer days, humid conditions, gusty winds and elevated UV levels. Inconclusive readings are described cautiously; twilight and light phases use consistent language. An optional changing motto adds variety, while amber risk notices take priority and do not replace official warnings.
- The effect preview keeps its image visible while users scroll through separately collapsible categories. Category states are remembered, settings have information icons, and astronomical hints and humorous sayings can be toggled independently. Existing weather and astronomy effects remain available.
- Sensor mappings can be reviewed, changed, reset and restored through the setup wizard. Previous mappings are backed up; entity identities and measurement history are preserved.
- Reserved two-line weather labels, extra WebKit width allowance, stable one-pager height and carousel animation cleanup improve layout stability without changing the intended spring motion. Fireworks load on demand, and live fireworks pause during preview.

### Quality assurance

All 27 DEV groups passed, including 18 native HA tests and 36 weather wording checks. Extended FINAL QA passed 15/16 groups. The bounded repeat did not reproduce the humidity tap failure, but reported no measured gust flutter and a 4 px mobile height deviation. These observations are documented and accepted release residuals, not passed checks. Physical-device feedback is positive; weather carousel and sayings were not tested separately because suitable natural conditions were unavailable. See the German quality assurance section for run identifiers and details.

The existing community license, copyright and third-party notices remain unchanged.

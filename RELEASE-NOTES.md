# V3.7.13 FINAL – Release Notes
## Wetter erleben – noch persönlicher

### Verbesserungen an der Benutzeroberfläche (UI)
- Zwei Wetterzustände stehen übersichtlich nebeneinander; ab drei Zuständen steht das Karussell zur Verfügung.
- Statistikwerte werden zentriert und nutzen bei ausreichendem Platz eine gemeinsame Zeile. Der Verlauf erhält dadurch mehr Raum.
- Größere Außenklima-Werte, zentrierte kleine Kacheln und einheitliche goldene Windrichtungsbeschriftungen verbessern die Lesbarkeit.
- Die mobile Ansicht erhielt kompakte Verfügbarkeitsangaben, eine stabile Logogröße und einheitlich angeordnete Messwerte. Auf größeren Displays bleibt die ausführliche Verfügbarkeitsanzeige erhalten.
- Das Mondfenster kann blickdicht dargestellt werden, damit die Mondphasen auch bei intensiven Wettereffekten gut erkennbar bleiben.

### Wetterintelligenz & verständliche Sprache
- Wetterbegriffe folgen der Eindeutigkeit der Messwerte: Die Wortwahl richtet sich nach Messwerten und Sicherheit der Erkennung.
- Neue Zustände für Sommertage, Schwüle, böigen Wind und erhöhten UV-Index ergänzen die Auswertung.
- Ein optionaler Leitspruch bringt Abwechslung in den Alltag. Risikohinweise haben Vorrang und erscheinen in Bernstein; sie ersetzen keine amtlichen Warnungen.
- Sonnenaufgang, Dämmerung, erstes Morgenlicht und einbrechende Nacht werden einheitlich und verständlich dargestellt.

### Wetter- und Himmelseffekte
- Die Effektvorschau wurde neu geordnet: Wetter, Himmel, Gimmicks, Silvester und Darstellung sind einzeln aufklappbar. Das Vorschaubild bleibt sichtbar, während die Einstellungen gescrollt werden.
- Die geöffneten Kategorien bleiben gespeichert; Erklärungen sind über dezente Info-Symbole erreichbar.
- Bestehende Wetterglas- und Astronomieeffekte werden übernommen. Astronomische Hinweise und lockere Sprüche können unabhängig voneinander abgeschaltet werden.

### Silvester – eine Feuerwerksschau
- Acht Feuerwerksprogramme, Einzeleffekte, ein Finale und eine beschleunigte Mitternachtsdramaturgie stehen in der installierten Effektvorschau zur Auswahl.
- Das saisonale Live-Feuerwerk beginnt zurückhaltend, steigert sich zur Nacht und erreicht um Mitternacht seinen Höhepunkt. Wind beeinflusst Rauch und Funken.
- Die Darstellung erstreckt sich über die Wetterstation und respektiert die eingestellten Schutzbereiche und das Mondfenster. Außerhalb des Jahreswechsels bleibt die Feuerwerksengine inaktiv.
- Ein zeitlich begrenzter Live-Test ermöglicht es, die Silvesternacht unabhängig vom tatsächlichen Datum auszuprobieren. Keine Toneffekte.
- **Demo-Grenze:** Die portable Einzeldatei unterstützt kein Feuerwerk; die modulare Web-Demo wird separat bereitgestellt und geprüft.

### Einrichtung, Sicherung & Wiederherstellung
- Der Einrichtungsassistent kann erneut durchlaufen werden. Sensorzuordnungen lassen sich gezielt zurücksetzen oder aus einer vorhandenen Sicherung wiederherstellen.
- Änderungen werden zuerst als prüfbarer Entwurf angezeigt und erst nach Bestätigung übernommen. Der vorherige Zuordnungsstand wird dabei gesichert; Messwertverläufe und Entitätsidentitäten bleiben erhalten.

### Performance & Stabilität
- Mobile Darstellung und Einstellungsmenü wurden überarbeitet; fehlende Bestandteile der portablen Demo wurden ergänzt.
- Die Feuerwerksengine wird bedarfsgerecht geladen; während der Effektvorschau pausiert das Live-Feuerwerk.

### Stabilisierung der Darstellung
- Wetterbegriffe erhalten einen festen zweizeiligen Platz, sodass wechselnde Tageswörter die Kopfzeile nicht verschieben. WebKit erhält eine zusätzliche Reserve für die Textbreite.
- Das Wort „möglich“ wird gezielt nur bei unklaren Messwerten in ausgewählten Wetterlagen eingesetzt; die Anzahl gleichzeitiger solcher Hinweise ist begrenzt. Bei sehr hoher Feuchte und geringem Taupunktabstand wird mindestens eine neblige Lage beschrieben.
- One-Pager-Instrumente und Himmelsfeld behalten nach der Rückkehr aus einer Detailansicht die vorgesehene Höhe. Abgeschlossene Karussellanimationen werden sauber entfernt.

## Qualitätssicherung / Quality assurance

- DEV: 27/27 Prüfgruppen, 18/18 HA-Tests, 36/36 Wetterwortprüfungen, beide Browser und Offline-Demo erfolgreich (Run 49026999272).
- FINAL: 15/16 Prüfgruppen bestanden (Run 49028390280). Einmalige Wiederholung (49036920986): ursprüngliche Luftfeuchte-Tap-Abweichung nicht erneut aufgetreten; stattdessen fehlende gemessene Böenbewegung im Messfenster und 4 px Höhenabweichung bei 390 px. Diese drei Beobachtungen bleiben dokumentiert, sind nicht als bestandene Prüfungen ausgewiesen und wurden vom Betreiber nach Offenlegung zur Veröffentlichung akzeptiert. Kein Eingriff in gewolltes Nachfedern, keine Änderung von Zeitgrenzen.
- Geräteabnahme: V3.7.10 vollständig getestet; V3.7.13 positiv mit Wetterkarussell und Sprüchen mangels geeigneter natürlicher Wetterlage nicht separat verprobt.
- Originalentwicklung und ursprünglicher Urheber: Christian Köhler. Bestehende Gemeinschaftslizenz und Rechte Dritter unverändert.

## English – What's new
- Two weather states side by side, carousel from three states onward; improved statistics, charts, climate values, mobile availability indicators and stable header. An opaque lunar window improves legibility.
- Measurement-aware weather wording, new summer-day, humid, gusty and UV states, optional daily mottos and prioritized amber risk messages. Consistent twilight and light-phase labels. Risk hints do not replace official warnings.
- Grouped effect preview with persistent categories and a fixed visible preview. Optional astronomical hints and humorous sayings.
- Silent seasonal fireworks with eight programmes, single effects, finale and simulated midnight. Live rendering follows the card's weather-glass coverage and wind inputs. Lazy loading and suspension of live fireworks during preview. The portable single-file demo does not include fireworks; a modular web demo requires separate deployment and verification.
- Setup wizard supports reviewable draft changes, reset and restoration of sensor mappings with preservation of entity identities and history.
- Stable two-line weather labels, WebKit width reserve, grid fill and completed FLIP cleanup improve layout stability. Intended spring dynamics remain unchanged.
- QA: all 27 DEV groups passed, including 18 native HA tests and 36 weather-word checks. Extended FINAL QA passed 15/16 groups. The bounded repeat did not reproduce the humidity tap failure, but reported no measured gust flutter and a 4 px mobile height deviation. These are disclosed and accepted release residuals, not passed checks. Physical-device feedback is positive except weather carousel and sayings not separately tested under current weather conditions.

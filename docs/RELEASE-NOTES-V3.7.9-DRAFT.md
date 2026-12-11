# V3.7.9 FINAL – Release Notes (Entwurf)
## Wetter erleben – noch persönlicher

### Verbesserungen an der Benutzeroberfläche (UI)
- Zwei Wetterzustände stehen übersichtlich nebeneinander; ab drei Zuständen steht das Karussell zur Verfügung.
- Statistikwerte werden zentriert und nutzen bei ausreichendem Platz eine gemeinsame Zeile. Der Verlauf erhält dadurch mehr Raum.
- Größere Außenklima-Werte, zentrierte kleine Kacheln und einheitliche goldene Windrichtungsbeschriftungen verbessern die Lesbarkeit.
- Die mobile Ansicht erhielt kompakte Verfügbarkeitsangaben, eine stabile Logogröße und einheitlich angeordnete Messwerte. Auf größeren Displays bleibt die ausführliche Verfügbarkeitsanzeige erhalten.
- Das Mondfenster kann blickdicht dargestellt werden, damit die Mondphasen auch bei intensiven Wettereffekten gut erkennbar bleiben.

### Wetterintelligenz & verständliche Sprache
- Wetterbegriffe folgen der Eindeutigkeit der Messwerte: Tau möglich, Taubildung oder Taunass statt einer immer gleichen vorsichtigen Formulierung.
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
- **Demo-Grenze:** Die portable Einzeldatei unterstützt das Feuerwerk laut Quell-Changelog nicht; die Web-Demo benötigt hierfür eine separat geprüfte modulare Bereitstellung. Keine nicht getestete Funktion versprechen.

### Einrichtung, Sicherung & Wiederherstellung
- Der Einrichtungsassistent kann erneut durchlaufen werden. Sensorzuordnungen lassen sich gezielt zurücksetzen oder aus einer vorhandenen Sicherung wiederherstellen.
- Änderungen werden zuerst als prüfbarer Entwurf angezeigt und erst nach Bestätigung übernommen. Der vorherige Zuordnungsstand wird dabei gesichert; Messwertverläufe und Entitätsidentitäten bleiben erhalten.

### Performance & Stabilität
- Mobile Darstellung und Einstellungsmenü wurden überarbeitet; fehlende Bestandteile der portablen Demo wurden ergänzt.
- Die Feuerwerksengine wird bedarfsgerecht geladen; während der Effektvorschau pausiert das Live-Feuerwerk.

## Freigabestatus
Entwurf auf Basis des Quellstands 8916f923d03478a413a3aa9c306876241c445e2a. DEV-QA 48871069027, Versuch 1: 18 WebKit-Layoutfehler, Versuch 2 läuft; keine Ergebnisse vorweggenommen. Reale Geräteabnahme, FINAL-QA, Lizenzprüfung neuer Module, Sicherungen und Veröffentlichung separat dokumentieren.

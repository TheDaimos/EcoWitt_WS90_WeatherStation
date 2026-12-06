# FINALISIERUNG FORTSETZEN · Weather Station Premium

Stand: 2026-12-06 · Finalisierung vom Betreiber gestartet, V3.0.16 als Ausgangsstand bestätigt. Arbeitsbranch release-preparation/first-final im Zielrepository TheDaimos/EcoWitt_WS90_WeatherStation. Fortsetzungsbefehl des Betreibers: **Finalisierung fortsetzen**. Bei jedem Aufruf zuerst diesen Plan, Branch-HEADs und aktuelle CI-Evidenz lesen; den nächsten tatsächlich ausführbaren Block abarbeiten und den Checkpoint aktualisieren. Nicht auf Chatverlauf allein verlassen. Keine Hintergrundarbeit versprechen. Externe GitHub Actions dürfen selbständig laufen; Status nur nach Abfrage bestätigen.

## Unveränderliche Vorgaben

- DEV: TheDaimos/EcoWitt_WS90_WeatherStation_Pub, feature/v1.3-premium-redesign. DRA nur DEV (VM109); PROD unverändert.
- FINAL: TheDaimos/EcoWitt_WS90_WeatherStation, main; keine DEV-Historie, persönlichen Sensoren, Zugangsdaten, DRA-Entwicklungsdateien oder Rohmaterial ungeprüft übertragen.
- Ausschließlich native Integration; keine Anleitung zur alten ZIP-Frontend-Installation, manuellen JavaScript-Registrierung oder separaten PKG-Installation. HACS als Integration/Custom Repository. Technische Sicherungsarchive sind keine alternative Benutzerinstallation.
- Abgenommene Kopfzeile und Originalgrafiken unverändert: WEATHER STATION, transparentes Emblem, feine Bronze-Editionsschrift #d0ba89. Eine Kopfzeile. Offizielles Produktemblem separat erhalten.
- Originalentwicklung und ursprünglicher Urheber: Christian Köhler. Lizenz und Rechte Dritter respektieren; keine eigenmächtige Lizenzänderung.
- Bestehendes Freigabeprotokoll docs/FINAL-PIPELINE.md bleibt verbindlich. Fortsetzungsbefehl allein autorisiert weder Promotion auf main noch Veröffentlichung, noch HACS-Standardkatalog-Antrag. Keine Kontrollanträge mit fingierten Bestätigungen.

## Blöcke und Status

| Block | Status | Nachweis / nächste Aktion |
|---|---|---|
| 1. Bestand & Branding | geprüft | DEV c6d6ce72226c976405d7bd0aa52f5e1f8070a675, V3.0.16; FINAL-main 3ee40fdb500c2eb7ae4671b9e0bba52ab925fec2. Produktembleme 32–2048 px in docs/assets/branding, native brand/icon.png und icon@2x.png im DEV. Nutzer-Smartphone-Screenshot zeigt gewünschtes Branding. |
| 2. HACS-Dokumentation | Entwurf gespeichert | .github/release-tools/README-FINAL.template.md und candidate.py auf diesem Arbeitsbranch. Native Installationsschritte, Dashboard-Beispiele, Lizenzhinweis, keine alten Installationsschritte. HACS-Metadaten hide_default_branch, Mindest-HA 2026.9.0 als bisherige Testbasis. Noch nicht in main gemergt, nicht im realen HACS getestet. Repo-Beschreibung/Topics, Brandanzeige und endgültige Release Notes separat prüfen. |
| 3. DEV-QA | offen / blockierend | Run 47678204799: 162 Chromium-Prüfungen, 8 HA-Core-Prüfungen bestanden; WebKit Kopierfeedback im Project-Hub-iframe scheitert weiterhin (leerer Status card). Reproduzieren, Ursache beheben, Browser- und Clipboard-Test ohne Umgehung, komplette CI inkl. DRA-Rückfall und Standalone. Neue DEV-Version, falls Code geändert wird. Reale Geräteabnahme iPad, direkter Dashboard-Kaltstart und Kopieren separat bestätigen. |
| 4. Lizenz & Freigabekandidat | offen | Rechteprüfung, exakte Lizenz-/SHA-Freigabe, Release Notes und Quell-SHA durch Betreiber bestätigen. HACS-Standardkatalog verlangt OSI-Lizenz: https://www.hacs.xyz/docs/publish/include/ ; aktuelle Gemeinschaftslizenz ist nicht OSI. Custom Repository ist gesondert möglich, tatsächliche Installation validieren. Keine Lizenzänderung ohne Auftrag. |
| 5. Vorbereitung & Archive | offen | Arbeitsbranch prüfen, genehmigte Änderungen in main übernehmen, vorhandene prepare-Pipeline ausführen, exakte Quellversion transferieren und Candidate-QA/Hassfest/HACS-Prüfungen absolvieren. PRE_MERGE-ZIP und Bundle unabhängig sichern/verifizieren; keine erfundene Offsite-Bestätigung. |
| 6. Promotion & Veröffentlichung | gesperrt bis Freigabe | Explizite Autorisierung je bestehendem Runbook, SHA-genaue Promotion, post-promotion QA, Golden Master unabhängig sichern, Release-Tag/Assets verifizieren, erst dann veröffentlichen. Keine Überschreibung von Tags. |
| 7. Project Hub & Abschluss | offen | Offizielle interaktive FINAL-Demo in Versionsarchiv, bisherige Demos behalten, korrekte öffentliche Links, HACS-Installations-/Update-Smoke-Test, Abschlussbericht und Rückfallreferenz. |

## Nächster Schritt

Block 3: [Diagnose-CI 47680595770](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47680595770) abfragen und Ereignisspur auswerten. Nur bei nachgewiesenem Fehler die minimale Korrektur vornehmen; keine Änderung am abgenommenen Design. Der Ausgangsstand V3.0.16 bleibt unter release-baseline/v3.0.16-approved und SHA c6d6ce72226c976405d7bd0aa52f5e1f8070a675 erhalten. Vor jeder Freigabe tatsächlichen CI-Stand neu abfragen. Danach Block 2 abschließend auf HACS prüfen und Block 4 vorbereiten. Der vorbereitete README-Entwurf wird vom Release-Generator auf diesem Arbeitsbranch genutzt; noch keine Release-Ausführung.

## Fortsetzungsprotokoll

Nach jedem Block hier Datum, bearbeitete Dateien, Commit-SHA, Testnachweise, offene Fehler und nächsten Schritt ergänzen. Unbestätigte Resultate bleiben offen. Der Branch ist öffentlich einsehbar, aber kein veröffentlichter FINAL-Release. Main und bestehende Tags bleiben bis zur jeweiligen Autorisierung unverändert.

### 2026-12-06 · Finalisierung gestartet

- Betreiber hat die aktuelle Version als Ausgangsstand bestätigt und die Finalisierung gestartet. Dies ersetzt nicht die SHA-gebundenen Freigaben, Rechtebestätigung oder unabhängigen Archivnachweise im bestehenden Runbook.
- Exakten DEV-Stand unter [release-baseline/v3.0.16-approved](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/tree/release-baseline/v3.0.16-approved) gesichert (c6d6ce72226c976405d7bd0aa52f5e1f8070a675). Dies ist eine Git-Referenz, kein unabhängiges Offsite-Archiv.
- Separater QA-Branch final-qa/v3.0.16-clipboard, Commit f1764b4939cbc551873bea44c2d2cd110e27de33: ausschließlich Diagnoseinstrumentierung im Test und separater Workflow; Runtime, Grafiken und Version unverändert. Run 47680595770 gestartet, noch kein Ergebnis. Erfassung tatsächlicher Touch-/Pointer-/Click-Events, Hit-Testing und Clipboard-Zustand beim Fehler. Ursprüngliches Testkriterium bleibt bestehen.
- Entwurf RELEASE-NOTES-FIRST-FINAL.md gespeichert; endgültige Version/Quell-SHA und Testresultate vor Freigabe aktualisieren. HACS-Dokumentation gegen https://www.hacs.xyz/docs/publish/start/ und https://www.hacs.xyz/docs/publish/include/ geprüft; hide_default_branch ist unterstützt, lokale brand/icon.png erfüllt das genannte Branding-Verzeichnis-Kriterium. Keine Standardkatalog-Einreichung unter derzeitiger Nicht-OSI-Lizenz. Custom-Repository-Installation noch nicht tatsächlich geprüft.
- FINAL-main unverändert, kein Tag oder Release erstellt. Fortsetzung: Diagnose-CI abfragen, ggf. gezielten Fix mit erneuter vollständiger DEV-QA erarbeiten, danach Kandidat und Archivvorbereitung.

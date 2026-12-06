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
| 3. DEV-QA | Korrektur bestätigt, vollständige QA läuft | Gegenexperiment 47681288877: je 162 Chromium-/WebKit-Prüfungen bestanden, inkl. echter Taps, Clipboard-Spies, Fallback und CSP-Negativproben. V3.0.17 DEV cf52186bf2ba8b680f61ad6e73d737830a734e45 enthält ausschließlich diesen Fix und Versionsmarker. Vollständiger Lauf 47681818660 offen; reale iPad-/HA-Abnahme, direkter Dashboard-Kaltstart und echtes Clipboard separat. |
| 4. Lizenz & Freigabekandidat | offen | Rechteprüfung, exakte Lizenz-/SHA-Freigabe, Release Notes und Quell-SHA durch Betreiber bestätigen. HACS-Standardkatalog verlangt OSI-Lizenz: https://www.hacs.xyz/docs/publish/include/ ; aktuelle Gemeinschaftslizenz ist nicht OSI. Custom Repository ist gesondert möglich, tatsächliche Installation validieren. Keine Lizenzänderung ohne Auftrag. |
| 5. Vorbereitung & Archive | isolierte Übertragungsprobe läuft | Arbeitsbranch prüfen, genehmigte Änderungen in main übernehmen, vorhandene prepare-Pipeline ausführen, exakte Quellversion transferieren und Candidate-QA/Hassfest/HACS-Prüfungen absolvieren. PRE_MERGE-ZIP und Bundle unabhängig sichern/verifizieren; keine erfundene Offsite-Bestätigung. |
| 6. Promotion & Veröffentlichung | gesperrt bis Freigabe | Explizite Autorisierung je bestehendem Runbook, SHA-genaue Promotion, post-promotion QA, Golden Master unabhängig sichern, Release-Tag/Assets verifizieren, erst dann veröffentlichen. Keine Überschreibung von Tags. |
| 7. Project Hub & Abschluss | offen | Offizielle interaktive FINAL-Demo in Versionsarchiv, bisherige Demos behalten, korrekte öffentliche Links, HACS-Installations-/Update-Smoke-Test, Abschlussbericht und Rückfallreferenz. |

## Nächster Schritt

Zwei parallel laufende Prüfungen zuerst abfragen: [FINAL-Rehearsal 47682167353](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47682167353) und [vollständige V3.0.17-DEV-QA, Run 47681818660](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47681818660) abfragen. Die bestätigte WebKit-Korrektur ist versioniert (Commit cf52186bf2ba8b680f61ad6e73d737830a734e45). Bei Fehlern tatsächliche Logs auswerten. Bei Erfolg alle Nachweise (Chromium/WebKit, native HA, DRA-Rückfall, Standalone, SHA256) übernehmen, Geräteabnahme und Rechte-/HACS-/Archiv-Gates gemäß Runbook vorbereiten. Keine automatische Promotion oder Veröffentlichung. Die bestätigte V3.0.16 bleibt unter release-baseline/v3.0.16-approved unverändert erhalten.

## Fortsetzungsprotokoll

Nach jedem Block hier Datum, bearbeitete Dateien, Commit-SHA, Testnachweise, offene Fehler und nächsten Schritt ergänzen. Unbestätigte Resultate bleiben offen. Der Branch ist öffentlich einsehbar, aber kein veröffentlichter FINAL-Release. Main und bestehende Tags bleiben bis zur jeweiligen Autorisierung unverändert.

### 2026-12-06 · Finalisierung gestartet

- Betreiber hat die aktuelle Version als Ausgangsstand bestätigt und die Finalisierung gestartet. Dies ersetzt nicht die SHA-gebundenen Freigaben, Rechtebestätigung oder unabhängigen Archivnachweise im bestehenden Runbook.
- Exakten DEV-Stand unter [release-baseline/v3.0.16-approved](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/tree/release-baseline/v3.0.16-approved) gesichert (c6d6ce72226c976405d7bd0aa52f5e1f8070a675). Dies ist eine Git-Referenz, kein unabhängiges Offsite-Archiv.
- Separater QA-Branch final-qa/v3.0.16-clipboard, Commit f1764b4939cbc551873bea44c2d2cd110e27de33: ausschließlich Diagnoseinstrumentierung im Test und separater Workflow; Runtime, Grafiken und Version unverändert. Run 47680595770 gestartet, noch kein Ergebnis. Erfassung tatsächlicher Touch-/Pointer-/Click-Events, Hit-Testing und Clipboard-Zustand beim Fehler. Ursprüngliches Testkriterium bleibt bestehen.
- Entwurf RELEASE-NOTES-FIRST-FINAL.md gespeichert; endgültige Version/Quell-SHA und Testresultate vor Freigabe aktualisieren. HACS-Dokumentation gegen https://www.hacs.xyz/docs/publish/start/ und https://www.hacs.xyz/docs/publish/include/ geprüft; hide_default_branch ist unterstützt, lokale brand/icon.png erfüllt das genannte Branding-Verzeichnis-Kriterium. Keine Standardkatalog-Einreichung unter derzeitiger Nicht-OSI-Lizenz. Custom-Repository-Installation noch nicht tatsächlich geprüft.
- FINAL-main unverändert, kein Tag oder Release erstellt. Fortsetzung: Diagnose-CI abfragen, ggf. gezielten Fix mit erneuter vollständiger DEV-QA erarbeiten, danach Kandidat und Archivvorbereitung.

### 2026-12-06 · Block 3 fortgesetzt

- Diagnose 47680595770 reproduziert: 320 px, card; Fokus korrekt, Ereignisliste leer, Clipboard leer, Status leer. QA-Artefakt 16000324090. Das entspricht dem dokumentierten [WebKit-Bug 218086](https://bugs.webkit.org/show_bug.cgi?id=218086) (parent-installed listeners in sandboxed srcdoc ohne allow-scripts). Ursache stark gestützt, noch nicht durch erfolgreiches Gegenexperiment bestätigt.
- Isolierter Korrekturversuch 1dbba14e9ff132e30db8b76ed2d6bd5107b7e887 auf final-qa/v3.0.16-clipboard. Statisches, vertrauenswürdiges srcdoc erhält restriktive CSP (script-src 'none', default-src 'none', nur lokale/data-Bilder und Inline-CSS erlaubt, keine Formulare/Frames/Netzverbindungen); sandbox erhält allow-scripts ausschließlich zur Ermöglichung der vertrauenswürdigen Host-Listener. Keine neuen eingebetteten Skripte. Inline-Skript- und Inline-Handler-Negativprobe ergänzt, echte Tap-/Clipboard-Kriterien unverändert. Chromium und WebKit in Matrix gestartet. [CI](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47681288877), Status bei Abfrage: in_progress / kein Ergebnis.
- Wichtig: isolierter Versuch, nicht DRA-installierbar; Manifest-Hashes bewusst nicht aktualisiert, keine Versionsänderung. Bei erfolgreichem Gegenexperiment versionierte Korrektur mit Hash-Parität und kompletter QA erstellen. Reale Geräteabnahme bleibt offen. Originale V3.0.16 und FINAL-main unverändert. Keine Veröffentlichung.

### 2026-12-06 · WebKit-Korrektur bestätigt und versioniert

- Gegenexperiment 47681288877: Jobs 146182690337 und 146182690567 beide erfolgreich, je 162 Browserprüfungen. QA-Artefakte 16000379604 (Chromium) und 16000942755 (WebKit). Ereignis-/Clipboard-Kriterien unverändert; restriktive CSP verhindert Inline-Skripte und Inline-Handler. Clipboard-Spy und Fallback geprüft, keine Behauptung über reales iPad-/OS-Clipboard.
- V3.0.17 DEV cf52186bf2ba8b680f61ad6e73d737830a734e45 auf feature/v1.3-premium-redesign gespeichert. Ausschließlich getesteter CSP-/Sandbox-Fix und Versions-/Cache-Marker; Quelle/Runtime gespiegelt, SHA256 aktualisiert. Tests sichern exakten About-Diff und unveränderte Karte außer Version sowie sämtliche Assets gegenüber V3.0.16. Vollständiger CI-Lauf 47681818660 gestartet, noch kein Gesamtergebnis. DRA-Version ist verfügbar für DEV, nicht für PROD. Nutzer hatte V3.0.16 als Ausgangsstand bestätigt; V3.0.17 als minimaler technischer Qualitätskandidat ist separat vor FINAL zu bestätigen, keine neue Designentscheidung.
- FINAL-main bleibt bei 3ee40fdb500c2eb7ae4671b9e0bba52ab925fec2. Kein Release und kein Tag. Nächster Aufruf: vollständigen CI-Lauf 47681818660 abfragen und tatsächliche Ergebnisse auswerten.

### 2026-12-06 · Parallelvorbereitung bei laufender V3.0.17-QA

- V3.0.17-Gesamt-CI 47681818660 bei Abfrage noch in_progress; keine neuen bestandenen Ergebnisse behauptet.
- Transfer-Prüfung würde die neuere, endungslose Integrationsdatei LICENSE ablehnen. Exakt diesen Dateinamen erlaubt, alle übrigen Erweiterungs-/Pfad-/Geheimnisregeln bleiben unverändert. Root-Lizenz/Autoren-/Branding-/Copyright-/Drittanbieterdateien auf dem Vorbereitungsbranch byteidentisch aus dem gepinnten DEV-Stand übernommen, mit Integration abgeglichen; kein Rechtefreigabe-Attest. README-FINAL verweist zusätzlich auf den vollständigen Quellstand und Rechte Dritter.
- Read-only Rehearsal für SHA cf52186bf2ba8b680f61ad6e73d737830a734e45 auf release-preparation/first-final angelegt: mode=rehearsal, operator_acceptance=false, redistribution_review=false, release_notes_approved=false, license_sha256=null. Separater Workflow mit nur contents:read; Transfer und Candidate-Prüfung erfolgen in isoliertem Klon. Unabhängige Vorab-Sicherung/Operatorabnahme sind dadurch nicht ersetzt. Promotion- und Publish-Controller unverändert, main unverändert. Nicht für echte Promotion zulässig.
- Rechteprüfung bleibt offen: THIRD_PARTY_NOTICES.md dokumentiert CK-Logo/Project-Hub-Assets und weist ausdrücklich auf noch erforderliche vollständige Quellcode-/Grafik-/Redistributionsprüfung hin. Keine pauschale Rechtebestätigung. Vor tatsächlichem Prepare exakte Lizenz-/SHA-/Rechte-/Geräte-/Release-Notes-Freigaben einholen.
- Nächste Aktion: tatsächliche DEV-CI und isolierte Rehearsal-CI auswerten, bei Bedarf Release-Werkzeug korrigieren, anschließend Gates gemäß Runbook bearbeiten. Keine Veröffentlichung.

- Rehearsal-Commit 030af4aa1832a8d2747508c7c1655e2b1704425d; [Run 47682167353](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47682167353) bestätigt in_progress. V3.0.17-Gesamt-CI ebenfalls in_progress, Schritt Execute actual versioned QA. FINAL-main erneut geprüft: 3ee40fdb500c2eb7ae4671b9e0bba52ab925fec2 unverändert. Nächster Aufruf: beide Runs prüfen. Die Rehearsal-Artefakte sind ausdrücklich nicht für Promotion zugelassen; weder reale Abnahme noch Rechte-/Lizenzfreigabe noch unabhängige Archivierung attestiert.

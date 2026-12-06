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
| 3. DEV-QA | automatisiert vollständig bestanden | Run 47681818660: 15 Testgruppen, 162 Chromium + 162 WebKit, 8 HA-Core, 266 remote verifizierte Integrationsdateien, DRA-Rückfall und Standalone erfolgreich. Reale Geräteabnahme bleibt offen. |
| 4. Lizenz & Freigabekandidat | Betreiberfreigabe erteilt | Rechteprüfung, exakte Lizenz-/SHA-Freigabe, Release Notes und Quell-SHA durch Betreiber bestätigen. HACS-Standardkatalog verlangt OSI-Lizenz: https://www.hacs.xyz/docs/publish/include/ ; aktuelle Gemeinschaftslizenz ist nicht OSI. Custom Repository ist gesondert möglich, tatsächliche Installation validieren. Keine Lizenzänderung ohne Auftrag. |
| 5. Vorbereitung & Archive | DEV-Archiv extern gesichert; Prepare PASS; externe PRE_MERGE-Sicherung ausdrücklich erlassen | Arbeitsbranch prüfen, genehmigte Änderungen in main übernehmen, vorhandene prepare-Pipeline ausführen, exakte Quellversion transferieren und Candidate-QA/Hassfest/HACS-Prüfungen absolvieren. PRE_MERGE-ZIP und Bundle unabhängig sichern/verifizieren; keine erfundene Offsite-Bestätigung. |
| 6. Promotion & Veröffentlichung | Promotion erfolgreich; Runtime PASS, Hassfest-Korrektur in Prüfung | Explizite Autorisierung je bestehendem Runbook, SHA-genaue Promotion, post-promotion QA, Golden Master unabhängig sichern, Release-Tag/Assets verifizieren, erst dann veröffentlichen. Keine Überschreibung von Tags. |
| 7. Project Hub & Abschluss | FINAL-Demo isoliert vorbereitet und getestet | Offizielle interaktive FINAL-Demo in Versionsarchiv, bisherige Demos behalten, korrekte öffentliche Links, HACS-Installations-/Update-Smoke-Test, Abschlussbericht und Rückfallreferenz. |

## Nächster Schritt

Promotion 47685722353: Übertragung PASS; Post-Runtime (8 HA-Core, 4 Node-Regressionen, Chromium/WebKit) PASS; Hassfest FAIL wegen ausschließlich Manifest-Schlüsselreihenfolge, HACS und Golden Master dadurch nicht ausgeführt. Main weiterhin 5fbe53d9cd2c1afc69823876a336224344444486. [Isolierte Manifestkorrektur 47686370412](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47686370412) abfragen. Korrigierter direkter Forward-Commit 5ebaaa242daa7d92de45c55fdb11ec0f08618090 enthält semantisch unveränderte manifest.json und Reparatur der FINAL-Generierung plus Reihenfolge-Regression, keine sonstigen Produktänderungen. QA-Control-Commit b7aca56b7ed9b2a8139ffcaf9780cab8f2dda358 prüft exakt diesen Forward-Commit ohne main-Schreibrecht. Bei PASS separate Forward-Freigabe einholen, dann exact-SHA post-repair QA einschließlich Hassfest/HACS, Golden Master und Veröffentlichung gemäß Runbook durchführen. Die ursprüngliche fehlgeschlagene Promotion-Post-QA nicht als grün ausgeben und Publikationscontroller nicht einfach umgehen. Der einmalige PRE_MERGE-Verzicht und übrige Betreiberfreigaben bleiben dokumentiert. Keine Änderung an DEV/PROD. Parallel: [FINAL-Demo-Staging 47686162768](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47686162768) erfolgreich, nur Staging-Artefakt, nicht öffentlich verlinken vor Release; nach Forward-Repair Runtime-Parität erneut verifizieren.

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

### 2026-12-06 · Automatisierte QA abgeschlossen, Grafikurheber bestätigt

- DEV 47681818660 und Rehearsal 47682167353 erfolgreich abgeschlossen. 15 Testgruppen, 324 Browsertests, 8 HA-Core, 266 Integrationsdateien, 230 Runtime-Manifest-Einträge; Rehearsal-Archiv 16001032710. Dokumentation in FIRST-FINAL-REVIEW.md.
- Christian Köhler bestätigt ausdrücklich: „Ich bin der Urheber aller Gewitterradar Grafiken, aller Grafiken. Ich alleine, niemand anderes.“ Die Freigabeakte hält diese Erklärung fest; keine pauschale Code-/Geräte-/Lizenzattestierung. PRO-Quelllizenz und reservierte Markenmaterialien geprüft, historische Rechte unberührt. Keine Änderung der Originalgrafiken oder Lizenz.
- Release Notes auf tatsächlichen V3.0.17-QA-Stand gebracht. Separater read-only Workflow für vollständiges DEV-Quellarchiv inkl. Originalgrafiken, Git-Historie, SHA256 und Byteinventar eingerichtet. Kein tatsächlicher unabhängiger Backupnachweis, bis Dateien extern gesichert und geprüft sind. Main und DEV-Runtime unverändert. Keine Veröffentlichung.

- [Quellarchiv 47683520508](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47683520508) und [erneuter Read-only-Rehearsal 47683520479](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47683520479) bei Abfrage in_progress. Workflow-Commit 9b703dec789925dc71bbcde526554a96cd7c0b8c. Main erneut unverändert bestätigt. Lokaler unabhängiger Abruf konnte hier wegen fehlender DNS-Auflösung für github.com nicht durchgeführt werden; kein unabhängiger Archivnachweis erfunden.

### 2026-12-06 · Vollständiges DEV-Archiv erfolgreich

- Run 47683520508, Job 146189800309 PASS; 1448 Git-Blobs und ZIP-Dateien verifiziert, Git-Bundle geprüft. Artefakt 16001782084, 1584450018 Bytes, Ablauf 2027-01-05. Exakte Größen/Hashes in docs/V3.0.17-SOURCE-ARCHIVE.json und FIRST-FINAL-OPERATOR.md. Lizenz-SHA256 b4ff50b4b8e34b3d4438873aeb35f32d64fa0c4c9ffc75bdd0869da85d2996c2. Keine unabhängige Sicherung bestätigt.
- Freigabeleitfaden erstellt, inkl. konkretem DRA-Gerätetest, Windows-PowerShell-Prüfung beider Sicherungsdateien, SHA-gebundener Lizenz-/Code-/Release-Notes-Bestätigung und getrennter späterer Promotion. Grafikurheberbestätigung gilt bereits. Keine Wiederholung dieser Bestätigung nötig.
- Keine neue Produktänderung, kein neuer Testworkflow, kein Main-Merge und keine Veröffentlichungsanfrage. Das nächste echte Prepare setzt Betreiberangaben voraus; keine weiteren gleichartigen CI-Läufe als Ersatz.

### 2026-12-06 · Wiederholte FINAL-Übertragungsprobe erfolgreich

- Run 47683520479 / Job 146189800492 tatsächlich completed/success. Erneute isolierte Übertragungsprobe bestanden. Keine Promotion-Eignung (rehearsal, license_approved=false). DEV-Quelle cf52186bf2ba8b680f61ad6e73d737830a734e45 und FINAL-main 3ee40fdb500c2eb7ae4671b9e0bba52ab925fec2 unverändert.
- Keine neue unabhängige Archiv-, Geräte- oder Code-/Lizenz-/Notes-Freigabe vom Betreiber erhalten. Nächster Schritt ist die konkrete Betreiberantwort gemäß FIRST-FINAL-OPERATOR.md. Keine zusätzliche CI-Schleife oder Änderung des abgenommenen Produkts. Keine Veröffentlichung.

### 2026-12-06 · Betreiberfreigabe zur tatsächlichen FINAL-Vorbereitung

- V3.0.17-Geräteabnahme, unabhängige Quellsicherung mit geprüften SHA256-Prüfsummen, bestehende Gemeinschaftslizenz, Release Notes und Programmcode-Weitergaberechte vom Betreiber ausdrücklich bestätigt. Dokumentiert in FIRST-FINAL-PREPARE-APPROVAL.md. Nicht als eigener Geräte-/Offsite-Test ausgegeben.
- Prepare-Request mode=prepare mit exakt cf52186bf2ba8b680f61ad6e73d737830a734e45, Lizenz-SHA256 b4ff50b4b8e34b3d4438873aeb35f32d64fa0c4c9ffc75bdd0869da85d2996c2, Operator-/Rechte-/Notes-Freigaben true. Ausschließlich Vorbereitung autorisiert, weitere Promotion-/Publikationsgates bleiben bestehen.

- Main non-force Fast-forward auf f5ef5600ced903c30462f83867b46ce23e62c2b7 verifiziert. Echter Prepare 47684516454 in_progress; ergänzender Transfer-Validierungslauf 47684516533 in_progress. Keine Produktpromotion, kein Tag oder Release. Nächster Aufruf: echten Prepare prüfen, exakte Kandidaten-SHA/Hashes aus PREPARE.json und QA auslesen; externe PRE_MERGE-Sicherung und explizite Promotion-Freigabe einholen. Die Betreiberfreigabe für DEV-Quelle, Lizenz, Rechte und Notes muss nicht erneut abgefragt werden.

### 2026-12-06 · Echter Prepare: Kandidat gebaut, QA läuft

- Run 47684516454, Job 146192932722: Schritt 5 (Prepare candidate and independent archive material) abgeschlossen, Schritt 6 (Execute candidate QA and isolated promotion rehearsal) in_progress. Damit ist der Kandidatenbau einschließlich vorbereiteter Archivmaterialien durchgelaufen; Kandidaten-SHA und Archiv-Hashes noch nicht aus veröffentlichter Evidenz verifiziert. Keine Artefakte bei Abfrage verfügbar.
- Separater Transfer-Validierungslauf 47684516533 PASS, jedoch gemäß Log/dry-run.json ausschließlich historischer V3.0.10-Quellstand f8bc59fdc8caa090a221a138676cfe6468f19bd4 (254 Integrationsdateien, 225 Runtime-Einträge). Nicht mit dem echten V3.0.17-Prepare verwechseln. Keine Änderung des laufenden main, keine neue QA-Schleife.
- Main f5ef5600ced903c30462f83867b46ce23e62c2b7 und DEV cf52186bf2ba8b680f61ad6e73d737830a734e45 erneut verifiziert. Nächster Schritt unverändert: erfolgreichen echten Prepare abfragen, exakte Kandidaten-/PRE_MERGE-Evidenz auslesen, unabhängige Sicherung und ausdrückliche Promotion-Autorisierung einholen. Die bereits erteilten Geräte-/Lizenz-/Code-/Notes-/DEV-Archiv-Freigaben nicht wiederholen. Keine Veröffentlichung.

### 2026-12-06 · Offizieller FINAL-Kandidat bestanden

- Run 47684516454, Job 146192932722 completed/success, alle Schritte grün. Lizenzfreigabe true, tatsächlicher Kandidat 5fbe53d9cd2c1afc69823876a336224344444486, Quell-SHA cf52186bf2ba8b680f61ad6e73d737830a734e45, Base f5ef5600ced903c30462f83867b46ce23e62c2b7. Kandidaten-QA inklusive Node, 8 HA-Core, Chromium/WebKit und lokale Promotion/Tag erfolgreich. Kein Remote-Release.
- Artefakt 16002596433 (736576675 Bytes, bis 05.01.2027), PRE_MERGE 495 Dateien, Kandidat 766 Dateien, Install-Paket 55791158 Bytes. Konkrete Hashes und Sicherungsanleitung in V3.0.17-PREPARE-EVIDENCE.json und FIRST-FINAL-PROMOTION.md. Externe PRE_MERGE-Sicherung und Promotion-Autorisierung offen. Keine weiteren CI-Wiederholungen nötig. Main unverändert.

### 2026-12-06 · Promotion-Autorisierung erhalten, Sicherungsnachweis widersprüchlich

- Betreiber hat die Übertragung des exakten Kandidaten 5fbe53d9cd2c1afc69823876a336224344444486 auf main ausdrücklich autorisiert. Die gleichzeitige Angabe der Sicherungsreferenz „Kein backup“ widerspricht der Bestätigung einer unabhängigen PRE_MERGE-Sicherung. Diese Sicherung wird deshalb nicht attestiert. Keine Wiederholung der Kandidaten-QA und keine erneute Promotion-Autorisierung für den unveränderten Kandidaten nötig.
- Main f5ef5600ced903c30462f83867b46ce23e62c2b7 unverändert. Prepare-Evidenz 16002596433 vorhanden, nicht abgelaufen. Kein Promote-Control-Request angelegt, keine Übertragung. Nächster Schritt: tatsächliche unabhängige Sicherung und Referenz bestätigen oder eine ausdrückliche Änderung der bestehenden Archivrichtlinie separat besprechen; keine fingierte Bestätigung und kein stillschweigendes Umgehen des Runbooks.

### 2026-12-06 · PRE_MERGE-Ausnahme und autorisierte Promotion

- Betreiber erklärt ausdrücklich: „Ich verzichte ausdrücklich auf die zusätzliche externe PRE-MERGE-Sicherung und möchte die Archivierungsrichtlinie entsprechend anpassen. Das vorhandene GitHub-Sicherungsarchiv genügt mir. Finalisierung fortsetzen.“ Vorherige exakte Kandidaten-Autorisierung gilt weiterhin. Keine unabhängige PRE_MERGE-Sicherung attestiert.
- Einmalige Ausnahme nur für V3.0.17, Prepare 47684516454, Artefakt 16002596433, Kandidat 5fbe53d9cd2c1afc69823876a336224344444486. Control-Branch ops/wsp-final-promote/v3.0.17-5fbe53d9cd2c, Commit 83bd51c32a679e6dcc9e8e747e7f4e9d4b2d689d, direkt vom geprüften Main f5ef5600ced903c30462f83867b46ce23e62c2b7. Zwei geänderte Dateien (promote.json und begrenzt angepasster promotion.py), damit Kandidat und main vor Promotion unverändert bleiben. Alle sonstigen Gates unverändert; negative Selbsttests im Controller vor Schreiboperation. GitHub-Archiv-Identität und Hashes werden erneut verifiziert. 
- Promotion-Run 47685722353 bei Abfrage in_progress, main noch f5ef5600ced903c30462f83867b46ce23e62c2b7. Post-QA, Golden Master und Veröffentlichung noch nicht bestätigt. Keine weiteren Freigaben zur PRE_MERGE-Ausnahme oder zur exakten Promotion nötig.

- Promotion-Job 146196674445 completed/success, Selbsttests und erneute GitHub-Archivverifikation PASS. PROMOTION-Artefakt 16003001514. Remote-main 5fbe53d9cd2c1afc69823876a336224344444486 tatsächlich verifiziert. Post-QA-Job 146196802021 läuft. Keine Veröffentlichung. Nächster Aufruf: Post-QA/Hassfest/HACS und Golden-Master-Job im Run 47685722353 prüfen; bei PASS echte Golden-Master-Evidenz und separate Freigabe zur Veröffentlichung vorbereiten.

### 2026-12-06 · Post-QA Runtime bestanden; Hassfest-Formatfehler

- Promotion 47685722353, Post-Job 146196802021: 8 HA-Core, 4 Node-Regressionen und Chromium/WebKit ohne Seiten-/Runtime-Fehler bestanden. Hassfest meldete ausschließlich „Manifest keys are not sorted correctly: domain, name, then alphabetical order“. HACS übersprungen; Golden-Job 146197793305 skipped. Kein Release. Ursache: candidate.py serialisiert generisch sort_keys=True, wodurch domain/name nicht vorne stehen. DEV-Manifest war korrekt, keine Änderung der Werte nötig.
- Direkter, noch nicht nach main übertragener Forward-Commit 5ebaaa242daa7d92de45c55fdb11ec0f08618090: nur Reihenfolge im Integrationsmanifest und dauerhaft korrekter Manifest-Writer plus Verify-Candidate-Regression. QA-Branch release-preparation/final-manifest-fix-v3.0.17, Commit b7aca56b7ed9b2a8139ffcaf9780cab8f2dda358, Run 47686370412 zuletzt queued, Prüfung exakter Diff/semantischer Parität und tatsächlicher Hassfest/HACS-Validierung. Main vorerst unverändert; separat genehmigte Forward-Korrektur erforderlich, kein Tag oder Release.
- Parallel versionsgebundene öffentliche Demo im isolierten Branch release-preparation/final-demo-v3.0.17, Commit 6a08799cf0504d840fa7c460026ab5bd375abb37 vorbereitet. Run 47686162768 completed/success, exakte Runtime des ursprünglichen FINAL-Kandidaten, simulierte Sensoren, native Demo, CSP und Versionsauswahl; frühere Demos byteidentisch erhalten. Kein Pages-/Project-Hub-Publish. Staging-Artefakt erst nach tatsächlichem Release und erneuter Parität mit korrigiertem FINAL verwenden. Keine Übernahme von DEV-Historie oder persönlicher Konfiguration.

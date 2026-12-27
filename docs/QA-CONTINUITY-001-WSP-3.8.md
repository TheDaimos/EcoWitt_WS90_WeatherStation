# Weather Station Premium 3.8 – Finalisierung 27.12.2026
Status: isolierter FINAL-Kandidat V3.8.65 vorbereitet; nicht veröffentlicht. Keine Installation oder VM-Änderung. V3.8.65 bleibt als numerische Versionsidentität erhalten (entspricht SOURCE = FINAL im verbindlichen Runbook; kein Downgrade auf 3.8.0).
 
## Festgeschriebene Ausgangslagen
- DEV: TheDaimos/EcoWitt_WS90_WeatherStation_Pub, develop/v3.8 und WSP-3.8.xx: 182ba4aa8644131087314b0762e0c19b178b14a3.
- FINAL: TheDaimos/EcoWitt_WS90_WeatherStation main: 45f6e186f1b6ade94d566041714965e5693f64cc, Release v3.7.13: 26ad6b4185b1356a6bfb686de175a311c4ef6855.
- WR 1.0.7 FINAL: 738bd172021172e4d8899fe85edd6aef6acde23c; Installations-ZIP SHA-256 a5810174e37295d73031e2b28fba8887b2fafe7df67e9fb01a27b6cbe3333815.
- DEV-Quellarchiv 959534622 Bytes; SHA-256 a64780190103584390a71862973b58dec36cd588967afbe02e999c3fc8e6eff0. Lokal erstellt, nicht als unabhängige externe Archivierung attestiert.
- Candidate-ZIP 389 ausschließlich verfolgte Integrationsdateien, 110666993 Bytes, SHA-256 051ff346b4f42016cc1c2d444605f7dddfd60a4ba109380a956280d156a74454. ZIP-CRC und alle Paketbytes gegen Kandidaten gelesen. Nicht zur Installation freigegeben.
- QA auf vorhandenem Zweig ops/reusable-final-pipeline, Commit 37af79eb57d6fb64cb106a8a13c2b829d831f684: https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/52038374850. Read-only, keine öffentliche Promotion. Historischer erster Lauf 52038258228, durch Korrektur der historischen Git-Referenz ersetzt. Keine neuen Zweige.

## QA-CONTINUITY-001 – Ursachen und Korrekturen
Original DEV 236/251 Node-Prüfungen; 15 Fehlschläge. Unveränderte historische Lizenz b4ff50b4b8e34b3d4438873aeb35f32d64fa0c4c9ffc75bdd0869da85d2996c2. Reconciliation-Patch gegen exakten Quellstand beigefügt. Keine Änderungen an Wetterbewertung, Sensoridentitäten, Grafikassets, Verhalten von DWD/OPERA und About/Footer.
- 23→32 Sensorrollen und fehlender historischer Default hide_sunrise_ice_possible: false: dieselbe unabhängige Katalogkorrektur wie in FINAL 3.7.13. Native HA-Form 62→64, Backup 31→32, alter 3.0.3-Identitätswert an Ziel gebunden. 
- Stale Modulversion 3.8.59 in pro-diagnostics.js auf 3.8.65; FINAL-Kanal wird in actual packaging gesetzt. Diagnose testet gemischte Version und gemischten Kanal weiterhin negativ.
- DWD-Test importierte alte Cache-URL 3.8.59; DWD-View importiert 3.8.62. Test nutzt dieselbe Modulinstanz.
- Navigation: Test berücksichtigt bereits vorhandene Warning-Center-Aufräumaktion; Parent-Restore bleibt verpflichtend.
- Fünf historische About-Tests aus 3.0.12–3.0.16 mit vor 3.0.17 geltenden Sandbox-Erwartungen; auf dokumentierten WebKit-Fix mit CSP script-src 'none', object-src 'none' umgestellt. Die in 3.0.15 ersetzte manuelle Dashboard-Ressourcenregistrierung (5 Kopierfelder) wird nicht wieder eingeführt; aktuelle native Registrierung und drei Kopierfelder werden geprüft. Die ursprünglichen historischen Tests bleiben im Git-Verlauf.
- Root-/Installations-THIRD_PARTY_NOTICES differierten nur in Einführungsnummer; vereinheitlicht und Quellenangabe unterhalb Karte korrekt beschrieben. Keine Neu-Lizenzierung oder Unterdrückung von HACS-Lizenzfehlern.
- Node 251/251 in korrigiertem DEV und 251/251 am tatsächlichen lokalen FINAL-ESM; remote Node ebenfalls erfolgreich. Python 88/88 reine Unit-Tests jeweils im DEV und am lokalen FINAL-Paket.
- Tatsächlich veröffentlichter WR: exakter ZIP-Inhalt gegen isolierte Testumgebung gelesen; 54 Tests + 3 Subtests für Bridge, Warnabdeckung und Rastermosaik bestanden. DWD additive merge_map aus exakt diesem Release ausgeführt: alle neun WSP Referenzrollen vorhanden; Warnfeed und Radar-Ressourcentyp vorhanden. Dies ist Vertrags-/Schnittstellennachweis, nicht echte Quellenverfügbarkeit/Live-HA-Abnahme.
- Keine Grafiken im Kandidaten geändert. 24/24 aktuelle Grafikvarianten laut 3.8.65 Inventar >=4×; das ersetzt keinen vollständigen Altgrafiknachweis.

## Projektseite
Entwurf DE/EN, eigene PRO-Sektion, originaler Footer exakt unverändert, bisherige Demo-Versionen bleiben in der Liste, Version 3.8.65 wäre die neue Standardauswahl. Interaktive Demo verwendet die Runtime des Kandidaten plus gekennzeichnete simulierte WR-Erkennung. Kein Live-Datenversprechen, keine PME. Backup der zu ändernden bestehenden Site-Dateien (und Demo-Archiv-Metadaten) aus exakt 45f6e18, alte Demo-Verzeichnisse bleiben im Git unverändert. Kein Upload der Website vor erfolgreicher Release-Veröffentlichung. 
Zur Reproduktion des Site-Entwurfs prepare_site.py aus Arbeitsordner mit repo und final; für Public Main nach tatsächlicher Promotion den genauen FINAL-Commit in DEMO-PROVENANCE einsetzen und Release-Datum verifizieren. Demo separat testen. 

## Nächster Schritt
1. Exakten Actions-Run prüfen; fehlerhafte neue Prüffälle tatsächlich analysieren. Native HA, Browser und HACS-Befund stehen zum Zeitpunkt dieses Berichts noch nicht fest.
2. Offene reale VM109-Kombinationsabnahme mit WR 1.0.7 FINAL nach dokumentiertem WSP-Prüfplan bestätigen oder Betreiberfreigabe trotz explizit dokumentierter Restlücke erfassen. Keine erfundene Abnahme; bisherige WR-FINAL-Tests allein ersetzen sie nicht.
3. Full 4×-Nachweis für Altgrafiken offen; aktuelle 24 Varianten bestanden. Eigentümerentscheidung zu offenen Altlasten nicht als Nachweis ausgeben.
4. Verbindlichen FINAL-Pipeline-Kandidaten für eigentliche Promotion auf Basis des gespeicherten Patches erstellen (reconciliation in candidate.py separat auditiert; root/installed legal parity und Diagnose-Identity), notwendige unabhängige PRE_MERGE-/Golden-Master-Backups verifizieren, SHA-genau autorisierte Promotion und Veröffentlichung. Keinen Read-only-Rehearsal als echte Prepare-Abnahme verwenden. Keine Tags überschreiben. HACS Custom-Repository und Standardkatalog unterscheiden; keine falsche OSI-Zusage.
5. Projektseite nach tatsächlicher Release-Veröffentlichung synchronisieren und finalen Demo-/Link-Check durchführen. 

## Nachtrag – HA-Harness vom 27.12.2026
Run 52038374850: Kandidat/JS und Chromium/WebKit erfolgreich; HA-Fixtures scheiterten vor Testausführung an `habluetooth.util.recover_adapter` (habluetooth 10.0.1). Historischer Release-Test Run 49028390280 installierte nachweislich habluetooth 7.3.0. Der neue Read-only-Workflow-Commit 49af8dd870b857377119fd2fdc1c2c64459c4c94 übernimmt diese feste Version und trennt die reinen Unit-Tests von der nativen HA-Fixture-Laufzeit. Kein Produktcode dafür verändert. Die Wiederholungsprüfung ist bis zur Abfrage offen. Künftige Release-QA sollte die proven Python/HA/Harness-Abhängigkeiten versionsgebunden übernehmen, statt historische Testfehler neu zu eröffnen.

# Erste FINAL · Freigabeakte V3.0.17

Stand 2026-12-06. Quellstand `cf52186bf2ba8b680f61ad6e73d737830a734e45`. Ziel: `TheDaimos/EcoWitt_WS90_WeatherStation`, geplantes Release `v3.0.17`. V3.0.16 wurde als Ausgangsstand bestätigt. V3.0.17 enthält ausschließlich den erfolgreich geprüften WebKit-Fix und Versionsmarker. Keine Veröffentlichung.

## Tatsächlich ausgeführte automatisierte QA

| Prüfung | Ergebnis | Evidenz |
|---|---|---|
| Vollständige DEV-QA | 15 Testgruppen PASS | [47681818660](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47681818660) |
| Browser | Chromium 162, WebKit 162 PASS | Job 146184386438 |
| HA-Core | 8 PASS | derselbe Job |
| DRA | Staging/Rückfall und 266 remote verifizierte Dateien PASS | derselbe Job |
| Standalone | Chromium/WebKit PASS | derselbe Job |
| Isolierter FINAL-Kandidat | 266 Integrationsdateien, 230 Runtime-Manifest-Einträge, SHA-/Archivprüfung PASS | [47682167353](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47682167353), Job 146185494601 |
| Candidate QA | 8 HA-Core, Node-Regressionsprüfungen, Chromium/WebKit und lokale Tag-/Promotion-Probe PASS | derselbe Job |
| Reale HA-/iPad-/HACS-Installation | OFFEN | keine echte Betreiberinstallation durchgeführt |
| HACS/Hassfest im echten FINAL-Repository | OFFEN | vorgesehene Post-Promotion-Prüfungen; kein Standardkatalog-Antrag |

DEV-QA-Artefakt [16001342297](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47681818660/artifacts/16001342297), DEV-Liefernachweis [16001641894](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/actions/runs/47681818660/artifacts/16001641894). Rehearsal-Evidenz [16001032710](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47682167353/artifacts/16001032710) (736477984 Bytes). Isolierter Rehearsal-Candidate fa781504947f6181a2900bdf1223e19d1d2550c5, license_approved=false. **Nicht promoten**; dies ist nur ein Testkandidat.

## Rechte und Herkunft

### Ausdrückliche Urheberbestätigung des Betreibers

Am 2026-12-06 erklärt Christian Köhler im Zuge der FINAL-Vorbereitung wörtlich:

> Ich bin der Urheber aller Gewitterradar Grafiken, aller Grafiken. Ich alleine, niemand anderes. Setzte die Finalisierung fort

Damit ist die zuvor offene Urheberfrage der übernommenen GewitterRadar-Grafiken laut ausdrücklicher Erklärung des Rechteinhabers beantwortet. Seine Anweisung zur Fortsetzung und früheren Verwendung dieser Originalgrafiken wird als Zustimmung zu deren bestimmungsgemäßer Einbindung in Weather Station Premium dokumentiert. Keine Änderung der grafischen Originale und keine Änderung bestehender Lizenzen. Die Erklärung betrifft Grafiken; sie wird nicht als pauschaler Nachweis für Rechte an etwaigem fremden Code oder als Bestätigung nie durchgeführter Geräteprüfungen interpretiert.

| Bestandteil | Eingesehene Quellen und Befund |
|---|---|
| WSP-Gemeinschaftslizenz | [LICENSE](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation_Pub/blob/cf52186bf2ba8b680f61ad6e73d737830a734e45/LICENSE), Git-Blob 0e3e7be4d0dbdad67f710eba5568b306d0aa4f77; Root/Integration identisch. Private Nutzung; kein OSI-Open-Source-Status; historische Rechte und Drittrechte bleiben bestehen. SHA256 des erfolgreich verifizierten Quellarchivs: `b4ff50b4b8e34b3d4438873aeb35f32d64fa0c4c9ffc75bdd0869da85d2996c2`. |
| GewitterRadar CK-Logo und Project-Hub-Darstellung | WSP THIRD_PARTY_NOTICES.md; GR-Lizenz tatsächlich gelesen an 0af52b6ad2d351c8bcabc1b747fb3280af6dfd0c und a5721d6978122a9984001937467260bc12e57ee4, jeweils Blob 14d5e0774bd5a72afa40f732c802ec24efc5ab0e. Grafiken: Betreiber als alleiniger Urheber bestätigt. |
| PRO-Chevrons | [PRO COPYRIGHT.md](https://github.com/TheDaimos/gewitterradar-pro-dev/blob/2e0aea85db7ce8c2724bd49bf55e21af91047292/COPYRIGHT.md) Blob 6abcf358f371a4ba6fd56ec82eadbadb7f7c16bc: Code GPL-3.0-only, Icons/Grafiken ausdrücklich vorbehalten. AUTHORS.md nennt Christian Köhler. WSP artwork/compass-chevron/README.md und runtime-original/README.md dokumentieren Quellen; Rastermodule Blobs ed7ac751376e2a070562c788f80bc4946d62f257 und 0eb093e58161e0fd7259350e737b762eaa19c56e. Grafikurheber bestätigt. Historische GPL-Rechte am Code bleiben unberührt. |
| GewitterRadar-Kompass / UI-Code | frontend/compass.js bezeichnet sich als Adaption des ursprünglichen GR-Kompasses, SVG- und Federmechanik. Grafiken von Betreiber bestätigt. Die Frage möglicher fremder Codebeiträge ist getrennt von Grafikurheberschaft. |
| Wetterbilder und Originale | artwork/aie/golden-master/README.md: 38 vom Betreiber bereitgestellte Originale, SHA-Manifest. artwork/weather-states/import-report.json: 126 Eingaben, 124 eindeutige Kandidaten, 113 aktiv, 3 Konflikte archiviert, 8 bestehend. Die Betreibererklärung lautet „aller Grafiken“. Keine Konfliktarchive in Runtime übernehmen. |
| Wetterglas | Module weather-effects.js, weather-effects-classic.js und weather-effects-plus.js: prozedural, keine Stockbilder, keine externen Laufzeitbibliotheken im geprüften Modulheader. |
| Home Assistant / weitere Bestandteile | HA-Integration verwendet öffentliche HA-Schnittstellen, manifest requirements leer, HA selbst separat. Fremdrechte/Quellcode-Scan und Wahrung vorhandener Notices getrennt prüfen. Leere requirements ist kein Nachweis vollständiger Rechtefreiheit. |

Ergebnis: Grafikurheberschaft durch Betreiber bestätigt; Lizenz- und Herkunftsvermerke bleiben erhalten. Keine pauschale abschließende Rechtsfeststellung. Die gewählte Gemeinschaftslizenz bleibt unverändert. HACS-Custom-Repository ist Ziel; keine OSI-Standardkatalogaufnahme zugesagt.

## Reale Abnahme (Betreiber, DEV VM109)

1. V3.0.17 DEV per DRA installieren, HA neu starten, Browser/Companion vollständig neu laden; Version im goldenen Info-i verifizieren.
2. Direkt Dashboard aufrufen, ohne zuvor WSP-Seitenpanel zu öffnen. Karte muss laden.
3. Über Weather Station Premium → Dashboard-Tipps: Einzelkarte, Vollbild-View und vollständiges Dashboard auf Smartphone und iPad kopieren; einfügen, YAML und Rückmeldung prüfen. Keine alte Ressourcenanleitung. Originale goldene Schriftrollen und Branding erhalten.
4. Normale Messwertaktualisierung und Diagnoseanzeigen kontrollieren; keine unerwartete Änderung an vorhandenen Zuordnungen oder AIE-Effekten. iPad/Telefon ohne abgeschnittene Kopfzeile prüfen.
5. Resultate als bestanden/fehlgeschlagen dokumentieren, keine ungetesteten Punkte bestätigen.

## Vorbereitung und Archive

- [Release Notes](RELEASE-NOTES-FIRST-FINAL.md), [HACS-README-Entwurf](../.github/release-tools/README-FINAL.template.md).
- Exakte Quellversion V3.0.17, Lizenz, verbleibende Code-/Weitergaberechte und tatsächliche Betreiberabnahme vor echtem Prepare bestätigen. Keine Gleichsetzung mit automatisierten Tests.
- Vollständiges DEV-Archiv erfolgreich erstellt und geprüft: 1448 Dateien, ZIP und Bundle, [Artefakt 16001782084](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47683520508/artifacts/16001782084). Konkrete Prüfsummen und Anleitung: [Freigabe- und Sicherungsschritte](FIRST-FINAL-OPERATOR.md). Unabhängige Sicherung noch nicht bestätigt.
- Echte PRE_MERGE- und Golden-Master-Archive erst aus den autorisierten Prepare-/Promotion-Runs herunterladen, Hashes vergleichen und außerhalb GitHub speichern. Rehearsal nicht als echten Prepare verwenden.
- Nach Freigaben bestehenden Runbook-Prozess nutzen. FINAL-main und PROD unverändert.

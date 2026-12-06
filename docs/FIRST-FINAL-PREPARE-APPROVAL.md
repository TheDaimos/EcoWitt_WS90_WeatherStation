# Erste FINAL · Betreiberfreigabe zur Vorbereitung

Datum: 2026-12-06. Ziel: TheDaimos/EcoWitt_WS90_WeatherStation, Version 3.0.17, exakter DEV-Quellstand `cf52186bf2ba8b680f61ad6e73d737830a734e45`. Bezug: Freigabe- und Sicherungsleitfaden, vollständige DEV-QA 47681818660, Rehearsals 47682167353 und 47683520479, DEV-Quellarchiv 47683520508 (Artefakt 16001782084).

## Erklärung des Betreibers

> Ich bestätige die tatsächliche Geräteabnahme der V3.0.17 DEV, die unabhängige Quellsicherung mit geprüften SHA256-Prüfsummen sowie die Gemeinschaftslizenz, Release Notes und Weitergaberechte am Programmcode. Finalisierung fortsetzen.

Diese ausdrückliche Bestätigung wird als Betreiberfreigabe für die echte Prepare-Stufe gemäß FINAL-PIPELINE.md dokumentiert. Die Geräteabnahme und externe Sicherung sind vom Betreiber bestätigt, nicht durch die Release-Automation unabhängig beobachtet. Kein konkreter externer Speicherpfad wurde angegeben. Die Erklärung betrifft das im vorherigen Freigabeleitfaden identifizierte Quellarchiv und dessen ZIP-/Bundle-Prüfsummen (siehe V3.0.17-SOURCE-ARCHIVE.json). Grafikurheberschaft bereits separat bestätigt. Die Gemeinschaftslizenz bleibt unverändert, SHA256 `b4ff50b4b8e34b3d4438873aeb35f32d64fa0c4c9ffc75bdd0869da85d2996c2`. Historische GPL-/Drittrechte bleiben unberührt.

Release-Notes-Text: freigegebener Entwurf mit ausschließlich redaktioneller Aktualisierung der Versions-/Abnahmeangaben, im Prepare-Request enthalten; keine neue Funktionszusage. Mindest-HA 2026.9.0 als geprüfte Basis. HACS-Custom-Repository, keine Standardkatalogzusage.

## Grenze der Freigabe

Der echte Prepare-Workflow wird auf main durch einen nicht erzwungenen Fast-forward der geprüften Vorbereitung samt Freigabeanforderung gestartet. Dabei werden nur vorbereitete Steuerdateien, Dokumentation und Lizenz-/Urheberdateien übernommen; keine Produktpromotion, kein Tag und kein Release erstellt. Die Kandidatenerzeugung und erneute Qualitätssicherung erfolgen in einem isolierten Runner-Klon. Der vom Workflow erzeugte PRE_MERGE-Stand ist zusätzlich unabhängig zu sichern und zu prüfen. Nach erfolgreichem Prepare sind die genaue Kandidaten-SHA, der Sicherungsnachweis und die ausdrückliche Promotion-Autorisierung erforderlich. Golden Master und Veröffentlichung folgen separat. Die PROD-Installation bleibt unverändert.

# Wiederverwendbare FINAL-Pipeline
Stand 2026-12-08. Betreiberentscheidung: V3.5.6-Veröffentlichung pausiert, V3.6.x weiterhin in Entwicklung. Kein neuer Release-Quellstand ausgewählt. Keine Übernahme alter Freigaben.

## Trennung
- DEV develop/v3.5 bleibt Claude/Betreiber überlassen; keine Pipeline-Dokumentationspushes dorthin während laufender DEV-QA.
- Infrastruktur ausschließlich ops/reusable-final-pipeline, Basis FINAL main 024258632ed5e9db86efdda25def33c4663f058f. Keine main-Änderung ohne Freigabe.
- V3.5.6-Probe und Artefakte bleiben als Evidenz erhalten, nicht promotierbar. Der historische Git-Checkout-Fix im Probe-Branch darf als Infrastrukturtest laufen, nicht als Wiederaufnahme der Veröffentlichung.
- Kein automatischer Wechsel auf neuesten DEV-HEAD; explizite immutable Source-SHA, semantische Version, CI-Run-ID und Zielbasis. Version aus Manifest/Build/Runtime vergleichen, nicht erraten.

## Wiederverwendbare Gates
1. Eingabevertrag: exakter SHA, Version, erfolgreiche vollständige CI für genau diesen SHA, keine abgelaufenen oder unpassenden Nachweise. Rehearsal darf ohne Betreiberfreigabe laufen, bleibt strikt nicht promotierbar.
2. Read-only Transfer mit vorhandener Allowlist, Git-Blob/SHA256, Runtime-Manifest, Originalgrafiken und legal parity; dynamisches Inventar statt fester 280/242-Zahlen. Vollständige notwendige Git-Ancestry für historische Regressionen.
3. Isolierter Kandidat auf exakt gepinnter FINAL-Basis; nur überprüfte Metadaten-/Cache-/Channel-Transformationen, Diff-Allowlist, erneute Hashes und unveränderte Assets. Keine DEV/DRA-Dateien im Installationsumfang.
4. Versionsbezogener Testvertrag aus dem gepinnten DEV-Stand: aktuelle Sensor-/Fixture-Verträge, native HA, alle Node-/Layout-/Effekt-/Instrumenten-/Browser-/Demo-Tests, Kandidatenidentität und tatsächliche Runtime. Keine pauschalen Testabschwächungen. Neue Tests in 3.6.x müssen mitgenommen werden. HACS/Hassfest separat; Community-Lizenz nicht als OSI ausgeben.
5. Rehearsal mit lokalem Fast-forward/Tag, ZIP/Bundle und Hashprüfung; keine Remote-Schreibrechte. QA-Evidenz und Kandidat exakt referenzieren.
6. Erst nach echter Geräteabnahme, Rechte- und Release-Notes-Freigabe konkrete Prepare-/Merge-Freigaben; PRE_MERGE und Golden Master gemäß bestätigter Archivierungsrichtlinie. Separate Veröffentlichung; dann Project Hub/Demo und Freeze.

## Umsetzung
- [x] Architektur und getrennten Infrastrukturbranch eingerichtet.
- [ ] Eingabeschema, dynamischer Transfer-Adapter und Tests implementieren.
- [ ] Kandidaten-Transformation und versionsbezogenen QA-Adapter implementieren; historische Fixture-Änderungen explizit dokumentieren.
- [ ] Isolierte read-only CI einschließlich HACS/Hassfest und vollständiger QA; Test mit archiviertem V3.5.6 als Infrastrukturreferenz, nicht Release.
- [ ] Abnahme der Pipeline und späterer neuer Release-Quellstand durch Betreiber.

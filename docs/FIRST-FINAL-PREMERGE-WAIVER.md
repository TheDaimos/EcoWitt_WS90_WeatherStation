# Einmalige PRE_MERGE-Archivrichtlinie · V3.0.17

Datum 2026-12-06. Betreiberentscheidung:

> Ich verzichte ausdrücklich auf die zusätzliche externe PRE-MERGE-Sicherung und möchte die Archivierungsrichtlinie entsprechend anpassen. Das vorhandene GitHub-Sicherungsarchiv genügt mir. Finalisierung fortsetzen.

Diese Entscheidung ändert ausschließlich die externe PRE_MERGE-Sicherung für den bereits autorisierten ersten FINAL-Kandidaten. Sie ersetzt nicht die separate DEV-Quellsicherung (bereits bestätigt) und nicht die Golden-Master-Sicherung oder Veröffentlichungsfreigabe. Kein externer PRE_MERGE-Speicherort behauptet.

- Prepare: 47684516454, erfolgreich.
- Kandidat: 5fbe53d9cd2c1afc69823876a336224344444486.
- GitHub-Artefakt: [16002596433](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47684516454/artifacts/16002596433), Ablauf 05.01.2027, SHA256 und interne ZIP-/Bundle-Digests gemäß V3.0.17-PREPARE-EVIDENCE.json.
- Control-Commit: [83bd51c32a679e6dcc9e8e747e7f4e9d4b2d689d](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/commit/83bd51c32a679e6dcc9e8e747e7f4e9d4b2d689d). Die eng begrenzte Controller-Ausnahme wird nur auf dem Kontrollbranch angewendet, nicht als Produktänderung oder Änderung des bereits geprüften Kandidaten. Der Ausnahmezweig akzeptiert ausschließlich die festgelegten IDs, Version, SHAs und das ausdrückliche Waiver-Objekt, lehnt widersprüchliche externe Bestätigung ab und prüft das GitHub-Artefakt erneut. Alle anderen Prüfungen, einschließlich non-force Fast-forward, bleiben bestehen.
- Promotion: [47685722353](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47685722353). Promotion erfolgreich (Job 146196674445), Waiver-Selbsttests und GitHub-Archivprüfung PASS; main exakt 5fbe53d9cd2c1afc69823876a336224344444486. Post-QA läuft.

**Risiko:** GitHub-Artefakte können ablaufen, gelöscht werden oder bei einem Plattform-/Kontoproblem nicht verfügbar sein. Keine unabhängige Redundanz für PRE_MERGE. Das vorhandene Archiv wird bei späterer erfolgreicher Veröffentlichung weiterhin mit den Release-Assets überprüft und beigefügt. Die normale Archivrichtlinie gilt für alle anderen Releases und den Golden Master weiter.

# Erste FINAL · Noch erforderliche Betreiberfreigaben

**Geplanter Release:** V3.0.17 FINAL, `v3.0.17`. DEV-Quellcommit `cf52186bf2ba8b680f61ad6e73d737830a734e45`. Zielrepository `TheDaimos/EcoWitt_WS90_WeatherStation`. Vollständige automatisierte QA und isolierte Übertragungsprobe erfolgreich. Grafiken: alleinige Urheberschaft bereits vom Betreiber bestätigt. Es fehlt keine weitere Grafikbestätigung.

## 1. Unabhängige Quellsicherung

[GitHub-Archiv herunterladen](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47683520508/artifacts/16001782084) (1,58 GB, verfügbar bis 05.01.2027 UTC). In einen dauerhaft gesicherten Ordner außerhalb GitHub entpacken; die enthaltenen ZIP- und Bundle-Dateien unverändert behalten. Das ZIP enthält den exakten vollständigen Quellbaum, das Bundle seine erreichbare Git-Historie. Kein Installationspaket. Keine Dateien in HA einspielen.

| Datei | SHA256 |
|---|---|
| WSP-V3.0.17-DEV-SOURCE-cf52186bf2ba.zip | `e7d87e2c49af7f7d85bce1a7b57181c2b4902fd2830d61e48d8cdd37a6097b10` |
| WSP-V3.0.17-DEV-HISTORY-cf52186bf2ba.bundle | `7fd193bc8fb3730013cbc6896bb09667f20637c1053eac6b9ec3899b35fd7137` |

Prüfung unter Windows PowerShell, im entpackten Sicherungsordner (keine Änderung an Dateien):

```powershell
$expected = @{
  'WSP-V3.0.17-DEV-SOURCE-cf52186bf2ba.zip' = 'e7d87e2c49af7f7d85bce1a7b57181c2b4902fd2830d61e48d8cdd37a6097b10'
  'WSP-V3.0.17-DEV-HISTORY-cf52186bf2ba.bundle' = '7fd193bc8fb3730013cbc6896bb09667f20637c1053eac6b9ec3899b35fd7137'
}
foreach ($name in $expected.Keys) {
  $actual = (Get-FileHash -LiteralPath $name -Algorithm SHA256 -ErrorAction Stop).Hash.ToLowerInvariant()
  if ($actual -ne $expected[$name]) { throw "SHA256 mismatch: $name" }
  Write-Host "PASS $name"
}
```

Erst nach beiden PASS-Ausgaben und dauerhafter Ablage bestätigen. ZIP/Bundle sind keine unabhängige Sicherung, solange sie nur im GitHub-Artefakt vorliegen. Bei späterem Prepare/Promotion sind zusätzlich die exakten PRE_MERGE- und Golden-Master-Archive zu sichern; das DEV-Archiv ersetzt sie nicht.

## 2. Reale Abnahme der V3.0.17 DEV

DRA ausschließlich auf VM109 verwenden. Nach HA-Neustart und Browser-Neuladen im goldenen Info-i Frontend/Integration V3.0.17 prüfen. Dann:

- [ ] Direktes Dashboard ohne vorherigen Aufruf des Seitenpanels lädt.
- [ ] Alle drei Dashboard-Codebeispiele auf Smartphone und iPad kopiert und eingefügt; „Kopiert ✓“ bzw. korrekte manuelle Rückmeldung, YAML vollständig.
- [ ] Kopfzeile und Emblem unverändert, Statusanzeigen und Wetterwerte korrekt, keine abgeschnittenen Inhalte. Keine alten Ressourcenanleitungen.

Nur tatsächlich geprüfte Punkte bestätigen. HACS-Custom-Repository-Installation erst nach veröffentlichungsfähigem Paket separat testen; kein vorgetäuschter HACS-Standardkatalog-Eintrag.

## 3. Exakte Freigabe zur Vorbereitung

- V3.0.17 DEV `cf52186bf2ba8b680f61ad6e73d737830a734e45` als Quelle für erste FINAL.
- [Gemeinschaftslizenz](../LICENSE), SHA256 `b4ff50b4b8e34b3d4438873aeb35f32d64fa0c4c9ffc75bdd0869da85d2996c2`; unverändert, historische GPL-/Drittrechte bleiben unberührt.
- [Release Notes](RELEASE-NOTES-FIRST-FINAL.md) und [HACS-Installationsbeschreibung](../.github/release-tools/README-FINAL.template.md).
- [Freigabeakte mit Code-/Grafikherkunft](FIRST-FINAL-REVIEW.md). Grafikurheber bereits bestätigt; für übernommenen Code verbleibende Nutzungs-/Weitergaberechte separat bestätigen bzw. fremde Bestandteile und ihre Bedingungen nennen.

Beispiel für eine Rückmeldung **nach tatsächlicher Prüfung**, nicht vorab als Bestätigung verwenden:

> V3.0.17 DEV (cf52186bf2ba8b680f61ad6e73d737830a734e45) für die erste FINAL freigegeben. Reale Abnahme: [tatsächliche Ergebnisse]. Quellarchiv: [Sicherungsort oder Referenz und beide SHA256-Prüfergebnisse]. Gemeinschaftslizenz und Release Notes freigegeben. Rechte am übernommenen Code und dessen Weitergabe: [Bestätigung bzw. konkrete Einschränkungen].

Nach dieser Rückmeldung darf der echte Prepare gemäß [FINAL-PIPELINE.md](FINAL-PIPELINE.md) eingerichtet werden. Promotion auf main und Veröffentlichung sind anschließend separate SHA-gebundene Entscheidungen. Keine fingierten Backup-/Geräte-/Lizenzbestätigungen. Aktuell kein FINAL veröffentlicht.

# V3.0.17 FINAL · Freigabe zur Übertragung

Der echte Prepare-Workflow [47684516454](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47684516454) ist erfolgreich abgeschlossen. Lizenzfreigabe true, Kandidaten-QA und lokaler Fast-forward-/Tag-Test erfolgreich. Keine Remote-Produktpromotion. Quelle cf52186bf2ba8b680f61ad6e73d737830a734e45, aktuelles main f5ef5600ced903c30462f83867b46ce23e62c2b7, geprüfter Kandidat 5fbe53d9cd2c1afc69823876a336224344444486.

## PRE_MERGE-Sicherung

[Gesamte Kandidatenevidenz herunterladen](https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47684516454/artifacts/16002596433) (736576675 Bytes, bis 05.01.2027 UTC). In einen dauerhaft gesicherten Ordner außerhalb GitHub entpacken. Die beiden PRE_MERGE-Dateien unverändert behalten und ihre SHA256-Prüfsummen vergleichen. Kandidatenarchive sind ebenfalls enthalten; kein Archiv in HA installieren.

```powershell
$expected = @{
  'PRE_MERGE-f5ef5600ced9.zip' = 'db38a73261415c3dddcc685df8751d9c90a5003469adfef4d1562f1ff59b866b'
  'PRE_MERGE-f5ef5600ced9.bundle' = 'dcf1b5ceac9bc1fe71d33debe02999302d95d141546e75452cc904a2958e164d'
}
foreach ($name in $expected.Keys) {
  $actual = (Get-FileHash -LiteralPath $name -Algorithm SHA256 -ErrorAction Stop).Hash.ToLowerInvariant()
  if ($actual -ne $expected[$name]) { throw "SHA256 mismatch: $name" }
  Write-Host "PASS $name"
}
```

Erst nach beiden PASS-Ausgaben und unabhängiger Sicherung bestätigen. Eine kurze Referenz des Sicherungsorts genügt, kein privater Dateipfad nötig.

## Ausdrückliche Übertragungsfreigabe

Nach tatsächlicher Sicherung kann der Betreiber die Promotion des exakten Kandidaten 5fbe53d9cd2c1afc69823876a336224344444486 auf main autorisieren. Beispiel: „PRE_MERGE ZIP und Bundle aus Run 47684516454 unabhängig gesichert, beide SHA256 stimmen. Sicherungsreferenz: [z.B. lokales Release-Archiv]. Ich autorisiere die Übertragung des Kandidaten 5fbe53d9cd2c1afc69823876a336224344444486 auf main. Finalisierung fortsetzen.“

Dies autorisiert nur die Produktpromotion, nicht die anschließende Veröffentlichung. Nach Promotion folgen Post-QA, Hassfest, HACS-Prüfung, Golden Master und gesonderte Sicherungs-/Publikationsfreigabe. Bereits erteilte DEV-Geräte-, Quellsicherungs-, Lizenz- und Rechtefreigaben bleiben gültig.

Die vollständigen erwarteten Hashes und IDs stehen in [V3.0.17-PREPARE-EVIDENCE.json](V3.0.17-PREPARE-EVIDENCE.json). Diese Daten stammen aus den erfolgreichen Workflow-Logs und der Artefakt-Metadatenabfrage; kein unabhängiger Download oder Backup durch den Assistenten behauptet.

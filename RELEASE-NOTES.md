# Weather Station Premium 3.8.66 FINAL – Marketplace-Wartungsrelease

- HACS/Marketplace erhält ein eigenes ZIP mit der Integration direkt im Archivstamm. Das große Repository mit historischen Live-Demos muss nicht mehr heruntergeladen werden.
- Das separat angebotene INSTALL-ZIP mit `custom_components/weather_station_premium/` bleibt für die manuelle Installation vorgesehen.
- Basis ist die praktisch abgenommene V3.8.65 FINAL (7dc47edeb68227c785b660ea9b16217c623b0633). Keine Änderungen an Wetterlogik, Instrumenten, Grafiken, AIE, WeatherRouter-Vertrag oder Premium Map Engine. Nur Versions-/Cache-Kennzeichen und Paketierung.
- Home Assistant: mindestens 2026.9.0. HACS: benutzerdefiniertes Repository, Kategorie Integration; keine Aufnahme in den Standardkatalog behauptet.
- Englische Kurzfassung: Maintenance release, fixing the HACS/Marketplace download path by providing a dedicated integration-root release ZIP. No weather or UI behavior changes.

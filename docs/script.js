"use strict";
(() => {
  const toggles = [...document.querySelectorAll("[data-set-lang]")];
  const localized = [...document.querySelectorAll("[data-lang]")];
  const selectLanguage = (lang, persist = true) => {
    const active = lang === "en" ? "en" : "de";
    document.documentElement.lang = active;
    localized.forEach(el => { el.hidden = el.dataset.lang !== active; });
    toggles.forEach(el => { el.setAttribute("aria-pressed", String(el.dataset.setLang === active)); });
    if (persist) { try { localStorage.setItem("wsp-page-language", active); } catch (_) {} }
  };
  let initial = "de";
  try { const saved = localStorage.getItem("wsp-page-language"); if (saved === "en" || saved === "de") initial = saved; } catch (_) {}
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "de" || requested === "en") initial = requested;
  toggles.forEach(el => el.addEventListener("click", () => selectLanguage(el.dataset.setLang)));
  selectLanguage(initial, false);
})();

(() => {
  const versions = Object.freeze({
  "3.7.13": {
    "date": "2026-12-13",
    "headline": [
      "Wetter erleben – noch persönlicher.",
      "Experience weather – more personally."
    ],
    "de": "Verständliche Wettersprache, ein ruhigerer One-Pager und eine digitale Silvester-Feuerwerksschau.",
    "en": "Natural weather wording, a calmer one-pager and a digital New Year fireworks show.",
    "groups": [
      [
        "◈",
        "Verbesserungen an der Benutzeroberfläche (UI)",
        "User interface improvements",
        [
          "Zwei Wetterzustände nebeneinander; ab drei Zuständen steht das frei drehbare Karussell zur Verfügung. Goldene Windrichtungsbeschriftungen, größere Klimawerte und zentrierte Statistiken verbessern die Lesbarkeit.",
          "Kompakte Verfügbarkeitsanzeige auf kleinen Displays, stabile Logogröße, zentrierte Kacheln und blickdichtes Mondfenster."
        ],
        [
          "Two weather states side by side; the freely rotating carousel is available from three states. Gold wind direction labels, larger climate readings and centered statistics improve readability.",
          "Compact availability indicators on small displays, stable logo size, centered tiles and an opaque lunar window."
        ]
      ],
      [
        "✦",
        "Atmospheric Intelligence Engine & Wettersprache",
        "Atmospheric Intelligence Engine & weather wording",
        [
          "Messwertgerechte Begriffe und ein optionaler täglicher Leitspruch. Risikohinweise haben Vorrang und erscheinen in Bernstein; keine amtlichen Warnungen.",
          "Neue Zustände Sommertag, Schwüle, böiger Wind und erhöhter UV-Index; einheitliche Lichtphasen. „Möglich“ bleibt auf ausgewählte unsichere Zustände begrenzt."
        ],
        [
          "Measurement-aware wording and an optional daily motto. Amber risk hints take priority; they are not official warnings.",
          "New summer day, humid, gusty wind and elevated UV states; consistent light phases. Uncertainty wording is limited to selected conditions."
        ]
      ],
      [
        "⌘",
        "Einrichtung, Sicherung & Wiederherstellung",
        "Setup, backup & restoration",
        [
          "Sensorzuordnungen als Entwurf prüfen, gezielt zurücksetzen und aus vorhandener Sicherung wiederherstellen. Entitätsidentitäten und Messwertverläufe bleiben erhalten."
        ],
        [
          "Review sensor mapping drafts, reset selectively and restore from available backups. Entity identities and measurement history are preserved."
        ]
      ],
      [
        "☾",
        "Wetterglas & Himmelseffekte",
        "Weather glass & sky effects",
        [
          "Vorschau mit aufklappbaren Kategorien Wetter, Himmel, Gimmicks, Silvester und Darstellung. Die Vorschau bleibt beim Scrollen sichtbar; Kategorien werden gespeichert.",
          "Astronomische Hinweise und lockere Sprüche sind unabhängig schaltbar. Alle bestehenden Wettereffekte bleiben erhalten."
        ],
        [
          "Collapsible Weather, Sky, Gimmicks, New Year and Display categories. The preview stays visible while controls scroll; category states are remembered.",
          "Astronomical hints and humorous sayings can be toggled independently. Existing weather effects are retained."
        ]
      ],
      [
        "✺",
        "Silvester – professionelle digitale Feuerwerksschau",
        "New Year – professional digital fireworks show",
        [
          "Acht Programme: Professional Grand Show, Classic New Year's Eve, Golden Elegance, Japanese Style, Silver & Ice, Grand Bombardement, Mega-Bombardement und Ambient New Year. Einzeleffekte, Finale und Mitternachtsvorschau.",
          "Prozedurale Lichtspuren, Goldweiden, Brokatkronen, farbige Sterne, Glitzer und Rauch. Wind beeinflusst Funken und Rauch. Die stumme Animation folgt der Wetterglas-Abdeckung und respektiert das Mondfenster.",
          "Saisonales Live-Feuerwerk steigert sich zum Jahreswechsel; ein zeitlich begrenzter Live-Test ermöglicht die Vorschau unabhängig vom Datum. Die Engine wird bedarfsgerecht geladen. Die modulare Web-Demo enthält die Feuerwerksmodule, die portable Einzeldatei nicht."
        ],
        [
          "Eight programmes: Professional Grand Show, Classic New Year's Eve, Golden Elegance, Japanese Style, Silver & Ice, Grand Bombardement, Mega-Bombardement and Ambient New Year. Single effects, finale and midnight preview.",
          "Procedural light trails, golden willows, brocade crowns, colored stars, glitter and smoke. Wind affects sparks and smoke. The silent animation follows weather glass coverage and respects the lunar window.",
          "Seasonal live fireworks build towards midnight; a time-limited live test enables preview regardless of date. The engine is loaded on demand. The modular web demo includes the fireworks modules; the portable single file does not."
        ]
      ],
      [
        "✓",
        "Performance & Stabilität",
        "Performance & stability",
        [
          "Fester zweizeiliger Platz für Wetterbegriffe, zusätzliche WebKit-Breitenreserve, stabilere One-Pager-Füllhöhe und sauberes Entfernen abgeschlossener Karussellanimationen. Gewolltes Nachfedern bleibt unverändert.",
          "27/27 DEV-Prüfgruppen und 18/18 HA-Tests bestanden. Erweiterte FINAL-QA 15/16; vereinzelte WebKit-Abweichungen in Instrumententests dokumentiert und zur Veröffentlichung akzeptiert. Positive Geräteabnahme mit nicht separat getesteten Wetterkarussell und Sprüchen."
        ],
        [
          "Reserved two-line weather labels, extra WebKit width allowance, stable one-pager fill height and cleanup of completed carousel animations. Intended spring motion is unchanged.",
          "27/27 DEV groups and 18/18 HA tests passed. Extended FINAL QA 15/16; intermittent WebKit instrument deviations documented and accepted for release. Positive device feedback with carousel and sayings not separately tested."
        ]
      ],
      [
        "✦",
        "Der vollständige Wettereffekt-Umfang",
        "Complete weather effects",
        [
          "Alle Wetterglas-, Winter-, Licht- und Astronomieeffekte der bisherigen FINAL-Versionen bleiben erhalten. Die folgenden Abschnitte dokumentieren den gesamten Umfang, nicht ausschließlich neue Funktionen dieser Version."
        ],
        [
          "All weather glass, winter, light and astronomy effects from previous FINAL versions remain available. The following sections document the complete collection, not only new features of this release."
        ]
      ],
      [
        "☂",
        "Regen & Wind",
        "Rain & wind",
        [
          "Nieselregen bis Starkregen: Tropfen schlagen auf der Scheibe ein, verschmelzen, laufen mit dem Wind schräg ab und hinterlassen kleine Resttropfen und glänzende Spuren. Nach dem Regen trocknet das Glas langsam.",
          "Im Hintergrund fallen Regenstriche in unterschiedlichen Tiefen. Bei stärkerem Wind verändern sich Richtung und Bewegung."
        ],
        [
          "Drizzle to heavy rain: droplets strike the glass, merge, run diagonally with the wind and leave small droplets and glossy trails. The glass gradually dries after rain.",
          "Rain falls at different depths in the background. Stronger wind changes its direction and motion."
        ]
      ],
      [
        "◌",
        "Tau, Beschlag, Nebel & Dunst",
        "Dew, condensation, fog & mist",
        [
          "Feine Mikrotröpfchen wachsen bei geringem Taupunktabstand zu einem unregelmäßigen Beschlag. Größere Perlen laufen ab und hinterlassen klare Bahnen. In Living+ entstehen vier Beschlagstufen, Perlenketten und klare Höfe um große Tropfen.",
          "Nebel zieht in weichen Schwaden hinter der Scheibe vorbei. Bei Frost gefriert die Feuchtigkeit statt einfach als Wasser dargestellt zu werden."
        ],
        [
          "Fine microdroplets grow into irregular condensation when the dew point is close. Larger beads run down and leave clear trails. Living+ adds four condensation levels, bead chains and clear rings around larger drops.",
          "Soft fog banks drift behind the glass. In freezing conditions, moisture freezes rather than appearing simply as water."
        ]
      ],
      [
        "❄",
        "Frost, Reif, Eisblumen & Schnee",
        "Frost, rime, ice flowers & snow",
        [
          "Eiskristalle wachsen vom Rahmen nach innen. Living+ ergänzt glitzernde Reifbänder, verzweigten Farnfrost und asymmetrische Eisblumen vom kleinen Keim bis zur reifen Rosette. Feuchtes Glas begünstigt mehr Eisblumen.",
          "Eis bleibt auch bei wechselnder Wetterlage bis +0,5 °C bestehen. Bei Tauwetter entstehen in Living+ Wasserperlen, die zusammenlaufen und abfließen.",
          "Weiche Schneeflocken taumeln im Wind, bleiben teilweise am Glas hängen und schmelzen zu Tropfen. Ein welliger Schneesaum wächst am unteren Rand und schrumpft bei Tauwetter."
        ],
        [
          "Ice crystals grow inward from the frame. Living+ adds sparkling rime, branching fern frost and asymmetric ice flowers from tiny seeds to mature rosettes. Moist glass encourages more ice flowers.",
          "Ice persists even when weather conditions change until +0.5 °C. In Living+, thawing produces water beads that merge and run down.",
          "Soft snowflakes tumble in the wind; some stick to the glass and melt into droplets. A wavy snow edge grows along the bottom and recedes during a thaw."
        ]
      ],
      [
        "✦",
        "Sonne, Wolken, Nacht & Gewitter",
        "Sun, clouds, night & thunderstorms",
        [
          "Ziehende Wolken verändern ihr Erscheinungsbild zwischen Tag und Nacht. Bei klarem Nachthimmel funkeln unterschiedlich gefärbte Sterne, die Milchstraße und gelegentliche illustrative Sternschnuppen werden sichtbar.",
          "Verästelte Gewitterblitze hellen Wolken und Scheibe kurz auf. Bei sonnigem Wetter erscheinen dezente, abschaltbare Linsenreflexe."
        ],
        [
          "Drifting clouds change appearance between day and night. In clear night skies, stars of different colors twinkle, the Milky Way and occasional illustrative shooting stars become visible.",
          "Branching lightning briefly illuminates clouds and glass. Sunny weather brings subtle, optional lens reflections."
        ]
      ],
      [
        "◇",
        "Wetterglas zum Anfassen",
        "Interactive weather glass",
        [
          "Die Scheibe kann mit Finger oder Maus freigewischt werden. Living+ hinterlässt realistische Schlieren und Tropfenränder; Frost zeigt Kratzspuren. Beläge wachsen langsam nach, der Himmel dahinter bleibt unberührt.",
          "Classic zeigt ruhige statische Szenen, Living bewegte Wettereffekte, Living+ zusätzliche Details. Automatisch passt die Darstellung an die Geräteleistung an. Messwerte können durch weiche Schutzbereiche freigehalten werden."
        ],
        [
          "The glass can be wiped with a finger or mouse. Living+ leaves realistic streaks and droplet edges; frost shows scratch marks. Deposits gradually return while the sky remains unaffected.",
          "Classic uses static scenes, Living animates weather and Living+ adds detail. Automatic adapts to device performance. Soft protection zones keep readings clear."
        ]
      ],
      [
        "❄",
        "Winterwetter mit vielen kleinen Details",
        "Winter weather with subtle details",
        [
          "Schneehauben wachsen auf Kacheln und Wettersymbolen. Wind formt Verwehungen und kleine Wechten; Sonne lässt Schnee glitzern. Nassschnee wird schwerer und dunkler, in Living+ rutschen kleine Klumpen ab.",
          "Schmelzwasser kann bei erneutem Frost zu senkrechten Eiszapfen gefrieren. Bei Tauwetter tropfen und schrumpfen diese wieder.",
          "Bodenfrost bildet feine Reifsäume an den Kachelkanten; ein Blitzeis-Hinweis ergänzt einen glasigen Schimmer. Gefrierender Regen erzeugt eine klare Eisschicht mit eingeschlossenen Tropfen und Bläschen. Beim Wischen fliegen kleine Eisspäne ab.",
          "Hagel springt nach dem Aufprall zurück, Graupel bleibt weich und matt. Beide Szenen sind in der Vorschau verfügbar; live hängt die Darstellung von einer entsprechenden AIE-Erkennung ab."
        ],
        [
          "Snow caps grow on tiles and weather icons. Wind forms drifts and small overhangs; sunlight makes snow sparkle. Wet snow darkens and grows heavier, with occasional sliding clumps in Living+.",
          "Meltwater can refreeze into vertical icicles that drip and shrink during a thaw.",
          "Ground frost forms fine icy edges on tiles; a flash-ice indication adds a glassy shimmer. Freezing rain creates clear ice with trapped drops and bubbles. Wiping sends tiny ice fragments flying.",
          "Hail rebounds on impact, while graupel remains soft and matte. Both are available in preview; live display depends on matching AIE detection."
        ]
      ],
      [
        "☀",
        "Licht, Wärme & optische Phänomene",
        "Light, warmth & optical phenomena",
        [
          "Nachts glitzern Tropfen im Licht von Sternen, Mond und Blitzen; optional kommen ferne Lichtquellen hinzu. Anzeigen selbst werden nicht gespiegelt.",
          "Mondkorona und farbige Ringe um helle Sterne entstehen auf beschlagenem Glas und verschwinden beim Wischen. Ein seltener Sonnenhalo mit Nebensonnen ergänzt die Darstellung.",
          "Living+ zeigt Diamantstaub in kalter ruhiger Luft, Sonnenstrahlen zwischen den Kacheln und Hitzeflimmern im Himmel, ohne Zahlen oder Diagramme zu verzerren."
        ],
        [
          "At night, droplets glint in starlight, moonlight and lightning, with optional distant lights. The instruments themselves are never reflected.",
          "Lunar coronas and colored rings around bright stars form on misted glass and disappear when wiped. Rare solar halos and sundogs add optical detail.",
          "Living+ displays diamond dust in cold still air, sunbeams between tiles and heat shimmer in the sky without distorting numbers or charts."
        ]
      ],
      [
        "☾",
        "Astronomie & besondere Himmelsereignisse",
        "Astronomy & special sky events",
        [
          "Der Mond erscheint mit originalen Phasenbildern entsprechend seiner Position. Acht eigens erstellte Blutmond-Motive zeigen den Verlauf einer Mondfinsternis mit weichen Übergängen, kupferrotem Licht und angepasster Korona.",
          "Die Vorschau enthält Sonnen- und Mondfinsternisse, Merkurtransit, neun Kometenvarianten, Polarlichter, leuchtende Nachtwolken, Zodiakallicht, Gegenschein, grünen Blitz, Supermond und Mikromond, Planetenbegegnungen, Planetenparade, ISS, Starlink und Apophis.",
          "31 Meteorströme mit unterschiedlichen Lichtspuren, Geschwindigkeiten und Radianten können ausprobiert werden. Kalendergebundene Live-Meteore werden nur bei geeigneter Dunkelheit, klarem Himmel und passender Radiantenhöhe dargestellt; die Mondgröße kann dem Erdabstand folgen. Andere besondere Ereignisse sind Simulationen, keine bestätigten Live-Beobachtungen."
        ],
        [
          "The moon uses original phase imagery according to its position. Eight custom blood moon illustrations depict lunar eclipses with smooth transitions, copper-red light and an adapted corona.",
          "Preview includes solar and lunar eclipses, Mercury transit, nine comet styles, auroras, noctilucent clouds, zodiacal light, gegenschein, green flash, supermoon and micromoon, planetary encounters, planetary parade, ISS, Starlink and Apophis.",
          "Explore 31 meteor streams with distinct trails, speeds and radiants. Calendar-based live meteors appear only under suitable darkness, clear sky and radiant altitude; moon size can follow Earth distance. Other special events are simulations, not confirmed live observations."
        ]
      ],
      [
        "☆",
        "Saisonale Überraschungen",
        "Seasonal surprises",
        [
          "Ein optionaler Schneemann trägt im Advent Mütze und Schal, schmilzt bei Tauwetter und kippt um. In der Weihnachtszeit kann ein Rentierschlitten mit glitzernder Spur vorbeiziehen.",
          "Vier optionale UFO-Szenen ergänzen die Vorschau als spielerische Fantasieeffekte; Live-Gimmicks sind standardmäßig ausgeschaltet."
        ],
        [
          "An optional snowman wears a hat and scarf during Advent, melts and topples during a thaw. A reindeer sleigh can pass with a sparkling trail during the Christmas season.",
          "Four optional UFO scenes add playful fantasy effects to the preview; live gimmicks are disabled by default."
        ]
      ]
    ]
  },
  "3.6.20": {
    "date": "2026-12-10",
    "headline": [
      "Mehr Leben. Mehr Präzision.",
      "More life. More precision."
    ],
    "de": "Lebendige Instrumente, flexiblere Einrichtung und eine ruhigere Oberfläche.",
    "en": "Livelier instruments, more flexible setup and a calmer interface.",
    "groups": [
      [
        "◈",
        "Verbesserungen an der Benutzeroberfläche (UI)",
        "User interface improvements",
        [
          "Das neue goldene Markenemblem und die Sonnen- und Mondgrafiken verleihen der Wetterstation ein einheitliches Erscheinungsbild.",
          "Das Außenklima kann digital oder als fein graviertes Instrument in Edelstahl und Bronze dargestellt werden. Zwei Platin-Zeiger stehen zur Wahl.",
          "Ein größerer Kompass und kompaktere Kacheln schaffen Platz für gut lesbare Messwerte."
        ],
        [
          "The new gold brand emblem and sun and moon graphics give the station a consistent appearance.",
          "Outdoor climate can be displayed digitally or as a finely engraved steel or bronze instrument, with two platinum pointer styles.",
          "A larger compass and more compact tiles make room for readable measurements."
        ]
      ],
      [
        "⌘",
        "Einrichtungsassistent & Sensorik",
        "Setup wizard & sensors",
        [
          "Der Einrichtungsassistent wurde überarbeitet, damit erkannte Wetterstationen und passende Sensoren einfacher automatisch zugeordnet werden können. Einzelne Zuordnungen bleiben jederzeit manuell änderbar.",
          "Technische Gerätesensoren werden bei der Auswahl der Innenraumwerte ausgeblendet, um die Suche übersichtlicher zu machen. Der Innentaupunkt kann aus Temperatur und Luftfeuchtigkeit berechnet werden.",
          "Zusammengehörige Blitzsensoren lassen sich gemeinsam einem Standort zuordnen. Ohne registrierten Blitz wird die Bereitschaft der Erkennung verständlich angezeigt."
        ],
        [
          "The setup wizard was refined to make automatic mapping of recognized weather stations and suitable sensors easier. Individual assignments remain manually editable.",
          "Technical device sensors are hidden from indoor climate selection to make relevant readings easier to find. Indoor dew point can be calculated from temperature and humidity.",
          "Related lightning sensors can be assigned to a location together. Readiness is shown clearly even before the first lightning event."
        ]
      ],
      [
        "↗",
        "Bedienung & neue Funktionen",
        "Interaction & new features",
        [
          "Die Kompassnadel zeigt schwachen Wind in Eisblau und stärkeren Wind in weiteren Farbstufen. Ein nachglühender Lichtbogen macht Richtungsschwankungen sichtbar; Böen lassen die Nadel dezent zittern.",
          "Das Wetterkarussell folgt dem Finger, schwingt sanft aus und lässt sich auch auf großen Bildschirmen frei drehen.",
          "Verlaufsdiagramme lassen sich vergrößern. Die gewählte Darstellung bleibt gespeichert; Statistiken stehen bei ausreichend Platz nebeneinander."
        ],
        [
          "The compass uses ice blue for light wind and additional colors for stronger winds. A fading arc reveals direction changes, while gusts gently move the needle.",
          "The weather carousel follows the finger, settles softly and can be freely rotated even on large displays.",
          "History charts can be enlarged. The preference is remembered, and statistics sit side by side when space allows."
        ]
      ],
      [
        "☾",
        "Wetter- & Himmelseffekte",
        "Weather & sky effects",
        [
          "Optionale gläserne Instrumente lassen Himmelseffekte hinter den Anzeigen weiterlaufen, statt sie an den Kachelgrenzen abzuschneiden.",
          "Das Mondfenster öffnet sich im Master bei ausreichend Platz nach oben, damit die Kartenhöhe unverändert bleibt.",
          "Die Sonnenanzeige wechselt nach der Abenddämmerung zu einem verständlichen Nachtstatus."
        ],
        [
          "Optional glass instruments let sky effects continue behind readings instead of stopping at tile edges.",
          "The lunar window opens upward in Master when space permits, keeping card height unchanged.",
          "The solar display switches to a clearer night status after evening twilight."
        ]
      ],
      [
        "✓",
        "Performance & Stabilität",
        "Performance & stability",
        [
          "Die Windanzeige behält ihre Größe bei wechselnden Messwerten, damit Wettereffekte nicht unnötig neu aufgebaut werden.",
          "Der Schalter zur Verlaufsvergrößerung bleibt auch beim Nachladen von Messdaten sichtbar. Die Statistik passt sich automatisch an.",
          "Die Bewegung des Karussells wurde beruhigt, insbesondere wenn nur zwei Wetterzustände angezeigt werden."
        ],
        [
          "Wind readings retain their layout as values change, avoiding unnecessary rebuilding of weather effects.",
          "The chart enlargement control stays visible as readings arrive. Statistics adapt automatically.",
          "Carousel motion was stabilized, especially when only two weather conditions are displayed."
        ]
      ],
      [
        "✦",
        "Der vollständige Wettereffekt-Umfang",
        "Complete weather effects",
        [
          "Alle Wetterglas-, Winter-, Licht- und Astronomieeffekte der bisherigen FINAL-Versionen bleiben erhalten. Die folgenden Abschnitte dokumentieren den gesamten Umfang, nicht ausschließlich neue Funktionen dieser Version."
        ],
        [
          "All weather glass, winter, light and astronomy effects from previous FINAL versions remain available. The following sections document the complete collection, not only new features of this release."
        ]
      ],
      [
        "☂",
        "Regen & Wind",
        "Rain & wind",
        [
          "Nieselregen bis Starkregen: Tropfen schlagen auf der Scheibe ein, verschmelzen, laufen mit dem Wind schräg ab und hinterlassen kleine Resttropfen und glänzende Spuren. Nach dem Regen trocknet das Glas langsam.",
          "Im Hintergrund fallen Regenstriche in unterschiedlichen Tiefen. Bei stärkerem Wind verändern sich Richtung und Bewegung."
        ],
        [
          "Drizzle to heavy rain: droplets strike the glass, merge, run diagonally with the wind and leave small droplets and glossy trails. The glass gradually dries after rain.",
          "Rain falls at different depths in the background. Stronger wind changes its direction and motion."
        ]
      ],
      [
        "◌",
        "Tau, Beschlag, Nebel & Dunst",
        "Dew, condensation, fog & mist",
        [
          "Feine Mikrotröpfchen wachsen bei geringem Taupunktabstand zu einem unregelmäßigen Beschlag. Größere Perlen laufen ab und hinterlassen klare Bahnen. In Living+ entstehen vier Beschlagstufen, Perlenketten und klare Höfe um große Tropfen.",
          "Nebel zieht in weichen Schwaden hinter der Scheibe vorbei. Bei Frost gefriert die Feuchtigkeit statt einfach als Wasser dargestellt zu werden."
        ],
        [
          "Fine microdroplets grow into irregular condensation when the dew point is close. Larger beads run down and leave clear trails. Living+ adds four condensation levels, bead chains and clear rings around larger drops.",
          "Soft fog banks drift behind the glass. In freezing conditions, moisture freezes rather than appearing simply as water."
        ]
      ],
      [
        "❄",
        "Frost, Reif, Eisblumen & Schnee",
        "Frost, rime, ice flowers & snow",
        [
          "Eiskristalle wachsen vom Rahmen nach innen. Living+ ergänzt glitzernde Reifbänder, verzweigten Farnfrost und asymmetrische Eisblumen vom kleinen Keim bis zur reifen Rosette. Feuchtes Glas begünstigt mehr Eisblumen.",
          "Eis bleibt auch bei wechselnder Wetterlage bis +0,5 °C bestehen. Bei Tauwetter entstehen in Living+ Wasserperlen, die zusammenlaufen und abfließen.",
          "Weiche Schneeflocken taumeln im Wind, bleiben teilweise am Glas hängen und schmelzen zu Tropfen. Ein welliger Schneesaum wächst am unteren Rand und schrumpft bei Tauwetter."
        ],
        [
          "Ice crystals grow inward from the frame. Living+ adds sparkling rime, branching fern frost and asymmetric ice flowers from tiny seeds to mature rosettes. Moist glass encourages more ice flowers.",
          "Ice persists even when weather conditions change until +0.5 °C. In Living+, thawing produces water beads that merge and run down.",
          "Soft snowflakes tumble in the wind; some stick to the glass and melt into droplets. A wavy snow edge grows along the bottom and recedes during a thaw."
        ]
      ],
      [
        "✦",
        "Sonne, Wolken, Nacht & Gewitter",
        "Sun, clouds, night & thunderstorms",
        [
          "Ziehende Wolken verändern ihr Erscheinungsbild zwischen Tag und Nacht. Bei klarem Nachthimmel funkeln unterschiedlich gefärbte Sterne, die Milchstraße und gelegentliche illustrative Sternschnuppen werden sichtbar.",
          "Verästelte Gewitterblitze hellen Wolken und Scheibe kurz auf. Bei sonnigem Wetter erscheinen dezente, abschaltbare Linsenreflexe."
        ],
        [
          "Drifting clouds change appearance between day and night. In clear night skies, stars of different colors twinkle, the Milky Way and occasional illustrative shooting stars become visible.",
          "Branching lightning briefly illuminates clouds and glass. Sunny weather brings subtle, optional lens reflections."
        ]
      ],
      [
        "◇",
        "Wetterglas zum Anfassen",
        "Interactive weather glass",
        [
          "Die Scheibe kann mit Finger oder Maus freigewischt werden. Living+ hinterlässt realistische Schlieren und Tropfenränder; Frost zeigt Kratzspuren. Beläge wachsen langsam nach, der Himmel dahinter bleibt unberührt.",
          "Classic zeigt ruhige statische Szenen, Living bewegte Wettereffekte, Living+ zusätzliche Details. Automatisch passt die Darstellung an die Geräteleistung an. Messwerte können durch weiche Schutzbereiche freigehalten werden."
        ],
        [
          "The glass can be wiped with a finger or mouse. Living+ leaves realistic streaks and droplet edges; frost shows scratch marks. Deposits gradually return while the sky remains unaffected.",
          "Classic uses static scenes, Living animates weather and Living+ adds detail. Automatic adapts to device performance. Soft protection zones keep readings clear."
        ]
      ],
      [
        "❄",
        "Winterwetter mit vielen kleinen Details",
        "Winter weather with subtle details",
        [
          "Schneehauben wachsen auf Kacheln und Wettersymbolen. Wind formt Verwehungen und kleine Wechten; Sonne lässt Schnee glitzern. Nassschnee wird schwerer und dunkler, in Living+ rutschen kleine Klumpen ab.",
          "Schmelzwasser kann bei erneutem Frost zu senkrechten Eiszapfen gefrieren. Bei Tauwetter tropfen und schrumpfen diese wieder.",
          "Bodenfrost bildet feine Reifsäume an den Kachelkanten; ein Blitzeis-Hinweis ergänzt einen glasigen Schimmer. Gefrierender Regen erzeugt eine klare Eisschicht mit eingeschlossenen Tropfen und Bläschen. Beim Wischen fliegen kleine Eisspäne ab.",
          "Hagel springt nach dem Aufprall zurück, Graupel bleibt weich und matt. Beide Szenen sind in der Vorschau verfügbar; live hängt die Darstellung von einer entsprechenden AIE-Erkennung ab."
        ],
        [
          "Snow caps grow on tiles and weather icons. Wind forms drifts and small overhangs; sunlight makes snow sparkle. Wet snow darkens and grows heavier, with occasional sliding clumps in Living+.",
          "Meltwater can refreeze into vertical icicles that drip and shrink during a thaw.",
          "Ground frost forms fine icy edges on tiles; a flash-ice indication adds a glassy shimmer. Freezing rain creates clear ice with trapped drops and bubbles. Wiping sends tiny ice fragments flying.",
          "Hail rebounds on impact, while graupel remains soft and matte. Both are available in preview; live display depends on matching AIE detection."
        ]
      ],
      [
        "☀",
        "Licht, Wärme & optische Phänomene",
        "Light, warmth & optical phenomena",
        [
          "Nachts glitzern Tropfen im Licht von Sternen, Mond und Blitzen; optional kommen ferne Lichtquellen hinzu. Anzeigen selbst werden nicht gespiegelt.",
          "Mondkorona und farbige Ringe um helle Sterne entstehen auf beschlagenem Glas und verschwinden beim Wischen. Ein seltener Sonnenhalo mit Nebensonnen ergänzt die Darstellung.",
          "Living+ zeigt Diamantstaub in kalter ruhiger Luft, Sonnenstrahlen zwischen den Kacheln und Hitzeflimmern im Himmel, ohne Zahlen oder Diagramme zu verzerren."
        ],
        [
          "At night, droplets glint in starlight, moonlight and lightning, with optional distant lights. The instruments themselves are never reflected.",
          "Lunar coronas and colored rings around bright stars form on misted glass and disappear when wiped. Rare solar halos and sundogs add optical detail.",
          "Living+ displays diamond dust in cold still air, sunbeams between tiles and heat shimmer in the sky without distorting numbers or charts."
        ]
      ],
      [
        "☾",
        "Astronomie & besondere Himmelsereignisse",
        "Astronomy & special sky events",
        [
          "Der Mond erscheint mit originalen Phasenbildern entsprechend seiner Position. Acht eigens erstellte Blutmond-Motive zeigen den Verlauf einer Mondfinsternis mit weichen Übergängen, kupferrotem Licht und angepasster Korona.",
          "Die Vorschau enthält Sonnen- und Mondfinsternisse, Merkurtransit, neun Kometenvarianten, Polarlichter, leuchtende Nachtwolken, Zodiakallicht, Gegenschein, grünen Blitz, Supermond und Mikromond, Planetenbegegnungen, Planetenparade, ISS, Starlink und Apophis.",
          "31 Meteorströme mit unterschiedlichen Lichtspuren, Geschwindigkeiten und Radianten können ausprobiert werden. Kalendergebundene Live-Meteore werden nur bei geeigneter Dunkelheit, klarem Himmel und passender Radiantenhöhe dargestellt; die Mondgröße kann dem Erdabstand folgen. Andere besondere Ereignisse sind Simulationen, keine bestätigten Live-Beobachtungen."
        ],
        [
          "The moon uses original phase imagery according to its position. Eight custom blood moon illustrations depict lunar eclipses with smooth transitions, copper-red light and an adapted corona.",
          "Preview includes solar and lunar eclipses, Mercury transit, nine comet styles, auroras, noctilucent clouds, zodiacal light, gegenschein, green flash, supermoon and micromoon, planetary encounters, planetary parade, ISS, Starlink and Apophis.",
          "Explore 31 meteor streams with distinct trails, speeds and radiants. Calendar-based live meteors appear only under suitable darkness, clear sky and radiant altitude; moon size can follow Earth distance. Other special events are simulations, not confirmed live observations."
        ]
      ],
      [
        "☆",
        "Saisonale Überraschungen",
        "Seasonal surprises",
        [
          "Ein optionaler Schneemann trägt im Advent Mütze und Schal, schmilzt bei Tauwetter und kippt um. In der Weihnachtszeit kann ein Rentierschlitten mit glitzernder Spur vorbeiziehen.",
          "Vier optionale UFO-Szenen ergänzen die Vorschau als spielerische Fantasieeffekte; Live-Gimmicks sind standardmäßig ausgeschaltet."
        ],
        [
          "An optional snowman wears a hat and scarf during Advent, melts and topples during a thaw. A reindeer sleigh can pass with a sparkling trail during the Christmas season.",
          "Four optional UFO scenes add playful fantasy effects to the preview; live gimmicks are disabled by default."
        ]
      ]
    ]
  },
  "3.5.6": {
    "date": "2026-12-08",
    "headline": [
      "Wetter wird sichtbar.",
      "Weather becomes visible."
    ],
    "de": "Atmosphärische Wettereffekte, ein neues Mondfenster und verbesserte Sensorerkennung.",
    "en": "Atmospheric weather effects, a new lunar window and improved sensor recognition.",
    "groups": [
      [
        "☾",
        "Wetter- & Himmelseffekte",
        "Weather & sky effects",
        [
          "Schnee, Frost, Eiszapfen und Mondkorona erweitern das Wetterglas. Saisonale Effekte können optional eingeblendet werden.",
          "Originale Mondphasen und acht Blutmond-Motive ergänzen die Vorschau astronomischer Ereignisse."
        ],
        [
          "Snow, frost, icicles and lunar coronas extend the weather glass. Seasonal effects are optional.",
          "Original lunar phases and eight blood moon illustrations complement the astronomical event preview."
        ]
      ],
      [
        "◈",
        "Verbesserungen an der Benutzeroberfläche (UI)",
        "User interface improvements",
        [
          "Das Mondfenster erhielt eine Glasoptik und einen verschiebbaren Schalter. Ein Transparenzschalter ermöglicht eine klare Sicht auf die Mondphasen.",
          "Der One-Pager wurde übersichtlicher gestaltet; Wettersymbole lassen sich im Karussell durchblättern."
        ],
        [
          "The lunar window gained a glass finish and a movable control. A transparency switch provides a clear view of the lunar phases.",
          "The one-pager was refined, and weather symbols can be browsed in a carousel."
        ]
      ],
      [
        "⌘",
        "Einrichtungsassistent & Sensorik",
        "Setup wizard & sensors",
        [
          "Die Erkennung der WS90 wurde verbessert, ohne die freie Zuordnung einzelner Sensoren einzuschränken.",
          "Niederschlagsverläufe und Regenintensität werden besser aus verfügbaren Messwerten abgeleitet. UV-Index und Helligkeit bleiben verfügbar."
        ],
        [
          "WS90 recognition was improved without restricting individual sensor assignments.",
          "Rainfall history and intensity are better derived from available measurements. UV index and brightness remain available."
        ]
      ],
      [
        "✓",
        "Performance & Fehlerbehebungen",
        "Performance & fixes",
        [
          "Die klare Fläche des Mondfensters wird beim Öffnen und Schließen unmittelbar angepasst. Das vermeidet stehenbleibende Aussparungen und reduziert die Rechenlast auf Mobilgeräten.",
          "Die eigenständige interaktive Demo wurde repariert."
        ],
        [
          "The clear lunar window area adjusts immediately when opened or closed, avoiding lingering cutouts and reducing mobile processing load.",
          "The standalone interactive demo was repaired."
        ]
      ],
      [
        "❄",
        "Winterwetter mit vielen kleinen Details",
        "Winter weather with subtle details",
        [
          "Schneehauben wachsen auf Kacheln und Wettersymbolen. Wind formt Verwehungen und kleine Wechten; Sonne lässt Schnee glitzern. Nassschnee wird schwerer und dunkler, in Living+ rutschen kleine Klumpen ab.",
          "Schmelzwasser kann bei erneutem Frost zu senkrechten Eiszapfen gefrieren. Bei Tauwetter tropfen und schrumpfen diese wieder.",
          "Bodenfrost bildet feine Reifsäume an den Kachelkanten; ein Blitzeis-Hinweis ergänzt einen glasigen Schimmer. Gefrierender Regen erzeugt eine klare Eisschicht mit eingeschlossenen Tropfen und Bläschen. Beim Wischen fliegen kleine Eisspäne ab.",
          "Hagel springt nach dem Aufprall zurück, Graupel bleibt weich und matt. Beide Szenen sind in der Vorschau verfügbar; live hängt die Darstellung von einer entsprechenden AIE-Erkennung ab."
        ],
        [
          "Snow caps grow on tiles and weather icons. Wind forms drifts and small overhangs; sunlight makes snow sparkle. Wet snow darkens and grows heavier, with occasional sliding clumps in Living+.",
          "Meltwater can refreeze into vertical icicles that drip and shrink during a thaw.",
          "Ground frost forms fine icy edges on tiles; a flash-ice indication adds a glassy shimmer. Freezing rain creates clear ice with trapped drops and bubbles. Wiping sends tiny ice fragments flying.",
          "Hail rebounds on impact, while graupel remains soft and matte. Both are available in preview; live display depends on matching AIE detection."
        ]
      ],
      [
        "☀",
        "Licht, Wärme & optische Phänomene",
        "Light, warmth & optical phenomena",
        [
          "Nachts glitzern Tropfen im Licht von Sternen, Mond und Blitzen; optional kommen ferne Lichtquellen hinzu. Anzeigen selbst werden nicht gespiegelt.",
          "Mondkorona und farbige Ringe um helle Sterne entstehen auf beschlagenem Glas und verschwinden beim Wischen. Ein seltener Sonnenhalo mit Nebensonnen ergänzt die Darstellung.",
          "Living+ zeigt Diamantstaub in kalter ruhiger Luft, Sonnenstrahlen zwischen den Kacheln und Hitzeflimmern im Himmel, ohne Zahlen oder Diagramme zu verzerren."
        ],
        [
          "At night, droplets glint in starlight, moonlight and lightning, with optional distant lights. The instruments themselves are never reflected.",
          "Lunar coronas and colored rings around bright stars form on misted glass and disappear when wiped. Rare solar halos and sundogs add optical detail.",
          "Living+ displays diamond dust in cold still air, sunbeams between tiles and heat shimmer in the sky without distorting numbers or charts."
        ]
      ],
      [
        "☾",
        "Astronomie & besondere Himmelsereignisse",
        "Astronomy & special sky events",
        [
          "Der Mond erscheint mit originalen Phasenbildern entsprechend seiner Position. Acht eigens erstellte Blutmond-Motive zeigen den Verlauf einer Mondfinsternis mit weichen Übergängen, kupferrotem Licht und angepasster Korona.",
          "Die Vorschau enthält Sonnen- und Mondfinsternisse, Merkurtransit, neun Kometenvarianten, Polarlichter, leuchtende Nachtwolken, Zodiakallicht, Gegenschein, grünen Blitz, Supermond und Mikromond, Planetenbegegnungen, Planetenparade, ISS, Starlink und Apophis.",
          "31 Meteorströme mit unterschiedlichen Lichtspuren, Geschwindigkeiten und Radianten können ausprobiert werden. Kalendergebundene Live-Meteore werden nur bei geeigneter Dunkelheit, klarem Himmel und passender Radiantenhöhe dargestellt; die Mondgröße kann dem Erdabstand folgen. Andere besondere Ereignisse sind Simulationen, keine bestätigten Live-Beobachtungen."
        ],
        [
          "The moon uses original phase imagery according to its position. Eight custom blood moon illustrations depict lunar eclipses with smooth transitions, copper-red light and an adapted corona.",
          "Preview includes solar and lunar eclipses, Mercury transit, nine comet styles, auroras, noctilucent clouds, zodiacal light, gegenschein, green flash, supermoon and micromoon, planetary encounters, planetary parade, ISS, Starlink and Apophis.",
          "Explore 31 meteor streams with distinct trails, speeds and radiants. Calendar-based live meteors appear only under suitable darkness, clear sky and radiant altitude; moon size can follow Earth distance. Other special events are simulations, not confirmed live observations."
        ]
      ],
      [
        "☆",
        "Saisonale Überraschungen",
        "Seasonal surprises",
        [
          "Ein optionaler Schneemann trägt im Advent Mütze und Schal, schmilzt bei Tauwetter und kippt um. In der Weihnachtszeit kann ein Rentierschlitten mit glitzernder Spur vorbeiziehen.",
          "Vier optionale UFO-Szenen ergänzen die Vorschau als spielerische Fantasieeffekte; Live-Gimmicks sind standardmäßig ausgeschaltet."
        ],
        [
          "An optional snowman wears a hat and scarf during Advent, melts and topples during a thaw. A reindeer sleigh can pass with a sparkling trail during the Christmas season.",
          "Four optional UFO scenes add playful fantasy effects to the preview; live gimmicks are disabled by default."
        ]
      ]
    ]
  },
  "3.0.17": {
    "date": "2026-12-06",
    "headline": [
      "Der erste offizielle Meilenstein.",
      "The first official milestone."
    ],
    "de": "Die erste offiziell veröffentlichte native Wetterstation für Home Assistant.",
    "en": "The first officially released native weather station for Home Assistant.",
    "groups": [
      [
        "⌘",
        "Einrichtung & Sensorik",
        "Setup & sensors",
        [
          "Die native Home-Assistant-Integration bündelt Sensorzuordnung, Einrichtung und optionale Seitenleiste. Ein separates YAML-Paket ist nicht erforderlich.",
          "Wetterstationen und einzelne Sensoren können flexibel miteinander kombiniert werden."
        ],
        [
          "The native Home Assistant integration brings together sensor assignment, setup and an optional sidebar. No separate YAML package is required.",
          "Weather stations and individual sensors can be combined flexibly."
        ]
      ],
      [
        "◈",
        "Benutzeroberfläche & Instrumente",
        "Interface & instruments",
        [
          "Premium-Kompass, Wettergrafiken, Wetterglas und verschiedene Ansichten bilden eine gemeinsame Instrumentenoberfläche.",
          "Das neue Kopfzeilen-Design mit bronzefarbener Editionszeile gibt der Wetterstation ein eigenständiges Erscheinungsbild."
        ],
        [
          "A premium compass, weather graphics, weather glass and selectable views form a unified instrument interface.",
          "A new header design with a bronze edition line gives the station its own identity."
        ]
      ],
      [
        "✦",
        "Wetterintelligenz & Astronomie",
        "Weather intelligence & astronomy",
        [
          "Die AIE verbindet lokale Messwerte zu verständlichen Wetterhinweisen und berücksichtigt die Datenqualität.",
          "Sonnen- und Mondinformationen, Dämmerung und Messwertverläufe ergänzen den aktuellen Wetterzustand."
        ],
        [
          "AIE combines local measurements into understandable weather indications and considers data quality.",
          "Sun and moon information, twilight and measurement history complement current weather conditions."
        ]
      ],
      [
        "✓",
        "Bedienung & Stabilität",
        "Interaction & stability",
        [
          "Dashboard-Beispiele können direkt kopiert werden. Die Kopierfunktion wurde für WebKit verbessert.",
          "Systemdiagnose und Projektinformationen sind in der Oberfläche erreichbar."
        ],
        [
          "Dashboard examples can be copied directly. Copy compatibility was improved for WebKit.",
          "System diagnostics and project information are accessible within the interface."
        ]
      ],
      [
        "☂",
        "Regen & Wind",
        "Rain & wind",
        [
          "Nieselregen bis Starkregen: Tropfen schlagen auf der Scheibe ein, verschmelzen, laufen mit dem Wind schräg ab und hinterlassen kleine Resttropfen und glänzende Spuren. Nach dem Regen trocknet das Glas langsam.",
          "Im Hintergrund fallen Regenstriche in unterschiedlichen Tiefen. Bei stärkerem Wind verändern sich Richtung und Bewegung."
        ],
        [
          "Drizzle to heavy rain: droplets strike the glass, merge, run diagonally with the wind and leave small droplets and glossy trails. The glass gradually dries after rain.",
          "Rain falls at different depths in the background. Stronger wind changes its direction and motion."
        ]
      ],
      [
        "◌",
        "Tau, Beschlag, Nebel & Dunst",
        "Dew, condensation, fog & mist",
        [
          "Feine Mikrotröpfchen wachsen bei geringem Taupunktabstand zu einem unregelmäßigen Beschlag. Größere Perlen laufen ab und hinterlassen klare Bahnen. In Living+ entstehen vier Beschlagstufen, Perlenketten und klare Höfe um große Tropfen.",
          "Nebel zieht in weichen Schwaden hinter der Scheibe vorbei. Bei Frost gefriert die Feuchtigkeit statt einfach als Wasser dargestellt zu werden."
        ],
        [
          "Fine microdroplets grow into irregular condensation when the dew point is close. Larger beads run down and leave clear trails. Living+ adds four condensation levels, bead chains and clear rings around larger drops.",
          "Soft fog banks drift behind the glass. In freezing conditions, moisture freezes rather than appearing simply as water."
        ]
      ],
      [
        "❄",
        "Frost, Reif, Eisblumen & Schnee",
        "Frost, rime, ice flowers & snow",
        [
          "Eiskristalle wachsen vom Rahmen nach innen. Living+ ergänzt glitzernde Reifbänder, verzweigten Farnfrost und asymmetrische Eisblumen vom kleinen Keim bis zur reifen Rosette. Feuchtes Glas begünstigt mehr Eisblumen.",
          "Eis bleibt auch bei wechselnder Wetterlage bis +0,5 °C bestehen. Bei Tauwetter entstehen in Living+ Wasserperlen, die zusammenlaufen und abfließen.",
          "Weiche Schneeflocken taumeln im Wind, bleiben teilweise am Glas hängen und schmelzen zu Tropfen. Ein welliger Schneesaum wächst am unteren Rand und schrumpft bei Tauwetter."
        ],
        [
          "Ice crystals grow inward from the frame. Living+ adds sparkling rime, branching fern frost and asymmetric ice flowers from tiny seeds to mature rosettes. Moist glass encourages more ice flowers.",
          "Ice persists even when weather conditions change until +0.5 °C. In Living+, thawing produces water beads that merge and run down.",
          "Soft snowflakes tumble in the wind; some stick to the glass and melt into droplets. A wavy snow edge grows along the bottom and recedes during a thaw."
        ]
      ],
      [
        "✦",
        "Sonne, Wolken, Nacht & Gewitter",
        "Sun, clouds, night & thunderstorms",
        [
          "Ziehende Wolken verändern ihr Erscheinungsbild zwischen Tag und Nacht. Bei klarem Nachthimmel funkeln unterschiedlich gefärbte Sterne, die Milchstraße und gelegentliche illustrative Sternschnuppen werden sichtbar.",
          "Verästelte Gewitterblitze hellen Wolken und Scheibe kurz auf. Bei sonnigem Wetter erscheinen dezente, abschaltbare Linsenreflexe."
        ],
        [
          "Drifting clouds change appearance between day and night. In clear night skies, stars of different colors twinkle, the Milky Way and occasional illustrative shooting stars become visible.",
          "Branching lightning briefly illuminates clouds and glass. Sunny weather brings subtle, optional lens reflections."
        ]
      ],
      [
        "◇",
        "Wetterglas zum Anfassen",
        "Interactive weather glass",
        [
          "Die Scheibe kann mit Finger oder Maus freigewischt werden. Living+ hinterlässt realistische Schlieren und Tropfenränder; Frost zeigt Kratzspuren. Beläge wachsen langsam nach, der Himmel dahinter bleibt unberührt.",
          "Classic zeigt ruhige statische Szenen, Living bewegte Wettereffekte, Living+ zusätzliche Details. Automatisch passt die Darstellung an die Geräteleistung an. Messwerte können durch weiche Schutzbereiche freigehalten werden."
        ],
        [
          "The glass can be wiped with a finger or mouse. Living+ leaves realistic streaks and droplet edges; frost shows scratch marks. Deposits gradually return while the sky remains unaffected.",
          "Classic uses static scenes, Living animates weather and Living+ adds detail. Automatic adapts to device performance. Soft protection zones keep readings clear."
        ]
      ]
    ]
  }
});
  for(const [v,entry] of Object.entries(versions)){entry.url="demos/v"+v+"/demo.html";entry.channel="FINAL";}
  const selector=document.getElementById("demo-version"), button=document.getElementById("demo-toggle"), mount=document.getElementById("demo-mount"), direct=document.getElementById("demo-direct"), title=document.getElementById("demo-version-title"), description=document.getElementById("demo-version-description");
  if(!selector || !button || !mount || !direct || !title || !description)return;
  const labels={de:["Demo starten","Demo schließen"],en:["Start demo","Close demo"]};
  function active(){return versions[selector.value] || versions["3.7.13"];}
  function setOpen(open){
    if(open){const frame=document.createElement("iframe");frame.className="demo-iframe";frame.title="Weather Station Premium V"+selector.value+" "+(active().channel||"FINAL")+" – Simulation";frame.src=active().url;frame.referrerPolicy="no-referrer";mount.replaceChildren(frame);mount.hidden=false;}
    else{mount.replaceChildren();mount.hidden=true;}
    button.setAttribute("aria-expanded",String(open));
    button.querySelectorAll("[data-lang]").forEach(el=>{el.textContent=labels[el.dataset.lang][open?1:0];});
  }
  function updateVersion(){setOpen(false);direct.href=active().url;title.textContent="V"+selector.value+" "+(active().channel||"FINAL");description.querySelectorAll("[data-lang]").forEach(el=>{el.textContent=active()[el.dataset.lang];});}
  selector.addEventListener("change",updateVersion);
  button.addEventListener("click",()=>setOpen(button.getAttribute("aria-expanded")!=="true"));
  const dialog=document.getElementById("release-notes"),open=document.getElementById("release-notes-open"),close=document.getElementById("release-close");
  function renderNotes(){
    const v=active(), lang=document.documentElement.lang==="en"?1:0;
    document.getElementById("release-title").textContent="V"+selector.value+" FINAL";
    document.getElementById("release-date").textContent=new Intl.DateTimeFormat(lang?"en-GB":"de-DE",{dateStyle:"long",timeZone:"UTC"}).format(new Date(v.date+"T12:00:00Z"));
    document.getElementById("release-headline").textContent=v.headline[lang];
    document.getElementById("release-source").href="https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/releases/tag/v"+selector.value;
    const sections=v.groups.map(g=>{
      const section=document.createElement("section");section.className="release-group";
      const symbol=document.createElement("span");symbol.className="release-symbol";symbol.setAttribute("aria-hidden","true");symbol.textContent=g[0];
      const body=document.createElement("div"),h=document.createElement("h4"),ul=document.createElement("ul");h.textContent=g[1+lang];
      for(const line of g[3+lang]){const li=document.createElement("li");li.textContent=line;ul.append(li);}
      body.append(h,ul);section.append(symbol,body);return section;
    });
    document.getElementById("release-content").replaceChildren(...sections);
  }
  open.addEventListener("click",()=>{renderNotes();dialog.showModal();close.focus();});
  close.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener("close",()=>open.focus());
  new MutationObserver(()=>{if(dialog.open)renderNotes();}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  updateVersion();
})();

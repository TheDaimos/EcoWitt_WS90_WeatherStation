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
  "3.8.67": {
  "date": "2026-12-29",
  "headline": [
    "Zuverlässiger installieren und aktualisieren.",
    "More reliable installation and updates."
  ],
  "de": "Wartungsrelease: verlustfreie WebP-Hybridgrafiken, Installationspaket und entpackte Integration unter 99 MB.",
  "en": "Maintenance release: lossless hybrid WebP graphics; download and extracted integration below 99 MB.",
  "groups": [
    [
      "◈",
      "Installation & Updates",
      "Installation & updates",
      [
        "Installations-ZIP und entpackte Integration liegen jeweils unter 99 MB.",
        "Originalgrafiken erhalten; verlustfreies WebP und angepasste Auflösung ausgewählter Master. Wetterlogik und PRO-Ansichten unverändert."
      ],
      [
        "Both the installation ZIP and extracted integration are below 99 MB.",
        "Original artwork preserved; lossless WebP and selected master resolution adjustments. Weather logic and PRO views unchanged."
      ]
    ]
  ]
},
  "3.8.66": {
  "date": "2026-12-28",
  "headline": [
    "Zuverlässiger installieren und aktualisieren.",
    "More reliable installation and updates."
  ],
  "de": "Wartungsrelease: HACS-/Marketplace-Installation über eigenes ZIP. Der Funktionsumfang von 3.8 bleibt unverändert.",
  "en": "Maintenance release: dedicated HACS/Marketplace installation ZIP. All 3.8 features remain unchanged.",
  "groups": [
    [
      "◈",
      "Installation & Updates",
      "Installation & updates",
      [
        "Eigenes Release-ZIP für HACS/Marketplace. Kein Download der historischen Live-Demos erforderlich.",
        "Keine Änderungen an Wetterlogik, Grafiken und PRO-Ansichten."
      ],
      [
        "Dedicated release ZIP for HACS/Marketplace, without downloading historical live demos.",
        "No changes to weather logic, artwork or PRO views."
      ]
    ]
  ]
},
  "3.8.65": {
  "date": "2026-12-27",
  "headline": [
    "Deine Wetterstation wächst über sich hinaus.",
    "Your weather station goes further."
  ],
  "de": "Weather Station PRO: regionale Wetterlage, DWD-/OPERA-Radar und amtliche Wetterwarnungen mit optionalem WeatherRouter.",
  "en": "Weather Station PRO: regional weather, DWD/OPERA radar and official warnings with optional WeatherRouter.",
  "groups": [
    [
      "◈",
      "Weather Station PRO",
      "Weather Station PRO",
      [
        "Optionaler WeatherRouter erweitert die eigene Wetterstation um regionale Messwerte und Fachkarten.",
        "Standardansichten und lokale Sensorik bleiben ohne WeatherRouter verfügbar."
      ],
      [
        "Optional WeatherRouter adds regional observations and specialist maps.",
        "Standard views and local sensors remain available without WeatherRouter."
      ]
    ],
    [
      "↗",
      "Radar & Warnungen",
      "Radar & warnings",
      [
        "DWD-Radar und ergänzende OPERA-Abdeckung mit separater Quellenangabe.",
        "Amtliche Warnungen im eigenen Warnungscenter; fehlende Daten sind keine Entwarnung."
      ],
      [
        "DWD radar and complementary OPERA coverage with separate attribution.",
        "Official warnings in a dedicated centre; missing data is not an all-clear."
      ]
    ],
    [
      "◇",
      "Oberfläche & Einrichtung",
      "Interface & setup",
      [
        "Responsive Fachkarten und kompakter Warnungsbereich. Willkommensfenster mit WeatherRouter-Links; die gewohnte Über-Ansicht und der Footer bleiben erhalten."
      ],
      [
        "Responsive specialist views and compact warning area. Welcome screen includes WeatherRouter links; familiar About view and footer remain."
      ]
    ]
  ]
},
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
          "Zeigt die Wetterstation zwei Wetterzustände an, stehen diese direkt nebeneinander. Ab dem dritten lässt sich wie gewohnt durch das frei drehbare Wetterkarussell blättern.",
          "Die Werte für das Außenklima sind größer, die kleinen Instrumente und Statistiken sind mittig ausgerichtet. Wo genügend Platz vorhanden ist, stehen die Statistikwerte in einer Zeile und lassen dem Verlauf mehr Raum. Goldene Windrichtungsbeschriftungen vervollständigen das einheitliche Erscheinungsbild.",
          "Auch auf kleinen Displays bleibt die Übersicht ruhig: Die Verfügbarkeitsanzeige ist kompakter, das Logo behält seine Größe. Das Mondfenster lässt sich bei kräftigen Wettereffekten blickdicht einstellen, damit die Mondphasen gut zu erkennen bleiben."
        ],
        [
          "When the station shows two weather conditions, they appear side by side. From the third condition onward, you can browse them in the familiar freely rotating weather carousel.",
          "Outdoor climate readings are larger, and the smaller instruments and statistics are centered. Where space permits, the statistics share a single line, leaving more room for the chart. Gold wind direction labels complete the consistent design.",
          "The layout remains tidy on smaller displays, with a more compact availability indicator and a logo that keeps its size. The lunar window can be made opaque to keep moon phases visible even during intense weather effects."
        ]
      ],
      [
        "✦",
        "Atmospheric Intelligence Engine & Wettersprache",
        "Atmospheric Intelligence Engine & weather wording",
        [
          "Wie fühlt sich das Wetter draußen an? Die AIE beschreibt die Wetterlage jetzt mit Begriffen, die sich stärker an den tatsächlichen Messwerten orientieren. Dazu gehören Sommertage, Schwüle, böiger Wind und ein erhöhter UV-Index. Wo die Messwerte keine eindeutige Aussage zulassen, bleibt die Beschreibung bewusst zurückhaltend.",
          "Vom ersten Morgenlicht über den Sonnenaufgang bis zur einbrechenden Nacht werden die Übergänge des Tages verständlicher beschrieben.",
          "Wer mag, kann sich von einem wechselnden Leitspruch durch den Tag begleiten lassen. Hinweise auf mögliche Wetterrisiken haben Vorrang und erscheinen in Bernstein. Sie ersetzen keine amtlichen Wetterwarnungen."
        ],
        [
          "What does it feel like outside? The AIE now describes the weather in words more closely tied to the actual readings, including summer days, humid conditions, gusty winds and elevated UV levels. When the readings are inconclusive, the wording remains appropriately cautious.",
          "From the first morning light through sunrise to nightfall, the changing phases of the day are described more naturally.",
          "An optional changing motto adds a little variety to the day. Potential weather risks take priority and are highlighted in amber. These notices do not replace official weather warnings."
        ]
      ],
      [
        "⌘",
        "Einrichtung, Sicherung & Wiederherstellung",
        "Setup, backup & restoration",
        [
          "Auch nach der ersten Einrichtung lässt sich der Assistent erneut öffnen. Sensoren können gezielt neu zugeordnet, zurückgesetzt oder aus einer vorhandenen Sicherung wiederhergestellt werden.",
          "Änderungen lassen sich vor der Übernahme in Ruhe prüfen. Die bisherige Zuordnung wird gesichert, vorhandene Entitätsidentitäten und Messwertverläufe bleiben erhalten."
        ],
        [
          "The setup wizard can be reopened at any time. Individual sensor mappings can be changed, reset or restored from an existing backup.",
          "Review changes before applying them. The previous mapping is backed up, while existing entity identities and measurement history are preserved."
        ]
      ],
      [
        "☾",
        "Wetterglas & Himmelseffekte",
        "Weather glass & sky effects",
        [
          "Die Effektvorschau ist in die Bereiche Wetter, Himmel, Gimmicks, Silvester und Darstellung unterteilt. Jeder Bereich lässt sich einzeln öffnen. Während man durch die Einstellungen scrollt, bleibt das Vorschaubild sichtbar.",
          "Geöffnete Bereiche bleiben beim nächsten Aufruf erhalten; kleine Info-Symbole erläutern die Einstellungen. Astronomische Hinweise und lockere Sprüche können unabhängig voneinander abgeschaltet werden. Die vertrauten Wetter- und Himmelseffekte bleiben erhalten."
        ],
        [
          "The effect preview is organized into Weather, Sky, Gimmicks, New Year and Display. Each section opens separately, while the preview stays in view as you scroll through the settings.",
          "Open sections are remembered for the next visit, with small information icons explaining the settings. Astronomical hints and humorous sayings can be turned off independently. The familiar weather and sky effects remain available."
        ]
      ],
      [
        "✺",
        "Silvester – ein Feuerwerk zum Jahreswechsel",
        "New Year – a fireworks celebration",
        [
          "Für Silvester wurde eine eigene Feuerwerks-Engine entwickelt, die sich an den physikalischen Gegebenheiten eines echten Feuerwerks orientiert. Schwerkraft, Luftwiderstand, Wind und die Bewegung einzelner Leuchtpartikel bilden die Grundlage für die eigens entwickelten visuellen Effekte.",
          "Raketen steigen mit leuchtenden Schweifen in den Himmel. Aus den aufblühenden Feuerwerksfiguren entstehen goldene Weiden, Brokatkronen, farbige Sterne und glitzernde Funken, die langsam verglühen. Der Wind lässt Funken und Rauch abdriften. Die Animation bleibt bewusst lautlos und berücksichtigt die Schutzbereiche der Wetterstation sowie das Mondfenster.",
          "Acht individuell gestaltete Programme stehen zur Auswahl: Professional Grand Show, Classic New Year's Eve, Golden Elegance, Japanese Style, Silver & Ice, Grand Bombardement, Mega-Bombardement und Ambient New Year. Vom einzelnen Feuerwerkseffekt bis zum großen Finale lassen sich die verschiedenen Szenen in der Vorschau ausprobieren.",
          "Am Silvesterabend beginnt das Live-Feuerwerk noch vereinzelt, wird im Laufe der Nacht immer lebhafter und erreicht um Mitternacht seinen Höhepunkt. Wer nicht bis zum Jahreswechsel warten möchte, kann die Silvesternacht über einen zeitlich begrenzten Live-Test erleben oder die Feuerwerksschau direkt in der interaktiven Web-Demo ausprobieren."
        ],
        [
          "A dedicated fireworks engine was developed for New Year, inspired by the physical behavior of real fireworks. Gravity, air resistance, wind and the motion of individual luminous particles form the foundation of the custom visual effects.",
          "Rockets rise into the sky with glowing trails. Bursts bloom into golden willows, brocade crowns, colorful stars and glittering sparks that gradually fade. Wind carries sparks and smoke away. The animation is deliberately silent and respects the station's protected areas and lunar window.",
          "Choose from eight individually designed programmes: Professional Grand Show, Classic New Year's Eve, Golden Elegance, Japanese Style, Silver & Ice, Grand Bombardement, Mega-Bombardement and Ambient New Year. Explore everything from individual effects to a grand finale in the preview.",
          "On New Year's Eve, live fireworks begin with occasional bursts, grow livelier as the night progresses and reach their peak at midnight. A time-limited live test lets you experience the celebrations before the actual date, or explore the fireworks directly in the interactive web demo."
        ]
      ],
      [
        "✓",
        "Performance & Stabilität",
        "Performance & stability",
        [
          "Wechselnde Wetterbegriffe verschieben die Kopfzeile nicht mehr: Für sie ist ein fester zweizeiliger Bereich vorgesehen. Auch die Rückkehr aus den Instrumentendetails wurde überarbeitet, damit der One-Pager seine vorgesehene Höhe behält. Abgeschlossene Karussellanimationen werden sauber entfernt; das vertraute Nachfedern bleibt erhalten.",
          "Die Feuerwerks-Engine wird erst bei Bedarf geladen. Während die Effektvorschau geöffnet ist, pausiert das Live-Feuerwerk; außerhalb des Jahreswechsels bleibt die Engine ohne aktiven Test inaktiv."
        ],
        [
          "Changing weather descriptions now have a reserved two-line area, keeping the header in place. Returning from instrument details has also been refined to preserve the one-pager's intended height. Completed carousel animations are cleaned up without changing the familiar spring motion.",
          "The fireworks engine is loaded only when needed. Live fireworks pause while the effect preview is open, and the engine remains inactive outside the New Year period unless a test is running."
        ]
      ],
      [
        "✓",
        "Qualitätssicherung",
        "Quality assurance",
        [
          "Alle 27 DEV-Prüfgruppen, 18 native Home-Assistant-Tests und 36 Wetterwortprüfungen waren erfolgreich. In der erweiterten FINAL-Prüfung bestanden 15 von 16 Prüfgruppen. Die beobachteten Abweichungen bei Luftfeuchte-Tap, Böenbewegung und mobiler Höhe sind dokumentiert und wurden zur Veröffentlichung akzeptiert; sie gelten nicht als bestandene Prüfungen.",
          "Die Rückmeldung von realen Geräten zur V3.7.13 ist positiv. Wetterkarussell und Sprüche konnten mangels passender natürlicher Wetterlage nicht separat geprüft werden. Die vollständigen Prüfdetails stehen in den Release Notes auf GitHub."
        ],
        [
          "All 27 DEV test groups, 18 native Home Assistant tests and 36 weather wording checks passed. Extended FINAL testing passed 15 of 16 groups. The observed humidity tap, gust movement and mobile height deviations are documented and were accepted for release; they are not counted as passed checks.",
          "Feedback on V3.7.13 from real devices was positive. The weather carousel and sayings were not tested separately because suitable natural weather conditions were unavailable. See the full release notes on GitHub for testing details."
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
  function active(){return versions[selector.value] || versions["3.8.67"];}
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

document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => { const status=document.getElementById('copy-status'); try { await navigator.clipboard.writeText(button.dataset.copy); status.textContent='✓ '+button.dataset.copy; } catch { status.textContent=button.dataset.copy; } }));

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
      ]
    ]
  }
});
  for(const [v,entry] of Object.entries(versions)){entry.url="demos/v"+v+"/demo.html";entry.channel="FINAL";}
  const selector=document.getElementById("demo-version"), button=document.getElementById("demo-toggle"), mount=document.getElementById("demo-mount"), direct=document.getElementById("demo-direct"), title=document.getElementById("demo-version-title"), description=document.getElementById("demo-version-description");
  if(!selector || !button || !mount || !direct || !title || !description)return;
  const labels={de:["Demo starten","Demo schließen"],en:["Start demo","Close demo"]};
  function active(){return versions[selector.value] || versions["3.6.20"];}
  function setOpen(open){
    if(open){const frame=document.createElement("iframe");frame.className="demo-iframe";frame.title="Weather Station Premium V"+selector.value+" "+(active().channel||"DEV")+" – Simulation";frame.src=active().url;frame.referrerPolicy="no-referrer";mount.replaceChildren(frame);mount.hidden=false;}
    else{mount.replaceChildren();mount.hidden=true;}
    button.setAttribute("aria-expanded",String(open));
    button.querySelectorAll("[data-lang]").forEach(el=>{el.textContent=labels[el.dataset.lang][open?1:0];});
  }
  function updateVersion(){setOpen(false);direct.href=active().url;title.textContent="V"+selector.value+" "+(active().channel||"DEV");description.querySelectorAll("[data-lang]").forEach(el=>{el.textContent=active()[el.dataset.lang];});}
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

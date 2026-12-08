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
    "3.5.6": {url:"demos/v3.5.6/demo.html",channel:"FINAL",de:"V3.5.6 mit synchronem Mondfenster und optimiertem Wetterglas. Simulierte Messwerte; installierbare Version siehe GitHub Releases.",en:"V3.5.6 with synchronized lunar window and optimized weather glass. Simulated readings; see GitHub Releases for installable versions."},
    "3.5.5": {"url":"demos/v3.5.5/demo.html","channel":"FINAL","de":"Neueste FINAL-Demo mit Wetterglas, Himmels-Effekten und überarbeitetem Mondfenster. Simulierte Messwerte; das installierbare Release befindet sich noch in Finalisierung.","en":"Latest FINAL demo with weather glass, sky effects and refined lunar window. Simulated readings; the installable release is still being finalized."},
    "3.0.17": {url:"demos/v3.0.17/demo.html",channel:"FINAL",de:"Erste offizielle Version mit nativer Integration, Premium-Design und geprüfter Browser-Kompatibilität.",en:"First official version with native integration, premium design and verified browser compatibility."},
    "3.0.11": {url:"demos/v3.0.11/demo.html",de:"Verständlichere Wetterbegriffe, überarbeitete Astronomie und zusätzliche Fachinformationen.",en:"Clearer weather terminology, refined astronomy and additional technical details."},
    "3.0.10": {url:"demo/demo.html",de:"Archivstand: Sensorzuordnung, Warnhinweise bei fehlenden Quellen und überarbeitete Sichtbarkeitslogik.",en:"Archived version: sensor assignment, missing-source warnings and refined visibility logic."}
  });
  const selector=document.getElementById("demo-version"), button=document.getElementById("demo-toggle"), mount=document.getElementById("demo-mount"), direct=document.getElementById("demo-direct"), title=document.getElementById("demo-version-title"), description=document.getElementById("demo-version-description");
  if(!selector || !button || !mount || !direct || !title || !description)return;
  const labels={de:["Demo starten","Demo schließen"],en:["Start demo","Close demo"]};
  function active(){return versions[selector.value] || versions["3.5.6"];}
  function setOpen(open){
    if(open){const frame=document.createElement("iframe");frame.className="demo-iframe";frame.title="Weather Station Premium V"+selector.value+" "+(active().channel||"DEV")+" – Simulation";frame.src=active().url;frame.referrerPolicy="no-referrer";mount.replaceChildren(frame);mount.hidden=false;}
    else{mount.replaceChildren();mount.hidden=true;}
    button.setAttribute("aria-expanded",String(open));
    button.querySelectorAll("[data-lang]").forEach(el=>{el.textContent=labels[el.dataset.lang][open?1:0];});
  }
  function updateVersion(){setOpen(false);direct.href=active().url;title.textContent="V"+selector.value+" "+(active().channel||"DEV");description.querySelectorAll("[data-lang]").forEach(el=>{el.textContent=active()[el.dataset.lang];});}
  selector.addEventListener("change",updateVersion);
  button.addEventListener("click",()=>setOpen(button.getAttribute("aria-expanded")!=="true"));
  updateVersion();
})();

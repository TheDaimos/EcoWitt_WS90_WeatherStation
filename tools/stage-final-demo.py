"""Stage the FINAL website archive from exact immutable candidate bytes; never publish."""
import hashlib, json, shutil, subprocess, sys
from pathlib import Path
CANDIDATE="5fbe53d9cd2c1afc69823876a336224344444486"
SOURCE="cf52186bf2ba8b680f61ad6e73d737830a734e45"
root, dev, output = (Path(p).resolve() for p in sys.argv[1:4])
def git(path,*args):
    return subprocess.check_output(["git","-C",str(path),*args],text=True).strip()
def replace_one(text,old,new):
    assert text.count(old)==1, "unexpected source occurrence: "+old[:100]
    return text.replace(old,new,1)
def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()
assert git(root,"rev-parse","HEAD")==CANDIDATE
assert git(dev,"rev-parse","HEAD")==SOURCE
assert not output.exists()
site=output/"docs"
shutil.copytree(root/"docs",site)
target=site/"demos/v3.0.17"
runtime=root/"custom_components/weather_station_premium/www/runtime"
assert not target.exists()
shutil.copytree(runtime,target)
before={str(p.relative_to(runtime)):sha(p) for p in runtime.rglob("*") if p.is_file()}
assert all(sha(target/p)==h for p,h in before.items())
html=(dev/"frontend/demo.html").read_text(encoding="utf-8")
csp='<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'self\' data:; connect-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'; worker-src \'self\' blob:">'
html=replace_one(html,'<meta charset="utf-8">','<meta charset="utf-8">'+csp)
assert html.count("3.0.17 DEV")==2
html=html.replace("3.0.17 DEV","3.0.17 FINAL")
html=replace_one(html,"installNativeDemo(card,hass,entities,states,syncAie);","card._nativeSetupSeen=true;installNativeDemo(card,hass,entities,states,syncAie);")
(target/"demo.html").write_text(html,encoding="utf-8")
(target/"tests").mkdir()
adapter=(dev/"frontend/tests/native-demo.js").read_text(encoding="utf-8")
adapter=replace_one(adapter,"setup:{ready:true,complete:false}","setup:{ready:true,complete:true}")
(target/"tests/native-demo.js").write_text(adapter,encoding="utf-8")
# Only add FINAL to the existing archive; do not change either old demo.
p=site/"index.html"; html=p.read_text(encoding="utf-8")
html=replace_one(html,'<option value="3.0.11" selected>V3.0.11 DEV · Aktuell / Latest</option>','<option value="3.0.17" selected>V3.0.17 FINAL · Aktuell / Latest</option><option value="3.0.11">V3.0.11 DEV · Archiv / Archive</option>')
html=replace_one(html,'id="demo-direct" class="button" href="demos/v3.0.11/demo.html"','id="demo-direct" class="button" href="demos/v3.0.17/demo.html"')
html=replace_one(html,'id="demo-version-title">V3.0.11 DEV','id="demo-version-title">V3.0.17 FINAL')
html=replace_one(html,'Verständlichere Wetterbegriffe, überarbeitete Astronomie und zusätzliche Fachinformationen.','Erste offizielle Version mit nativer Integration, Premium-Design und geprüfter Browser-Kompatibilität.')
html=replace_one(html,'Clearer weather terminology, refined astronomy and additional technical details.','First official version with native integration, premium design and verified browser compatibility.')
# Website release wording is only staged for use after publication.
html=replace_one(html,'Weather Station Premium befindet sich in Entwicklung. Funktionen und Gerätekompatibilität werden vor einer öffentlichen Freigabe auf realen Home-Assistant-Installationen geprüft. Die Website-Version ist unabhängig von der Card-Version.','Weather Station Premium V3.0.17 ist die erste offizielle FINAL-Version. Die Live-Demo nutzt ausschließlich simulierte Daten. Die Website-Version ist unabhängig von der Integrationsversion.')
html=replace_one(html,'Weather Station Premium is in development. Features and device compatibility are to be tested on real Home Assistant installations before public release. The website version is independent of the card version.','Weather Station Premium V3.0.17 is the first official FINAL version. The live demo uses simulated data only. The website version is independent of the integration version.')
html=replace_one(html,'Installationsanleitung, unterstützte Entitäten und Downloads werden mit den freigegebenen Versionen ergänzt. Die Projektseite ist noch keine Installationsfreigabe.','Die native Home-Assistant-Integration steht als freigegebene Version über HACS (benutzerdefiniertes Repository) bereit. Anleitung und Releases findest du auf GitHub.')
html=replace_one(html,'Installation instructions, supported entities and downloads will be added with approved releases. This project page is not an installation release.','The native Home Assistant integration is available as a released version via HACS (custom repository). See GitHub for installation instructions and releases.')
p.write_text(html,encoding="utf-8")
p=site/"script.js"; js=p.read_text(encoding="utf-8")
js=replace_one(js,'const versions = Object.freeze({','const versions = Object.freeze({\n    "3.0.17": {url:"demos/v3.0.17/demo.html",channel:"FINAL",de:"Erste offizielle Version mit nativer Integration, Premium-Design und geprüfter Browser-Kompatibilität.",en:"First official version with native integration, premium design and verified browser compatibility."},')
js=replace_one(js,'versions[selector.value] || versions["3.0.11"]','versions[selector.value] || versions["3.0.17"]')
js=replace_one(js,'selector.value+" DEV – Simulation"','selector.value+" "+(active().channel||"DEV")+" – Simulation"')
js=replace_one(js,'selector.value+" DEV"','selector.value+" "+(active().channel||"DEV")')
p.write_text(js,encoding="utf-8")
# Record byte-level preservation of every historical demo.
for relative in ("demo","demos/v3.0.11"):
    prev=root/"docs"/relative
    assert {str(p.relative_to(prev)):sha(p) for p in prev.rglob("*") if p.is_file()}=={str(p.relative_to(site/relative)):sha(p) for p in (site/relative).rglob("*") if p.is_file()}
p=site/"DEMO-ARCHIVE.md"
p.write_text(p.read_text(encoding="utf-8")+"\nV3.0.17 FINAL (staged for publication only after release): exact runtime "+CANDIDATE+", simulation adapter from "+SOURCE+". Runtime bytes unchanged, earlier demos unchanged. No live HA connection.\n",encoding="utf-8")
(output/"DEMO-STAGE.json").write_text(json.dumps({"candidate":CANDIDATE,"source":SOURCE,"runtime_files":len(before),"runtime_sha256":before,"historical_demos_preserved":True,"published":False,"require_verified_release_before_publish":True},indent=2)+"\n")
print("PASS exact FINAL runtime and historical demo parity:",len(before))

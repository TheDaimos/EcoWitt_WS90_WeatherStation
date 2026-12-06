"""Read-only, SHA-pinned complete DEV source archive for independent backup."""
import hashlib, json, os, re, subprocess, sys, zipfile
from pathlib import Path
src=Path(sys.argv[1]).resolve(); out=Path(sys.argv[2]).resolve(); expected=sys.argv[3]
assert re.fullmatch(r"[a-f0-9]{40}",expected)
assert not out.is_relative_to(src)
out.mkdir(parents=True,exist_ok=False)
def git(*args): return subprocess.check_output(["git","-C",str(src),*map(str,args)])
def file_digest(p):
    with p.open("rb") as f: return {"bytes":p.stat().st_size,"sha256":hashlib.file_digest(f,"sha256").hexdigest()}
assert git("rev-parse","HEAD").decode().strip()==expected
assert git("rev-parse","--is-shallow-repository").decode().strip()=="false"
assert not git("status","--porcelain")
inventory={}
for record in git("ls-tree","-r","-z",expected).split(b"\0"):
    if not record: continue
    meta,rawpath=record.split(b"\t",1); mode,kind,oid=meta.decode().split(); p=rawpath.decode()
    assert kind=="blob" and mode in ("100644","100755"),p
    assert not p.startswith("/") and "\\" not in p and not any(x in ("",".","..",".git") for x in p.split("/")),p
    raw=git("cat-file","blob",oid)
    assert hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()==oid,p
    assert not raw.startswith(b"version https://git-lfs.github.com/spec/v1\n"),p
    inventory[p]={"git_blob":oid,"bytes":len(raw),"sha256":hashlib.sha256(raw).hexdigest()}
assert all(p in inventory for p in ("LICENSE","LICENSE.md","custom_components/weather_station_premium/LICENSE","VERSION"))
assert inventory["LICENSE"]["sha256"]==inventory["LICENSE.md"]["sha256"]==inventory["custom_components/weather_station_premium/LICENSE"]["sha256"]
assert git("show",expected+":VERSION").decode().strip()=="3.0.17 DEV"
assert any(p.startswith("artwork/aie/golden-master/") for p in inventory)
z=out/("WSP-V3.0.17-DEV-SOURCE-"+expected[:12]+".zip")
git("archive","--format=zip","--output",z,expected)
with zipfile.ZipFile(z) as archive:
    assert archive.testzip() is None
    files=[i for i in archive.infolist() if not i.is_dir()]
    assert len(files)==len(inventory) and {i.filename for i in files}==set(inventory)
    for i in files:
        with archive.open(i) as f: actual=hashlib.file_digest(f,"sha256").hexdigest()
        assert actual==inventory[i.filename]["sha256"],i.filename
bundle=out/("WSP-V3.0.17-DEV-HISTORY-"+expected[:12]+".bundle")
ref="refs/wsp-archive/approved-v3.0.17"
git("update-ref",ref,expected)
try:
    git("bundle","create",bundle,ref)
    git("bundle","verify",bundle)
    assert git("bundle","list-heads",bundle).decode().split()[0]==expected
finally: git("update-ref","-d",ref)
report={"status":"PASS","repository":"TheDaimos/EcoWitt_WS90_WeatherStation_Pub","source_sha":expected,"files":len(inventory),"license_sha256":inventory["LICENSE"]["sha256"],"zip":{"name":z.name,**file_digest(z)},"bundle":{"name":bundle.name,**file_digest(bundle)},"independent_backup_confirmed":False,"inventory":inventory}
(out/"SOURCE-ARCHIVE-EVIDENCE.json").write_text(json.dumps(report,indent=2,sort_keys=True)+"\n")
(out/"SHA256SUMS.txt").write_text("".join(file_digest(p)["sha256"]+"  "+p.name+"\n" for p in (z,bundle,out/"SOURCE-ARCHIVE-EVIDENCE.json")))
print(json.dumps({k:v for k,v in report.items() if k!="inventory"},indent=2))

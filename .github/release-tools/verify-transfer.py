"""SHA-pinned transfer rehearsal. Read-only: never commits, pushes or releases."""
import ast, hashlib, json, os, re, struct, subprocess, sys, tempfile, zipfile
from pathlib import Path, PurePosixPath

SOURCE="TheDaimos/EcoWitt_WS90_WeatherStation_Pub"
DEST="TheDaimos/EcoWitt_WS90_WeatherStation"
BASE="custom_components/weather_station_premium/"
RUNTIME=BASE+"www/runtime/"
BRAND="docs/assets/branding/"
SIZES=(32,64,128,256,512,1024,2048)
PUBLIC={BRAND+"emblem-"+str(n)+".png" for n in SIZES}|{BRAND+"contact-light-dark.png"}
EXT={".py",".json",".yaml",".yml",".js",".css",".png",".webp",".svg",".jpg",".jpeg",".txt",".md",".woff",".woff2",".ico"}
def check(ok,msg):
    if not ok: raise ValueError(msg)
def git(root,*args):
    return subprocess.check_output(["git","-C",str(root),*args])
def digest(raw):
    return {"bytes":len(raw),"sha256":hashlib.sha256(raw).hexdigest()}
def allowed(p):
    if "\\" in p or any(x in ("",".","..") for x in p.split("/")): return False
    if p in PUBLIC: return True
    if not p.startswith(BASE): return False
    rel=p[len(BASE):]
    if any(x.startswith(".") or x.lower() in {"__pycache__","tests","test","originals","private","artwork","node_modules"} for x in rel.split("/")): return False
    if any(x in rel.lower() for x in ("deploy-relay","personal","secret","credential","_pkg.")): return False
    return rel=="LICENSE" or PurePosixPath(p).suffix.lower() in EXT
def png(raw):
    check(raw[:8]==b"\x89PNG\r\n\x1a\n" and raw[12:16]==b"IHDR","invalid PNG")
    return list(struct.unpack(">II",raw[16:24]))
def verify():
    root=Path.cwd()
    check(os.environ.get("GITHUB_REPOSITORY")==DEST and os.environ.get("GITHUB_REF") in ("refs/heads/main","refs/heads/release-preparation/first-final","refs/heads/release-preparation/v3.6.20"),"wrong repository/ref")
    dest=os.environ["GITHUB_SHA"]
    check(git(root,"rev-parse","HEAD").decode().strip()==dest,"destination SHA mismatch")
    req=json.loads((Path(sys.argv[2]) if len(sys.argv)>2 else root/".github/release-control/dry-run.json").read_text())
    check(req["mode"]=="dry-run" and req["source_repository"]==SOURCE and req["destination_repository"]==DEST,"request not authorized for dry-run")
    sha=req["source_sha"]
    check(re.fullmatch(r"[0-9a-f]{40}",sha),"full source SHA required")
    out=Path(sys.argv[1]).resolve()
    check(not out.is_relative_to(root.resolve()),"staging must be outside worktree")
    out.mkdir(parents=True,exist_ok=False)
    for p in ["deploy-relay.json","frontend/ecowitt_ws90_pkg.yaml","artwork/master.png",BRAND+"originals/logo.png",BASE+"../private.txt",BASE+"tests/test.py",BASE+"secrets.yaml"]:
        check(not allowed(p),"policy accepted forbidden path "+p)
    check(allowed(BASE+"LICENSE") and not allowed(BASE+"unreviewed"),"extensionless license allowlist regression")
    entries={}
    with tempfile.TemporaryDirectory() as tmp:
        git(tmp,"init","-q")
        git(tmp,"-c","fetch.fsckObjects=true","fetch","--no-tags","--depth=1","https://github.com/"+SOURCE+".git",sha)
        check(git(tmp,"rev-parse","FETCH_HEAD^{commit}").decode().strip()==sha,"source SHA mismatch")
        for record in git(tmp,"ls-tree","-r","-z",sha).split(b"\0"):
            if not record: continue
            meta,path=record.split(b"\t",1)
            mode,kind,oid=meta.decode().split()
            p=path.decode()
            if not allowed(p):
                check(not p.startswith(BASE),"unreviewed managed path "+p)
                continue
            check(mode in ("100644","100755") and kind=="blob","non-regular file "+p)
            raw=git(tmp,"cat-file","blob",oid)
            check(not raw.startswith(b"version https://git-lfs.github.com/spec/v1\n"),"unresolved LFS pointer "+p)
            check(hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()==oid,"Git blob mismatch "+p)
            entries[p]=raw
        manifest=json.loads(entries[BASE+"www/runtime-manifest.json"])
        records=manifest["files"]
        check(bool(records) and set(records)=={p[len(RUNTIME):] for p in entries if p.startswith(RUNTIME)},"runtime manifest inventory mismatch")
        for p,item in records.items():
            raw=entries[RUNTIME+p]
            check(digest(raw)==item,"runtime manifest mismatch "+p)
            check(git(tmp,"show",sha+":frontend/"+p)==raw,"canonical runtime parity failure "+p)
    meta=json.loads(entries[BASE+"manifest.json"])
    ver=meta["version"]
    check(meta["domain"]=="weather_station_premium" and re.fullmatch(r"\d+\.\d+\.\d+",ver) and manifest["frontend_version"]==ver,"identity/version mismatch")
    for filename,names in [("build_info.py",("BUILD_VERSION","FRONTEND_VERSION")),("const.py",("VERSION","FRONTEND_VERSION"))]:
        vals={n.targets[0].id:ast.literal_eval(n.value) for n in ast.parse(entries[BASE+filename]).body if isinstance(n,ast.Assign) and len(n.targets)==1 and isinstance(n.targets[0],ast.Name) and n.targets[0].id in names}
        check(all(vals.get(n)==ver for n in names),"version mismatch "+filename)
    syntax={"python":0,"javascript":0,"json":0}
    for p,raw in entries.items():
        if p.endswith(".py"): ast.parse(raw,filename=p);syntax["python"]+=1
        elif p.endswith(".js"): subprocess.run(["node","--input-type=module","--check"],input=raw,check=True);syntax["javascript"]+=1
        elif p.endswith(".json"): json.loads(raw);syntax["json"]+=1
    branding={}
    for n in SIZES:
        p=BRAND+"emblem-"+str(n)+".png"
        check(png(entries[p])==[n,n],"emblem size mismatch "+p)
        branding[p]=digest(entries[p])
    check(PUBLIC<=entries.keys(),"missing public branding")
    for name in ("icon.png","icon@2x.png"):
        p=BASE+"brand/"+name
        branding[p]={"dimensions":png(entries[p]),**digest(entries[p])}
    existing={p:digest((root/p).read_bytes())==digest(entries[p]) for p in sorted(PUBLIC) if (root/p).is_file()}
    check(all(existing.values()),"existing public branding differs")
    zpath=out/"STAGED-DEV-BYTES-NOT-FINAL.zip"
    with zipfile.ZipFile(zpath,"w",compression=zipfile.ZIP_DEFLATED) as z:
        for p,raw in sorted(entries.items()):
            info=zipfile.ZipInfo(p,(1980,1,1,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16
            z.writestr(info,raw)
    with zipfile.ZipFile(zpath) as z:
        check(z.testzip() is None and len(z.namelist())==len(entries) and set(z.namelist())==set(entries),"ZIP inventory/CRC mismatch")
        for p,raw in entries.items(): check(digest(z.read(p))==digest(raw),"ZIP readback mismatch "+p)
    (out/"SHA256SUMS.json").write_text(json.dumps({p:digest(raw) for p,raw in sorted(entries.items())},indent=2)+"\n")
    report={"status":"PASS","mode":"dry-run","source_sha":sha,"destination_sha":dest,"source_version":ver,"integration_files":sum(p.startswith(BASE) for p in entries),"runtime_manifest_records_verified":len(records),"integration_bytes":sum(len(b) for p,b in entries.items() if p.startswith(BASE)),"image_files":sum(p.endswith((".png",".webp",".svg",".jpg",".jpeg")) for p in entries),"public_branding_files":len(PUBLIC),"existing_branding_byte_parity":existing,"branding":branding,"staged_files":len(entries),"staged_bytes":sum(map(len,entries.values())),"syntax":syntax,"archive":digest(zpath.read_bytes()),"canonical_runtime_parity":True,"archive_readback":True,"final_release_created":False,"final_metadata_applied":False,"repository_modified_by_runner":False,"open_gates":["operator acceptance","license/redistribution rights","FINAL metadata and URLs","HA/Hassfest/HACS/browser regression","independent PRE-MERGE and Golden Master","exact-SHA post-promotion CI","release authorization"]}
    (out/"TRANSFER-REPORT.json").write_text(json.dumps(report,indent=2)+"\n")
    print(json.dumps({k:v for k,v in report.items() if k!="branding"},indent=2))
if __name__=="__main__": verify()

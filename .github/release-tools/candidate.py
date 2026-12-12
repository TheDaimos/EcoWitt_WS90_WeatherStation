"""Build, archive and exercise the exact release candidate, without a remote write."""
import ast, hashlib, io, json, os, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path, PurePosixPath
from datetime import datetime, timezone

BASE="custom_components/weather_station_premium/"
RUNTIME=BASE+"www/runtime/"
SRC="TheDaimos/EcoWitt_WS90_WeatherStation_Pub"
DST="TheDaimos/EcoWitt_WS90_WeatherStation"
ROOT=Path.cwd()
TOOLS=Path(__file__).resolve().parent
def check(ok,msg):
    if not ok: raise RuntimeError(msg)
def cmd(*args,cwd=ROOT,env=None):
    return subprocess.check_output(list(map(str,args)),cwd=cwd,env=env)
def git(root,*args):
    return cmd("git","-C",root,*args)
def sha(raw): return hashlib.sha256(raw).hexdigest()
def digest(path): return {"bytes":path.stat().st_size,"sha256":sha(path.read_bytes())}
def full(v): return bool(re.fullmatch(r"[a-f0-9]{40}",v or ""))
def version(v): return bool(re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+",v or ""))
def read(path): return json.loads(path.read_text(encoding="utf-8"))
def write(path,obj):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(obj,indent=2,sort_keys=True)+"\n",encoding="utf-8")
def tracked(root,ref):
    files={}
    for row in git(root,"ls-tree","-r","-z",ref).split(b"\0"):
        if not row: continue
        meta,p=row.split(b"\t",1);mode,kind,oid=meta.decode().split();p=p.decode()
        check(kind=="blob" and mode in ("100644","100755"),"unsupported tracked object "+p)
        check(safe(p),"unsafe path "+p)
        files[p]=git(root,"cat-file","blob",oid)
    return files
def safe(p):
    return bool(p) and not p.startswith("/") and "\\" not in p and not any(x in ("",".","..",".git") for x in p.split("/"))
def zip_bytes(path,files):
    with zipfile.ZipFile(path,"w",compression=zipfile.ZIP_DEFLATED) as z:
        for p,b in sorted(files.items()):
            check(safe(p),"invalid archive path "+p)
            i=zipfile.ZipInfo(p,(1980,1,1,0,0,0));i.compress_type=zipfile.ZIP_DEFLATED;i.external_attr=0o100644<<16
            z.writestr(i,b)
    with zipfile.ZipFile(path) as z:
        check(z.testzip() is None and len(z.namelist())==len(files) and set(z.namelist())==set(files),"archive inventory/CRC")
        for p,b in files.items(): check(sha(z.read(p))==sha(b),"archive readback "+p)
    return digest(path)
def archive(root,ref,out,kind,ver):
    check(full(ref) and git(root,"rev-parse",ref+"^{commit}").decode().strip()==ref,"archive ref")
    files=tracked(root,ref)
    check(not any(p.startswith(".release-archive/") for p in files),"reserved path")
    meta={"repository":DST,"type":kind,"version":ver,"commit":ref,"created_utc":datetime.now(timezone.utc).isoformat(),"files":{p:{"bytes":len(b),"sha256":sha(b)} for p,b in sorted(files.items())}}
    files[".release-archive/inventory.json"]=(json.dumps(meta,indent=2,sort_keys=True)+"\n").encode()
    label=kind+"-"+ref[:12]
    z=out/(label+".zip");bundle=out/(label+".bundle")
    git(root,"update-ref","refs/wsp-archive/"+label,ref)
    try: git(root,"bundle","create",bundle,"refs/wsp-archive/"+label)
    finally: git(root,"update-ref","-d","refs/wsp-archive/"+label)
    git(root,"bundle","verify",bundle)
    refs=git(root,"bundle","list-heads",bundle).decode()
    check(ref in refs,"bundle does not contain expected ref")
    return {"commit":ref,"files":len(files)-1,"zip":z.name,"zip_digest":zip_bytes(z,files),"bundle":bundle.name,"bundle_digest":digest(bundle)}
def source_checkout(path,source):
    check(full(source),"source must be full SHA")
    path.mkdir()
    git(path,"init","-q")
    git(path,"-c","fetch.fsckObjects=true","fetch","--no-tags","https://github.com/"+SRC+".git",source)
    git(path,"checkout","--detach","FETCH_HEAD")
    check(git(path,"rev-parse","HEAD").decode().strip()==source,"wrong source SHA")
def manifest_order(meta):
    return ["domain","name"]+sorted(k for k in meta if k not in ("domain","name"))
def write_manifest(path,meta):
    ordered={k:meta[k] for k in manifest_order(meta)}
    path.write_text(json.dumps(ordered,indent=2)+"\n",encoding="utf-8")
def verify_candidate(tree,source,ver):
    check(version(ver) and full(source),"bad identity")
    meta=read(tree/BASE/"manifest.json"); rm=read(tree/BASE/"www/runtime-manifest.json")
    check(list(meta)==manifest_order(meta),"manifest key order: domain, name, then alphabetically")
    check(meta["domain"]=="weather_station_premium" and meta["version"]==ver and rm["frontend_version"]==ver,"versions")
    check(meta["documentation"]=="https://github.com/"+DST+"#readme" and meta["issue_tracker"]=="https://github.com/"+DST+"/issues","public URLs")
    check(read(tree/"hacs.json")["name"]==meta["name"],"HACS identity")
    for name in ("LICENSE","LICENSE.md","AUTHORS.md","COPYRIGHT.md","BRANDING.md","THIRD_PARTY_NOTICES.md"):
        check((tree/name).is_file() and (tree/BASE/name).is_file() and (tree/name).read_bytes()==(tree/BASE/name).read_bytes(),"legal file mismatch "+name)
    check(read(tree/"hacs.json")["hide_default_branch"] is True,"HACS release-only contract")
    check((tree/"VERSION").read_text().strip()==ver+" FINAL","release marker")
    check('RELEASE_CHANNEL = "final"' in (tree/BASE/"build_info.py").read_text(),"backend channel")
    check("VERSION+' FINAL'" in (tree/RUNTIME/"weather-station-premium.js").read_text(),"frontend channel")
    check("EXPECTED_FRONTEND+' FINAL'" in (tree/BASE/"www/panel.js").read_text(),"panel identity")
    check((tree/BASE/"brand/icon.png").is_file() and (tree/BASE/"brand/icon@2x.png").is_file(),"branding")
    paths={p.relative_to(tree/RUNTIME).as_posix() for p in (tree/RUNTIME).rglob("*") if p.is_file()}
    check(paths==set(rm["files"]),"runtime inventory")
    for p,item in rm["files"].items(): check(digest(tree/RUNTIME/p)==item,"runtime hash "+p)
    check(read(tree/"release-source.json")["source_sha"]==source,"provenance")
    dirs=[p.name for p in (tree/"custom_components").iterdir() if p.is_dir()]
    check(dirs==["weather_station_premium"],"one integration only")
    for p in (tree/BASE).rglob("*"):
        check(not p.is_symlink(),"symlink "+str(p))
        if p.is_file():
            check(not any(x in p.name.lower() for x in ("deploy-relay","_pkg.","secrets","personal")),"forbidden managed file")
            if p.suffix==".py": ast.parse(p.read_bytes(),filename=str(p))
            elif p.suffix==".js": subprocess.run(["node","--input-type=module","--check"],input=p.read_bytes(),check=True)
            elif p.suffix==".json": read(p)
    check(not any((tree/p).exists() for p in ("frontend","deploy-relay.json","deploy-relay-channel.json","artwork","tests","deliveries")),"DEV paths in candidate")
def transform(tree,req,stage):
    report=read(stage/"TRANSFER-REPORT.json");src=req["source_sha"];ver=req["version"]
    check(report["status"]=="PASS" and report["source_sha"]==src and report["source_version"]==ver,"transfer not verified / version mismatch")
    checks=read(stage/"SHA256SUMS.json")
    if (tree/BASE).exists(): shutil.rmtree(tree/BASE)
    with zipfile.ZipFile(stage/"STAGED-DEV-BYTES-NOT-FINAL.zip") as z:
        check(z.testzip() is None and len(z.namelist())==len(checks) and set(z.namelist())==set(checks),"stage inventory")
        for p,item in checks.items():
            check(safe(p) and (p.startswith(BASE) or re.fullmatch(r"docs/assets/branding/(?:emblem-(?:32|64|128|256|512|1024|2048)\.png|contact-light-dark\.png)",p)),"unapproved stage "+p)
            b=z.read(p);check({"bytes":len(b),"sha256":sha(b)}==item,"stage hash "+p)
            q=tree/p;q.parent.mkdir(parents=True,exist_ok=True);q.write_bytes(b)
    meta=read(tree/BASE/"manifest.json")
    meta["documentation"]="https://github.com/"+DST+"#readme";meta["issue_tracker"]="https://github.com/"+DST+"/issues";write_manifest(tree/BASE/"manifest.json",meta)
    p=tree/BASE/"build_info.py";s=p.read_text();check('RELEASE_CHANNEL = "dev"' in s,"unexpected build channel");p.write_text(s.replace('RELEASE_CHANNEL = "dev"','RELEASE_CHANNEL = "final"').replace("DRA's existing version-marker discovery reads this integration version.","Canonical integration release identity."))
    p=tree/BASE/"const.py";s=p.read_text();check("?v={FRONTEND_VERSION}" in s,"unexpected cache contract");p.write_text(s.replace("?v={FRONTEND_VERSION}","?v={FRONTEND_VERSION}-final"))
    for p in (tree/BASE/"www").rglob("*.js"):
        s=p.read_text();n=s.replace("?v="+ver,"?v="+ver+"-final").replace(ver+" DEV",ver+" FINAL")
        if p.name=="weather-station-premium.js":
            check("VERSION+' DEV'" in n,"unexpected frontend identity");n=n.replace("VERSION+' DEV'","VERSION+' FINAL'")
        if p.name=="panel.js":
            check("EXPECTED_FRONTEND+' DEV'" in n,"unexpected panel identity");n=n.replace("EXPECTED_FRONTEND+' DEV","EXPECTED_FRONTEND+' FINAL")
        if n!=s: p.write_text(n)
    rm=read(tree/BASE/"www/runtime-manifest.json")
    rm["source_of_truth"]=SRC+"@"+src+":frontend/"
    rm["release_channel"]="final";rm["source_commit"]=src
    rm["files"]={p:digest(tree/RUNTIME/p) for p in sorted(rm["files"])}
    write(tree/BASE/"www/runtime-manifest.json",rm)
    write(tree/"hacs.json",{"name":"Weather Station Premium","homeassistant":req["minimum_ha"],"hide_default_branch":True})
    (tree/"VERSION").write_text(ver+" FINAL\n")
    write(tree/"release-source.json",{"source_repository":SRC,"source_sha":src,"version":ver,"minimum_ha":req["minimum_ha"],"release_channel":"final","license_sha256":req.get("license_sha256")})
    template=(tree/".github/release-tools/README-FINAL.template.md").read_text(encoding="utf-8")
    (tree/"README.md").write_text(template.replace("@VERSION@",ver).replace("@MINIMUM_HA@",req["minimum_ha"]).replace("@SOURCE_SHA@",src),encoding="utf-8")
    cl=tree/"CHANGELOG.md";old=cl.read_text() if cl.exists() else "# Release history\n"
    check(f"## {ver} FINAL\n" not in old,"version already exists")
    cl.write_text(old.rstrip()+f"\n\n## {ver} FINAL\n\n- Native Weather Station Premium integration and approved runtime artwork.\n- Source commit: {src}.\n",encoding="utf-8")
    verify_candidate(tree,src,ver)
    # Runtime binaries must not be changed by final metadata/cache conversion.
    for p,item in checks.items():
        if PurePosixPath(p).suffix.lower() not in (".py",".js",".json",".yaml",".yml",".md",".txt",".css"):
            check(digest(tree/p)==item,"binary changed "+p)
    return checks
def prepare(work):
    req=read(ROOT/".github/release-control/prepare.json")
    ref=os.environ.get("GITHUB_REF")
    check(os.environ.get("GITHUB_REPOSITORY")==DST and (ref=="refs/heads/main" or (ref=="refs/heads/release-preparation/v3.7.13" and req["mode"]=="rehearsal")),"wrong target or rehearsal-only branch")
    check(req["mode"] in ("rehearsal","prepare") and version(req["version"]) and full(req["source_sha"]),"invalid prepare request")
    check(req["minimum_ha"]=="2026.9.0","minimum HA not validated by current harness")
    base=os.environ["GITHUB_SHA"];check(git(ROOT,"rev-parse","HEAD").decode().strip()==base,"wrong base")
    work.mkdir(parents=True,exist_ok=False)
    report=work/"evidence";report.mkdir()
    tr=work/"transfer-request.json";write(tr,{"mode":"dry-run","source_repository":SRC,"destination_repository":DST,"source_sha":req["source_sha"]})
    subprocess.run([sys.executable,"-B",str(TOOLS/"verify-transfer.py"),str(work/"transfer"),str(tr)],check=True)
    repo=work/"candidate";git(ROOT,"clone","--no-hardlinks",ROOT,repo);git(repo,"checkout","-b","wsp-candidate",base)
    check(git(repo,"rev-parse","--is-shallow-repository").decode().strip()=="false","full history required")
    old=archive(repo,base,report,"PRE_MERGE",req["version"])
    license=repo/"LICENSE";license_ok=license.is_file() and req.get("license_sha256")==sha(license.read_bytes())
    if req["mode"]=="prepare":
        check(ref=="refs/heads/main","actual prepare is main-only")
        # V3.5.6 only: operator explicitly requested publication after disclosure
        # of incomplete real-device acceptance. Do not manufacture acceptance.
        scoped=(req["version"]=="3.5.6" and req["source_sha"]=="cfd8936543d141c9834eda0f365f0b9d6ab98ef0" and req.get("operator_publication_authorization") is True and req.get("device_evidence")=="positive lunar-window tests on iPad and Android; comprehensive real-device acceptance not separately evidenced" and (ROOT/"docs/V3.5.6-RELEASE-DECISION.md").is_file())
        standard=(req.get("operator_acceptance") is True and req.get("redistribution_review") is True and req.get("release_notes_approved") is True)
        check(req.get("approved_source_sha")==req["source_sha"] and (standard or scoped) and isinstance(req.get("release_notes"),str) and req["release_notes"].strip() and license_ok,"explicit source, release authorization and license evidence required")
    checks=transform(repo,req,work/"transfer")
    if req["mode"]=="prepare":
        (repo/"RELEASE-NOTES.md").write_text(req["release_notes"].strip()+"\n",encoding="utf-8")
    else:
        (repo/"RELEASE-NOTES.md").write_text("# REHEARSAL ONLY – not a released version\n\n"+"V3.7.13 isolated candidate; release notes and operator approval pending.",encoding="utf-8")
    git(repo,"add","-A");git(repo,"-c","user.name=WSP release automation","-c","user.email=release@users.noreply.github.com","commit","-m","Prepare WSP "+req["version"]+" FINAL from "+req["source_sha"])
    candidate=git(repo,"rev-parse","HEAD").decode().strip()
    check(git(repo,"rev-parse","HEAD^").decode().strip()==base,"candidate parent")
    diff=git(repo,"diff","--name-only",base,candidate).decode().splitlines()
    check(all(p.startswith(BASE) or p in ("README.md","VERSION","hacs.json","CHANGELOG.md","release-source.json","RELEASE-NOTES.md") or p in checks for p in diff),"unapproved changed paths")
    snapshot=archive(repo,candidate,report,"CANDIDATE",req["version"])
    install=report/("Weather-Station-Premium-"+req["version"]+"-INSTALL.zip")
    files=tracked(repo,candidate)
    install_digest=zip_bytes(install,{p:b for p,b in files.items() if p.startswith(BASE)})
    result={"mode":req["mode"],"base_sha":base,"candidate_sha":candidate,"source_sha":req["source_sha"],"version":req["version"],"minimum_ha":req["minimum_ha"],"license_approved":license_ok,"premerge":old,"candidate":snapshot,"install":{"name":install.name,**install_digest},"changed_paths":diff,"checks":{"transfer":True,"metadata":True,"binary_parity":True,"archive":True},"release_created":False}
    write(report/"PREPARE.json",result)
    shutil.copyfile(work/"transfer"/"TRANSFER-REPORT.json",report/"TRANSFER-REPORT.json")
    shutil.copyfile(work/"transfer"/"SHA256SUMS.json",report/"TRANSFER-SHA256SUMS.json")
    print(json.dumps(result,indent=2))
def tests(work,tree,source,ver,minimum):
    # Use the actual candidate runtime, not a simulated product implementation.
    fixture=work/"fixture";source_checkout(fixture,source)
    check((fixture/"tests/integration/requirements.txt").is_file(),"HA harness absent")
    shutil.rmtree(fixture/BASE);shutil.copytree(tree/BASE,fixture/BASE)
    # The historical native test has a hardcoded 3.0.3 identity. Bind only this
    # exact assertion to the candidate manifest version; do not relax any behavior.
    p=fixture/"tests/integration/test_shell.py";s=p.read_text()
    old="attributes['backend_version']=='3.0.3'"
    if old in s:
        check(s.count(old)==1,"unexpected historical assertion count")
        p.write_text(s.replace(old,"attributes['backend_version']=="+repr(ver)))
    # V3.5.6 uses the current source fixtures without historical role rewrites.
    catalog=read(tree/BASE/"catalog.json")
    specs=catalog["source_specs"]
    check(len(specs)==32 and "solar_radiation" not in specs and "uv_index" in specs,"V3.5.6 role contract")
    # Same exact native fixture adjustments as the passing pinned DEV QA.
    s=p.read_text()
    for before,after,count in [
        ("len(result['data_schema'].schema)==62","len(result['data_schema'].schema)==64",2),
        ("len(entry.options['backup']['sources'])==31","len(entry.options['backup']['sources'])==32",1),
    ]:
        check(s.count(before)==count,"unexpected historical native fixture "+before)
        s=s.replace(before,after)
    p.write_text(s)
    # Retain the additional historical configuration test; bind the count to
    # the independently checked 32-role catalog, and preserve round-trip checks.
    old_model=fixture/"frontend/tests/test-configuration-model.mjs"
    s=old_model.read_text()
    before="Object.keys(v.sources).length,23"
    check(s.count(before)==1,"unexpected historical model fixture")
    s=s.replace(before,"Object.keys(v.sources).length,32")
    for before,after in [
        ("assert.deepEqual(parseConfigurationYAML(exportConfiguration(v)),v);","assert.deepEqual(parseConfigurationYAML(exportConfiguration(v)),{...v,helpers:{...v.helpers,hide_sunrise_ice_possible:false}});"),
        ("assert.deepEqual(parseConfigurationYAML(JSON.stringify(v)),v);","assert.deepEqual(parseConfigurationYAML(JSON.stringify(v)),{...v,helpers:{...v.helpers,hide_sunrise_ice_possible:false}});"),
    ]:
        check(s.count(before)==1,"unexpected historical roundtrip fixture")
        s=s.replace(before,after)
    old_model.write_text(s)
    print("Fixture-only adjustments: exact 32-role catalog, 64 form fields, 32 backup roles and explicit historical helper default.")

    # Execute independent actual ESM tests against the staged runtime modules.
    rt=fixture/"frontend"
    for p in (tree/RUNTIME).rglob("*"):
        q=rt/p.relative_to(tree/RUNTIME)
        if p.is_file():
            q.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(p,q)
    for name in ("test-v310-sensor-status.mjs","test-history.mjs","test-effects-astronomy.mjs","test-configuration-model.mjs","test-v311-terminology.mjs","test-aie-journal.mjs","test-moon-selection.mjs"):
        p=rt/"tests"/name
        check(p.is_file(),"required regression absent "+name)
        subprocess.run(["node",str(p)],cwd=fixture,check=True)
    subprocess.run([sys.executable,"-m","pip","install","playwright==1.65.3","-r",str(fixture/"tests/integration/requirements.txt"),"-r",str(fixture/"frontend/tests/requirements.txt")],check=True)
    subprocess.run([sys.executable,"-m","pip","install","--no-deps","--force-reinstall","homeassistant=="+minimum],check=True)
    subprocess.run([sys.executable,"-m","pytest","-q","tests/integration","--junitxml="+str(work/"ha-junit.xml")],cwd=fixture,check=True)
    subprocess.run([sys.executable,"-m","playwright","install","--with-deps","chromium","webkit"],check=True)
    subprocess.run([sys.executable,str(TOOLS/"browser-smoke.py"),str(fixture),ver,str(work/"browser-results.json")],check=True)
    return {"node_regressions":7,"ha_harness":minimum,"ha_pytest":True,"chromium":True,"webkit":True}
def exercise(work):
    out=work/"evidence";r=read(out/"PREPARE.json");repo=work/"candidate"
    check(git(repo,"rev-parse","HEAD").decode().strip()==r["candidate_sha"],"candidate SHA changed")
    # Isolated local remote only: prove non-force promotion, exact SHA, archive,
    # explicit tag and immutable target, without modifying GitHub.
    bare=work/"rehearsal-remote.git";git(work,"init","--bare",bare)
    git(repo,"push",bare,r["base_sha"]+":refs/heads/main")
    git(repo,"push",bare,r["candidate_sha"]+":refs/heads/main")
    check(git(bare,"rev-parse","refs/heads/main").decode().strip()==r["candidate_sha"],"local promotion mismatch")
    verify_candidate(repo,r["source_sha"],r["version"])
    gold=archive(repo,r["candidate_sha"],out,"REHEARSAL_ARCHIVE",r["version"])
    tag="v"+r["version"];git(repo,"tag",tag,r["candidate_sha"]);git(repo,"push",bare,"refs/tags/"+tag)
    check(git(bare,"rev-parse","refs/tags/"+tag).decode().strip()==r["candidate_sha"],"local tag mismatch")
    negative=[]
    for bad in ("not-a-sha","",r["candidate_sha"][:-1]):
        check(not full(bad),"invalid SHA accepted");negative.append("invalid SHA rejected")
    write(out/"LOCAL-TRANSPORT.json",{"status":"PASS","local_only":True,"candidate_sha":r["candidate_sha"],"simulated_tag":tag,"tag_target":r["candidate_sha"],"archive":gold,"remote_publication":False})
    result=tests(work,repo,r["source_sha"],r["version"],r["minimum_ha"])
    shutil.copyfile(work/"ha-junit.xml",out/"ha-junit.xml");shutil.copyfile(work/"browser-results.json",out/"browser-results.json")
    r["checks"].update(result);write(out/"PREPARE.json",r)
    write(out/"REHEARSAL.json",{"status":"PASS","local_only":True,"candidate_sha":r["candidate_sha"],"simulated_main":r["candidate_sha"],"simulated_tag":tag,"tag_target":r["candidate_sha"],"rehearsal_archive":gold,"checks":r["checks"],"negative_tests":negative,"remote_publication":False,"actual_hacs_repo_check":False,"real_device_acceptance":False})
    print("PASS local promotion, exact-SHA archive and local tag; no remote publication")
def post(work):
    work.mkdir(parents=True,exist_ok=False)
    p=read(ROOT/"release-source.json");expected=os.environ["EXPECTED_SHA"]
    check(full(expected) and git(ROOT,"rev-parse","HEAD").decode().strip()==expected and git(ROOT,"ls-remote","origin","refs/heads/main").decode().split()[0]==expected,"post-promotion SHA mismatch")
    verify_candidate(ROOT,p["source_sha"],p["version"])
    result=tests(work,ROOT,p["source_sha"],p["version"],p["minimum_ha"])
    write(work/"POST-TESTS.json",{"sha":expected,"checks":result})
def golden(work):
    work.mkdir(parents=True,exist_ok=False)
    p=read(ROOT/"release-source.json");expected=os.environ["EXPECTED_SHA"]
    check(full(expected) and expected==git(ROOT,"rev-parse","HEAD").decode().strip() and git(ROOT,"ls-remote","origin","refs/heads/main").decode().split()[0]==expected,"golden SHA mismatch")
    verify_candidate(ROOT,p["source_sha"],p["version"])
    master=archive(ROOT,expected,work,"GOLDEN_MASTER",p["version"])
    z=work/("Weather-Station-Premium-"+p["version"]+"-INSTALL.zip")
    package=zip_bytes(z,{p:b for p,b in tracked(ROOT,expected).items() if p.startswith(BASE)})
    result={"status":"PASS","sha":expected,"source_sha":p["source_sha"],"version":p["version"],"golden":master,"install":{"name":z.name,**package}}
    write(work/"GOLDEN.json",result);print(json.dumps(result,indent=2))
if __name__=="__main__":
    action=sys.argv[1];work=Path(sys.argv[2]).resolve()
    check(not work.is_relative_to(ROOT.resolve()),"work outside checkout")
    {"prepare":prepare,"exercise":exercise,"post":post,"golden":golden}[action](work)

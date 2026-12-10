"""Extended QA of the exact archived FINAL install ZIP. No publishing or remote writes."""
import hashlib, json, os, shutil, subprocess, sys, zipfile
from pathlib import Path
from candidate import BASE, RUNTIME, SRC, DST, check, full, read, write, digest, safe, source_checkout

def run(work, evidence, out):
    check(os.environ.get("GITHUB_REPOSITORY")==DST and os.environ.get("GITHUB_REF")=="refs/heads/release-preparation/v3.6.20","isolated QA only")
    q=read(evidence/"PREPARE.json")
    check(q["mode"]=="rehearsal" and q["release_created"] is False and q["version"]=="3.6.20","wrong rehearsal")
    check(q["source_sha"]=="a21dc68b67102630f224307cdc67f9c0b5a88562" and full(q["candidate_sha"]),"source/candidate identity")
    zpath=evidence/q["install"]["name"]
    check(zpath.parent==evidence and digest(zpath)=={k:q["install"][k] for k in ("bytes","sha256")},"install digest")
    work.mkdir(parents=True,exist_ok=False)
    out.mkdir(parents=True,exist_ok=False)
    fixture=work/"fixture"
    source_checkout(fixture,q["source_sha"])
    component=fixture/BASE
    shutil.rmtree(component)
    with zipfile.ZipFile(zpath) as z:
        names=z.namelist()
        check(z.testzip() is None and len(names)==len(set(names)) and all(safe(n) and n.startswith(BASE) and not n.endswith("/") for n in names),"install archive paths/CRC")
        for n in names:
            p=fixture/n;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(z.read(n))
    check(read(component/"manifest.json")["version"]==q["version"],"manifest version")
    check('RELEASE_CHANNEL = "final"' in (component/"build_info.py").read_text(),"backend channel")
    manifest=read(component/"www/runtime-manifest.json")
    check(manifest["release_channel"]=="final" and manifest["source_commit"]==q["source_sha"] and manifest["frontend_version"]==q["version"],"runtime identity")
    runtime=fixture/RUNTIME
    check(set(manifest["files"])=={p.relative_to(runtime).as_posix() for p in runtime.rglob("*") if p.is_file()},"runtime inventory")
    # Tests serving /frontend receive the exact archived runtime bytes, including nested artwork.
    for rel,item in manifest["files"].items():
        p=runtime/rel
        check(digest(p)==item,"archive runtime hash "+rel)
        dest=fixture/"frontend"/rel
        dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,dest)
        check(digest(dest)==item,"fixture runtime overlay "+rel)
    # Adjust only explicit channel expectations in the pinned test/fixture sources.
    # No production JS, functional assertions or timeouts are changed.
    patches={
        "tools/test-v350-browser.py":2,
        "tools/test-v350-demo.py":2,
        "frontend/tests/v350_support.py":1,
        "frontend/tests/test-v350-about.mjs":2,
    }
    changes=[]
    for rel,count in patches.items():
        p=fixture/rel;before=p.read_text(encoding="utf-8")
        check(before.count("3.6.20 DEV")==count,"unexpected identity assertions "+rel)
        after=before.replace("3.6.20 DEV","3.6.20 FINAL")
        if rel=="tools/test-v350-demo.py":
            check(after.count("3.6.20-DEV-Demo.html")==1,"demo name")
            after=after.replace("3.6.20-DEV-Demo.html","3.6.20-FINAL-Demo.html")
        p.write_text(after,encoding="utf-8")
        changes.append({"file":rel,"identity_replacements":count,"original_sha256":hashlib.sha256(before.encode()).hexdigest(),"fixture_sha256":hashlib.sha256(after.encode()).hexdigest()})
    demo=fixture/"frontend/demo.html"
    before=demo.read_text(encoding="utf-8");check("3.6.20 DEV" in before,"demo identity")
    demo.write_text(before.replace("3.6.20 DEV","3.6.20 FINAL"),encoding="utf-8")
    (fixture/"VERSION").write_text(q["version"]+" FINAL\n",encoding="utf-8")
    report={"status":"RUNNING","source_sha":q["source_sha"],"candidate_sha":q["candidate_sha"],"install":q["install"],"runtime_files":len(manifest["files"]),"fixture_only_changes":changes,"real_device":False,"groups":[]}
    write(out/"EXTENDED-QA.json",report)
    def execute(name,args):
        print("START",name,flush=True)
        result=subprocess.run(args,cwd=fixture)
        report["groups"].append({"name":name,"exit_code":result.returncode,"passed":result.returncode==0})
        write(out/"EXTENDED-QA.json",report)
        print("PASS" if result.returncode==0 else "FAIL",name,flush=True)
    if os.environ.get("WSP_AB_DIAGNOSTIC")=="1":
        # Separate, unchanged DEV control checkout and exact FINAL archive.
        dev=work/"dev-control"
        source_checkout(dev,q["source_sha"])
        results=[]
        for name,root in (("DEV",dev),("FINAL",fixture)):
            script=root/"tools/test-v350-browser.py"
            raw=script.read_text()
            needle="    labels=c.locator('.solar-events .event-item>span').all_text_contents()"
            check(raw.count(needle)==1,"diagnostic anchor")
            # Evidence only: original assertion, timeouts and all runtime bytes remain unchanged.
            extra=needle+"\n    print('SOLAR TRACE',"+repr(name)+",p.evaluate(\"()=>({now:new Date().toISOString(),alt:demoCard._atmoCelestial?.sun?.alt,minute:demoCard._skyMinute,phase:demoCard.shadowRoot.querySelector('[data-solar-phase]')?.textContent,items:[...demoCard.shadowRoot.querySelectorAll('.solar-events .event-item')].map(e=>({text:e.textContent,active:e.classList.contains('is-active'),html:e.outerHTML}))})\"),labels,flush=True)"
            # repr is Python built-in; generated script retains original assertion.
            script.write_text(raw.replace(needle,extra))
            for i in range(3):
                args=[sys.executable,str(script),"--browser","webkit"]
                log=out/(name+"-terminology-"+str(i+1)+".log")
                with log.open("w") as f:
                    rc=subprocess.run(args,cwd=root,stdout=f,stderr=subprocess.STDOUT).returncode
                print(name,i+1,rc,log.read_text(),flush=True)
                results.append({"channel":name,"attempt":i+1,"exit_code":rc})
        report["diagnostic_results"]=results
        report["status"]="DIAGNOSTIC_ONLY"
        write(out/"EXTENDED-QA.json",report)
        return
    try:
        execute("about-node",["node","frontend/tests/test-v350-about.mjs"])
        for browser in ("chromium","webkit"):
            for name,script in (("effects","frontend/tests/test-v350-effects.py"),("terminology","tools/test-v350-browser.py"),("layout","tools/test-v351-layout.py"),("instruments","tools/test-v361-instruments.py"),("wizard","tools/test-v3612-wizard.py")):
                args=[sys.executable,script,"--browser",browser]
                if name=="effects":args+=["--out",str(out/browser/"effects")]
                execute(browser+"-"+name,args)
        execute("standalone-build",[sys.executable,"frontend/build-demo.py"])
        if report["groups"][-1]["passed"]:
            execute("standalone-offline-both-engines",[sys.executable,"tools/test-v350-demo.py"])
        for p in (fixture/"deliveries").rglob("*.json"):
            rel=p.relative_to(fixture/"deliveries")
            dest=out/"suite-results"/rel;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,dest)
        demo_path=fixture/"frontend/demo-standalone.html"
        if demo_path.is_file():
            shutil.copyfile(demo_path,out/"Weather-Station-Premium-3.6.20-FINAL-Demo.html")
            report["demo_digest"]=digest(out/"Weather-Station-Premium-3.6.20-FINAL-Demo.html")
        check(len(report["groups"])==13 and all(g["passed"] for g in report["groups"]),"extended QA failed or incomplete")
        report["status"]="PASS"
    except BaseException:
        report["status"]="FAIL";raise
    finally:
        write(out/"EXTENDED-QA.json",report)
    print(json.dumps(report,indent=2))
if __name__=="__main__":
    run(*[Path(p).resolve() for p in sys.argv[1:4]])

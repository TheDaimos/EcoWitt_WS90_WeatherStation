"""Privileged release controller. Only runs after explicit SHA-bound approval."""
import json, os, re, subprocess, sys
from pathlib import Path
from candidate import ROOT, BASE, DST, check, full, version, read, write, digest, git, verify_candidate

def gh(*args):
    return subprocess.check_output(["gh",*map(str,args)],cwd=ROOT)
def api(path):
    return json.loads(gh("api","repos/"+DST+"/"+path))
def remote(ref):
    lines=git(ROOT,"ls-remote","origin",ref).decode().splitlines()
    check(len(lines)<=1,"ambiguous remote ref")
    return lines[0].split()[0] if lines else None
def run_ok(run, workflow, head, branch):
    check(type(run) is int and run>0,"invalid run ID")
    j=api("actions/runs/"+str(run))
    check(j["head_sha"]==head and j["head_branch"]==branch and j["path"].split("@")[0]==".github/workflows/"+workflow and j["status"]=="completed" and j["conclusion"]=="success" and j["head_repository"]["full_name"]==DST,"required run not green for exact commit/workflow")
def obtain(run,name,out):
    out.mkdir(parents=True,exist_ok=False)
    gh("run","download",run,"--repo",DST,"--name",name,"--dir",out)
def match(path,expected):
    check(path.is_file() and digest(path)==expected,"artifact mismatch "+path.name)
# One-time, operator-authorized PRE_MERGE exception. Never represents an external backup.
# Scope is deliberately pinned to this already reviewed candidate and original main.
WAIVER_SCOPE={"base_sha":"f5ef5600ced903c30462f83867b46ce23e62c2b7","candidate_sha":"5fbe53d9cd2c1afc69823876a336224344444486","source_sha":"cf52186bf2ba8b680f61ad6e73d737830a734e45","version":"3.0.17","prepare_run":47684516454}
WAIVER_POLICY={"mode":"github_artifact_only","operator_waiver":True,"independent_backup_confirmed":False,"artifact_id":16002596433,"artifact_sha256":"4ce4b6148ee079872de936bbb8f144ac58739edccde3b9ad2320bb27307b36d1","zip_sha256":"db38a73261415c3dddcc685df8751d9c90a5003469adfef4d1562f1ff59b866b","bundle_sha256":"dcf1b5ceac9bc1fe71d33debe02999302d95d141546e75452cc904a2958e164d","reference":"https://github.com/TheDaimos/EcoWitt_WS90_WeatherStation/actions/runs/47684516454/artifacts/16002596433","statement":"Ich verzichte ausdrücklich auf die zusätzliche externe PRE-MERGE-Sicherung und möchte die Archivierungsrichtlinie entsprechend anpassen. Das vorhandene GitHub-Sicherungsarchiv genügt mir. Finalisierung fortsetzen."}

def waiver_ok(req):
    return (all(req.get(k)==v for k,v in WAIVER_SCOPE.items())
            and req.get("premerge_policy")==WAIVER_POLICY
            and req.get("independent_premerge") is None
            and req.get("action")=="promote" and req.get("authorize") is True)

def check_waiver_contract():
    valid={**WAIVER_SCOPE,"premerge_policy":dict(WAIVER_POLICY),"action":"promote","authorize":True}
    check(waiver_ok(valid),"authorized waiver self-test failed")
    for key in WAIVER_SCOPE:
        check(not waiver_ok({**valid,key:"wrong"}),"waiver accepted wrong "+key)
    for key in WAIVER_POLICY:
        check(not waiver_ok({**valid,"premerge_policy":{**WAIVER_POLICY,key:"wrong"}}),"waiver accepted wrong "+key)
    check(not waiver_ok({**valid,"authorize":False}),"waiver accepted no approval")
    check(not waiver_ok({**valid,"independent_premerge":{"reference":"invented"}}),"waiver accepted external claim")
    print("PASS one-time PRE_MERGE waiver contract and negative scope tests")

def guard(kind):
    check(os.environ["GITHUB_REPOSITORY"]==DST,"wrong controller repository")
    path=".github/release-control/"+kind+".json"
    req=read(ROOT/path)
    anchor=req["base_sha"] if kind=="promote" else req["candidate_sha"]
    check(full(anchor) and full(req["candidate_sha"]) and full(req["source_sha"]) and version(req["version"]),"bad request")
    # The control commit is exactly one child of the reviewed main commit.
    check(git(ROOT,"rev-parse","HEAD^").decode().strip()==anchor,"control branch is not based on approved anchor")
    changed=git(ROOT,"diff","--name-only",anchor,"HEAD").decode().splitlines()
    if kind=="promote" and waiver_ok(req):
        check_waiver_contract()
        check(set(changed)=={path,".github/release-tools/promotion.py"} and len(changed)==2,"waiver branch changes more than request and scoped controller")
    else:
        check(changed==[path],"control branch changes more than request")
    branch="ops/wsp-final-"+kind+"/v"+req["version"]+"-"+req["candidate_sha"][:12]
    check(os.environ["GITHUB_REF"]=="refs/heads/"+branch,"wrong control branch")
    check(req["authorize"] is True and req["action"]==kind,"explicit approval missing")
    return req
def validate_prepare(r, req, evidence):
    check(r["mode"]=="prepare" and r["license_approved"] is True and r["release_created"] is False,"not an approved prepare artifact")
    for k in ("base_sha","candidate_sha","source_sha","version"):
        check(r[k]==req[k],"prepare identity mismatch "+k)
    checks=r["checks"]
    for k in ("transfer","metadata","binary_parity","archive","ha_pytest","chromium","webkit"):
        check(checks.get(k) is True,"prepare gate "+k)
    check(checks["node_regressions"]>=4,"node regressions missing")
    rehearsal=read(evidence/"REHEARSAL.json")
    check(rehearsal["status"]=="PASS" and rehearsal["candidate_sha"]==req["candidate_sha"] and rehearsal["remote_publication"] is False,"rehearsal missing")
    for part in ("premerge","candidate"):
        a=r[part]
        check(a["commit"]==r["base_sha" if part=="premerge" else "candidate_sha"],"archive identity")
        for typ in ("zip","bundle"):
            p=evidence/a[typ];check(p.parent==evidence,"archive path");match(p,a[typ+"_digest"])
    a=r["premerge"]
    if waiver_ok(req):
        att=req["premerge_policy"]
        check(att["zip_sha256"]==a["zip_digest"]["sha256"] and att["bundle_sha256"]==a["bundle_digest"]["sha256"],"waiver archive hashes mismatch")
        artifact=api("actions/artifacts/"+str(att["artifact_id"]))
        check(artifact["id"]==att["artifact_id"] and artifact["name"]=="WSP-FINAL-candidate-evidence" and artifact["expired"] is False and artifact["digest"]=="sha256:"+att["artifact_sha256"] and artifact["workflow_run"]["id"]==req["prepare_run"] and artifact["workflow_run"]["head_sha"]==req["base_sha"],"waiver artifact identity mismatch")
        print("PASS verified GitHub PRE_MERGE ZIP/bundle; external backup explicitly waived, not attested")
    else:
        att=req["independent_premerge"]
        check(att["zip_sha256"]==a["zip_digest"]["sha256"] and att["bundle_sha256"]==a["bundle_digest"]["sha256"] and isinstance(att["reference"],str) and bool(att["reference"].strip()),"independent PRE-MERGE attestation missing")
def promote(out):
    q=guard("promote")
    check(remote("refs/heads/main")==q["base_sha"],"main changed; reprepare required")
    check(remote("refs/tags/v"+q["version"]) is None,"version tag already exists")
    run_ok(q["prepare_run"],"wsp-final-prepare.yml",q["base_sha"],"main")
    e=out/"prepare";obtain(q["prepare_run"],"WSP-FINAL-candidate-evidence",e)
    r=read(e/"PREPARE.json");validate_prepare(r,q,e)
    bundle=e/r["candidate"]["bundle"]
    git(ROOT,"bundle","verify",bundle)
    refs=git(ROOT,"bundle","list-heads",bundle).decode().splitlines()
    check(len(refs)==1 and refs[0].split()[0]==q["candidate_sha"],"candidate bundle ref mismatch")
    git(ROOT,"fetch","--no-tags",bundle,refs[0].split()[1]+":refs/wsp-candidate/verified")
    check(git(ROOT,"rev-parse",q["candidate_sha"]+"^").decode().strip()==q["base_sha"],"candidate is not direct fast-forward")
    diff=git(ROOT,"diff","--name-only",q["base_sha"],q["candidate_sha"]).decode().splitlines()
    check(diff==r["changed_paths"],"candidate changed-path contract mismatch")
    check(all(p.startswith(BASE) or p.startswith("docs/assets/branding/emblem-") or p=="docs/assets/branding/contact-light-dark.png" or p in ("README.md","VERSION","hacs.json","CHANGELOG.md","release-source.json","RELEASE-NOTES.md") for p in diff),"candidate changes control files")
    check(remote("refs/heads/main")==q["base_sha"],"main changed during verification")
    git(ROOT,"push","origin",q["candidate_sha"]+":refs/heads/main")
    check(remote("refs/heads/main")==q["candidate_sha"],"main promotion not verified")
    write(out/"PROMOTION.json",{"candidate_sha":q["candidate_sha"],"base_sha":q["base_sha"],"prepare_run":q["prepare_run"],"source_sha":q["source_sha"],"version":q["version"],"premerge":r["premerge"],"independent_premerge":q.get("independent_premerge"),"premerge_policy":q.get("premerge_policy")})
    with open(os.environ["GITHUB_OUTPUT"],"a") as f: f.write("candidate_sha="+q["candidate_sha"]+"\n")
def publish(out):
    q=guard("publish");sha=q["candidate_sha"];tag="v"+q["version"]
    check(remote("refs/heads/main")==sha,"main is not approved candidate")
    run_ok(q["promotion_run"],"wsp-final-promote.yml",q["promotion_control_sha"],"ops/wsp-final-promote/v"+q["version"]+"-"+sha[:12])
    e=out/"golden";obtain(q["promotion_run"],"WSP-FINAL-golden",e)
    g=read(e/"GOLDEN.json")
    for k,v in (("sha",sha),("source_sha",q["source_sha"]),("version",q["version"]),("status","PASS")):check(g[k]==v,"golden identity "+k)
    post=read(e/"POST-TESTS.json");check(post["sha"]==sha and all(post["checks"].get(k) is True for k in ("ha_pytest","chromium","webkit")),"post-promotion gates absent")
    p=read(e/"PROMOTION.json");check(p["candidate_sha"]==sha and p["prepare_run"]==q["prepare_run"],"promotion evidence mismatch")
    a=g["golden"];att=q["independent_golden"]
    check(a["commit"]==sha and att["zip_sha256"]==a["zip_digest"]["sha256"] and att["bundle_sha256"]==a["bundle_digest"]["sha256"] and bool(att["reference"].strip()),"independent Golden Master attestation missing")
    for typ in ("zip","bundle"): match(e/a[typ],a[typ+"_digest"])
    ins=g["install"];match(e/ins["name"],{k:ins[k] for k in ("bytes","sha256")})
    pre=out/"premerge";obtain(q["prepare_run"],"WSP-FINAL-candidate-evidence",pre)
    for typ in ("zip","bundle"): match(pre/p["premerge"][typ],p["premerge"][typ+"_digest"])
    assets=[e/a["zip"],e/a["bundle"],e/ins["name"],e/"GOLDEN.json",e/"POST-TESTS.json",e/"PROMOTION.json",pre/p["premerge"]["zip"],pre/p["premerge"]["bundle"]]
    sums=out/"SHA256SUMS.txt";sums.write_text("".join(digest(x)["sha256"]+"  "+x.name+"\n" for x in assets));assets.append(sums)
    expected={x.name:digest(x)["sha256"] for x in assets};check(len(expected)==len(assets),"duplicate asset names")
    notes=out/"release-notes.md";notes.write_bytes(git(ROOT,"show",sha+":RELEASE-NOTES.md"))
    check(notes.stat().st_size>0,"release notes missing")
    existing=remote("refs/tags/"+tag);check(existing is None or existing==sha,"existing tag points elsewhere")
    frozen="refs/heads/frozen/"+tag;old=remote(frozen);check(old is None or old==sha,"frozen branch already points elsewhere")
    check(remote("refs/heads/main")==sha,"main changed before release")
    if old is None:git(ROOT,"push","origin",sha+":"+frozen)
    if existing is None:git(ROOT,"push","origin",sha+":refs/tags/"+tag)
    check(remote("refs/tags/"+tag)==sha and remote(frozen)==sha,"tag/freeze not verified")
    # Do not silently treat an API error as missing release. Query list, including drafts.
    releases=json.loads(gh("api","--paginate","--slurp","repos/"+DST+"/releases?per_page=100"))
    found=[x for page in releases for x in page if x["tag_name"]==tag]
    check(len(found)<=1,"duplicate release")
    if not found:
        gh("release","create",tag,"--repo",DST,"--verify-tag","--draft","--target",sha,"--title","Weather Station Premium "+q["version"]+" FINAL","--notes-file",notes)
        releases=json.loads(gh("api","--paginate","--slurp","repos/"+DST+"/releases?per_page=100"))
        found=[x for page in releases for x in page if x["tag_name"]==tag]
    check(len(found)==1,"release not found")
    rel=found[0];check(not rel["prerelease"] and rel["tag_name"]==tag,"release type mismatch")
    check(rel["target_commitish"]==sha,"release target mismatch")
    present={x["name"]:x for x in rel["assets"]}
    check(set(present)<=set(expected),"unexpected release assets")
    for name,item in present.items():check(item.get("digest")=="sha256:"+expected[name],"existing release asset differs "+name)
    if rel["draft"]:
        for asset in assets:
            if asset.name not in present:gh("release","upload",tag,asset,"--repo",DST)
        rel=api("releases/"+str(rel["id"]))
        check({x["name"]:x.get("digest") for x in rel["assets"]}=={k:"sha256:"+v for k,v in expected.items()},"uploaded asset hashes differ")
        check(remote("refs/heads/main")==sha and remote("refs/tags/"+tag)==sha,"ref changed before publish")
        gh("release","edit",tag,"--repo",DST,"--draft=false","--latest")
    rel=api("releases/"+str(rel["id"]))
    check(not rel["draft"] and not rel["prerelease"] and rel["tag_name"]==tag and rel["target_commitish"]==sha,"release not public")
    check({x["name"]:x.get("digest") for x in rel["assets"]}=={k:"sha256:"+v for k,v in expected.items()},"public asset hash mismatch")
    check(remote("refs/heads/main")==sha and remote("refs/tags/"+tag)==sha and remote(frozen)==sha,"final ref verification")
    write(out/"PUBLICATION.json",{"status":"PASS","sha":sha,"tag":tag,"release_id":rel["id"],"url":rel["html_url"],"assets":expected,"draft":False,"prerelease":False})
if __name__=="__main__":
    out=Path(sys.argv[2]).resolve();check(not out.is_relative_to(ROOT.resolve()),"staging outside repo");out.mkdir(parents=True,exist_ok=False)
    {"promote":promote,"publish":publish}[sys.argv[1]](out)

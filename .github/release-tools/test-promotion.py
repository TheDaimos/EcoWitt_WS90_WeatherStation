"""Fail-closed controller tests, no network/remote writes."""
import hashlib, json, os, tempfile, unittest
from pathlib import Path
from unittest.mock import patch
import promotion as p
A="a"*40; B="b"*40; C="c"*40
class Gates(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.root=Path(self.temp.name)
        self.req={"action":"promote","authorize":True,"base_sha":A,"candidate_sha":B,"source_sha":C,"version":"3.0.10","prepare_run":123}
        self.env={"GITHUB_REPOSITORY":p.DST,"GITHUB_REF":"refs/heads/ops/wsp-final-promote/v3.0.10-"+B[:12]}
        self.rel=".github/release-control/promote.json"
        self.path=self.root/self.rel
        self.path.parent.mkdir(parents=True)
        self.path.write_text(json.dumps(self.req))
    def tearDown(self): self.temp.cleanup()
    def fakegit(self,root,*args):
        if args==("rev-parse","HEAD^"):return (A+"\n").encode()
        if args==("diff","--name-only",A,"HEAD"):return (self.rel+"\n").encode()
        raise AssertionError("unexpected git call "+str(args))
    def guard(self):
        with patch.object(p,"ROOT",self.root),patch.object(p,"git",side_effect=self.fakegit),patch.dict(os.environ,self.env,clear=True):
            return p.guard("promote")
    def test_valid_guard(self): self.assertEqual(self.guard(),self.req)
    def test_reject_wrong_repository(self):
        self.env["GITHUB_REPOSITORY"]="other/repo"
        with self.assertRaises(RuntimeError): self.guard()
    def test_reject_wrong_branch(self):
        self.env["GITHUB_REF"]="refs/heads/main"
        with self.assertRaises(RuntimeError): self.guard()
    def test_reject_unapproved(self):
        self.req["authorize"]=False;self.path.write_text(json.dumps(self.req))
        with self.assertRaises(RuntimeError): self.guard()
    def test_reject_short_sha(self):
        self.req["candidate_sha"]=B[:12];self.path.write_text(json.dumps(self.req))
        with self.assertRaises(RuntimeError): self.guard()
    def test_reject_other_changes(self):
        with patch.object(p,"ROOT",self.root),patch.object(p,"git",side_effect=[(A+"\n").encode(),(self.rel+"\nREADME.md\n").encode()]),patch.dict(os.environ,self.env,clear=True):
            with self.assertRaises(RuntimeError): p.guard("promote")
    def evidence(self):
        ev=self.root/"evidence";ev.mkdir()
        def archive(kind,ref):
            a={"commit":ref}
            for typ in ("zip","bundle"):
                file=ev/(kind+"."+typ);file.write_bytes(b"fixture "+file.name.encode())
                a[typ]=file.name;a[typ+"_digest"]=p.digest(file)
            return a
        r={"mode":"prepare","license_approved":True,"release_created":False,"base_sha":A,"candidate_sha":B,"source_sha":C,"version":"3.0.10","checks":{k:True for k in ("transfer","metadata","binary_parity","archive","ha_pytest","chromium","webkit")},"premerge":archive("premerge",A),"candidate":archive("candidate",B)}
        r["checks"]["node_regressions"]=4
        self.req["independent_premerge"]={"zip_sha256":r["premerge"]["zip_digest"]["sha256"],"bundle_sha256":r["premerge"]["bundle_digest"]["sha256"],"reference":"test independent copy"}
        (ev/"REHEARSAL.json").write_text(json.dumps({"status":"PASS","candidate_sha":B,"remote_publication":False}))
        return r,ev
    def test_valid_evidence(self):
        r,ev=self.evidence();p.validate_prepare(r,self.req,ev)
    def test_reject_rehearsal_mode(self):
        r,ev=self.evidence();r["mode"]="rehearsal"
        with self.assertRaises(RuntimeError):p.validate_prepare(r,self.req,ev)
    def test_reject_missing_license(self):
        r,ev=self.evidence();r["license_approved"]=False
        with self.assertRaises(RuntimeError):p.validate_prepare(r,self.req,ev)
    def test_reject_red_gate(self):
        r,ev=self.evidence();r["checks"]["webkit"]=False
        with self.assertRaises(RuntimeError):p.validate_prepare(r,self.req,ev)
    def test_reject_corrupt_archive(self):
        r,ev=self.evidence();(ev/r["candidate"]["bundle"]).write_bytes(b"changed")
        with self.assertRaises(RuntimeError):p.validate_prepare(r,self.req,ev)
    def test_reject_unverified_backup(self):
        r,ev=self.evidence();self.req["independent_premerge"]["zip_sha256"]="wrong"
        with self.assertRaises(RuntimeError):p.validate_prepare(r,self.req,ev)
    def test_reject_mismatched_sha(self):
        r,ev=self.evidence();r["source_sha"]=A
        with self.assertRaises(RuntimeError):p.validate_prepare(r,self.req,ev)
    def test_run_reject_wrong_sha_or_conclusion(self):
        j={"head_sha":A,"head_branch":"main","path":".github/workflows/wsp-final-prepare.yml","status":"completed","conclusion":"success","head_repository":{"full_name":p.DST}}
        with patch.object(p,"api",return_value=j):
            p.run_ok(1,"wsp-final-prepare.yml",A,"main")
            with self.assertRaises(RuntimeError):p.run_ok(1,"wsp-final-prepare.yml",B,"main")
            j["conclusion"]="failure"
            with self.assertRaises(RuntimeError):p.run_ok(1,"wsp-final-prepare.yml",A,"main")
    def test_no_write_when_main_changed(self):
        with patch.object(p,"guard",return_value=self.req),patch.object(p,"remote",return_value=B),patch.object(p,"git") as g,patch.object(p,"gh") as gh:
            with self.assertRaises(RuntimeError):p.promote(self.root)
            g.assert_not_called();gh.assert_not_called()
    def test_no_write_when_tag_exists(self):
        with patch.object(p,"guard",return_value=self.req),patch.object(p,"remote",side_effect=[A,B]),patch.object(p,"git") as g,patch.object(p,"gh") as gh:
            with self.assertRaises(RuntimeError):p.promote(self.root)
            g.assert_not_called();gh.assert_not_called()
if __name__=="__main__":unittest.main(verbosity=2)

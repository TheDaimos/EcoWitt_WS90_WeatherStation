# FINAL pipeline – transfer rehearsal

This workflow is read-only. It fetches the exact public DEV commit, stages the allowlisted native integration and eight public branding files outside the checkout, verifies Git blob hashes, runtime/source parity, runtime manifest, syntax and ZIP readback. The artifact is DEV bytes, NOT a FINAL installer. It cannot publish a tag, release, or product files. Existing README/branding are preserved, and no new original artwork is imported. DRA remains exclusively in DEV.

A future FINAL promotion needs explicit operator acceptance, license and artwork rights review, independently preserved PRE-MERGE snapshot, FINAL metadata and URL conversion, full CI and HA/HACS/Hassfest/browser checks, exact-SHA post-promotion gates, a verified Golden Master and explicit release authorization. No automatic PROD installation. The current workflow has no publish implementation and only read permission. Prior GR runbook is a reference, not a workflow to copy blindly.

For a subsequent rehearsal, change only source_sha in .github/release-control/dry-run.json to a verified 40-character DEV SHA. A push triggers the read-only run. Results in Actions artifact WSP-FINAL-transfer-dry-run. No external token or manual binary upload needed.

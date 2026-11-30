# PNG report and attendance release

- Source: 1a20e15, pushed to AW-Best/basketball-empire main through Aaron's github-aaronwang2030 SSH configuration.
- Production: https://hoopire.com/
- Cloudflare version: 4a8f4f53-c3b7-4bf5-aa3f-daa35067539a; isolated source package, 7 asset blobs uploaded, 163 reused. Existing variables, Worker bindings, visitor Durable Object and stored totals retained.
- All eight changed frontend URLs match committed source. Browser confirms Arena visits displays the existing cumulative total (321 at verification).
- PNG preview verified locally at 1080×1364 with Liverpool/250 miles preserved, and Save image shows download-start feedback. Native file share/cancel/fallback covered by unit tests; no external share sent. Browser download inspection unavailable.
- 30 Odyssey tests pass. Full suite 523/524; sole failure is the previously documented unrelated basketball palm/rim check.

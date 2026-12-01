# Research Desk: Treasury and Credit Addition

**English** | [简体中文](RESEARCH_DESK_SPEC.zh-CN.md)

Approved: 2026-11-30, after the author reviewed the current-template preview. Publication is verified separately against the live site.

| ID | Requirement |
| --- | --- |
| TC-001 | Use the existing Research Desk macro note and reader at `?note=us-rates-credit-2026-11-30`; keep Chinese and English bodies aligned. Keep the new entry `checked` until the author reads and approves the exact version. The existing reviewed-only deployment filter remains in force. |
| TC-002 | Preserve observation and retrieval times, units, common-date yield comparisons, exact session offsets, source vintages and retrieval failures. Distinguish original Treasury observations from FRED/API availability. |
| TC-003 | Separate yield from coupon, curve shape from changes, and bond bull/bear labels from equity regimes. Explain opposite-direction twists, inversion uncertainty and the New York Fed 10Y−3M model distinction. |
| TC-004 | Explain HY OAS without universal safe/danger bands or causal equity forecasts. Public output links to the provider and contains no ICE numerical snapshot or historical series; private data and account material never enter the public export. |
| TC-005 | Reuse the existing styling, favicon, English-first behavior, tab-session Chinese choice and bilingual slider. Static HF subpages link explicitly to `index.html`. |
| TC-006 | Add `treasury-credit-analysis/index.html`, a generic ZIP with only the independently written SKILL.md and references, and upstream credits. Do not bundle installed upstream implementations, credentials, fetched data or private notes. |
| TC-007 | Preserve the seven existing research briefs including SNDK, the Equity Research integration and both existing skill pages. Update site working sources, publish manifest, reviewed-source documents and public export together; do not modify PCR or its running Space. |
| TC-008 | Check bilingual text, calculations, reader links, mobile layout, ZIP members/checksum and the public file list. Root publication uses the existing Research Desk HF static Space and selected GitHub source only after approval. A source commit is not live-deployment proof. |

## Source and publication mapping

Local working source: `site/`, `publish.json`, `reports/reviewed/`. Public GitHub source: `hf_space/` on `Rexmiao/research-desk`, main. Hosted static Space: `Rexymiao/levyquant-research-desk`, https://research.levyquant.ai/. Use the current project README and review checklist for the release steps.

The personal homepage News entry is only a short link to the research note. Do not move the research body into the personal homepage or create a duplicate site. New skill source data access is conditional on the user's configuration; the static page does not execute a model or fetch live market data.

## TC-009 — Approved current template

Use the approved template at GitHub `287366dec138d120408952ce7f22cf2ada0f7116`: a two-column hero with one skills card, one Skills navigation link, four content-statistic tiles, and the four-step explanation at the bottom. Add the new skill within that structure; do not restore old banners or skill-count tiles. The author approved the article and skill for publication on 2026-11-30. Build the reviewed-only export and keep the working sources, public export and paired documentation synchronized.

## TC-010 — Stock Playbook Chinese display name

Display stock-playbook as 股票十因子 in Chinese on the homepage and skill page. Preserve the technical identifier, download package and the actual ten analysis modules; this is a display-name correction.

## AC-001 — Approved AI credit methods note

Publish only the author-approved bilingual bodies for `ai-credit-risk-method-2026-11-30` and the eight matching PNG assets. Preserve their reviewed hashes. Report CDS, later CDS, official rates, model scenarios and observed credit losses retain their distinct dates and definitions. Missing sector bad-debt evidence is not zero. News below the five-source standard stays explicitly attributed and labeled.

## AC-002 — Images, mathematics and source safety

Extend the existing escaped-Markdown reader to accept only local `assets/research/...png` image paths and `$$` display blocks. Self-host and lazily load the pinned MathJax 3.2.0 SVG runtime with its Apache-2.0 licence; do not add a remote script or private fetch bootstrap. Keep HTML escaping, numbered citation targets and race-safe language switching. Align all four images with the prose, and allow mobile tables/formulas to scroll within their own containers.

## AC-003 — Publication and preservation

The user approved this version for Research Desk publication on November 30, 2026. Keep the eight prior reviewed notes and three skills intact, preserve local unapproved manifest entries, and export only reviewed notes. Synchronize the selected working-source, public-export, GitHub and HF differences; verify exact deployed bodies, images, formulas, citations, mobile layout and both language switches. The original corrected PDF, raw rate responses and audit package remain private. X requires a separate complete Chinese text/image/link preview and new explicit sending approval; do not send as part of website deployment.


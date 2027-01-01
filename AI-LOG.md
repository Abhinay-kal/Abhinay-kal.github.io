## 2027-01-01 23:17 | Claude Code | Correct the assistant's job and degree facts
- Changed: worker/src/prompt.js
- Why: the live assistant called him an intern and guessed at things not in its facts
- Verify: prompt loads in Node and the worker packages in a dry run; live answers to be checked after deploy
- Undo: revert the pull request and deploy the worker again
- Risks/unknown: model answers can still vary
- Git: branch bugfix/assistant-facts, pull request to main

## 2027-01-01 23:06 | Claude Code | Remove links to repos that are now private
- Changed: index.html ("More code" links, shorter contact section), worker/src/prompt.js (facts list)
- Why: Electra-Core and the archiver are private, so their links returned 404
- Verify: every GitHub link on the page returns 200; page checked in a browser; prompt.js loads in Node
- Undo: revert the pull request
- Risks/unknown: the chat worker needs its own deploy before the prompt change is live
- Git: branch bugfix/remove-private-repo-links, pull request to main

## 2027-01-01 22:32 | Antigravity | Audit live site and add missing SEO tags on feature/api-first-redesign
- Changed: index.html, ide.html, AI-LOG.md
- Why: Live site had P0/P1 bugs already fixed locally; added canonical URL to ide.html and Twitter tags to index.html
- Verify: Live browser audit of abhinay-kal.github.io (0 console errors, 0 failed reqs); diff checked on index.html and ide.html
- Undo: git revert HEAD~1..HEAD (on feature/api-first-redesign)
- Risks/unknown: 242 vs 244 Api-everything count left unchanged across index.html / worker/src/prompt.js / resume PDF
- Git: branch feature/api-first-redesign (push with --allow-public after user approval)

## 2027-01-01 22:28 | Claude Code | Update the employer name on the public resume
- Changed: Abhinay_Kalkhanday_Resume.pdf
- Why: Name the employer as InMatrix Digital (Matrix Education), matching the current resume
- Verify: Text compared with the live PDF, only the employer line differs; still 1 page; run
- Undo: git revert this commit
- Risks/unknown: Site text still says Matrix Education; this log may conflict with feature/api-first-redesign (keep both entries)
- Git: branch bugfix/resume-employer-name, pull request open

## 2026-12-25 12:38 | Claude Code | Redesign the home page around a real API request
- Changed: index.html, assets/home.css, assets/home.js, assets/api/recorded-responses.json, social-card.html/.png, share.jpg, DESIGN.md
- Why: Lead with Api-everything, cut repeated numbers and weak claims, make the page light and easy to read
- Verify: Chrome at 7 widths (320 to 1440), tabs, arrow keys, phone menu, live chat, links, page weight 136 KB; all run
- Undo: git revert the redesign commits on this branch (main is untouched)
- Risks/unknown: Not tested in Safari, Firefox or on a real phone; resume PDF and chat facts still say 244 APIs
- Git: branch feature/api-first-redesign, local only

## 2026-12-20 11:49 | Antigravity | Refresh social-card.html, social-card.png, and share.jpg for Telemetry Monograph
- Changed: social-card.html, social-card.png, share.jpg
- Why: Align LinkedIn/X Open Graph preview image (1200x630) with light #F6F8FA + #0284C7 + #0B111A Telemetry Monograph design
- Verify: Headless Chrome screenshot -> sips JPEG (110 KB each); visually inspected share.jpg (crisp typography, bars, contrast, zero clipping)
- Undo: git checkout -- social-card.html social-card.png share.jpg
- Risks/unknown: LinkedIn/X cache old OG images until re-scraped via Post Inspector / Card Validator after merge
- Git: branch feature/tasteskill-redesign (uncommitted local edits; waiting for user approval)

## 2026-12-20 10:57 | Antigravity | Add Matrix waterfall toggle and live Recruiter AI Q&A drawer
- Changed: index.html
- Why: Surface two repo assets directly on the main page (Before/After 4.0s→0.3s waterfall and Cloudflare Worker AI assistant)
- Verify: Browser audit on 1440x900 & 375x812 (0 console errors, 0 failed local assets, 0 overflow, waterfall toggle + drawer open/close PASS); fixed minor mobile .hero-hint overlap (not re-screenshotted)
- Undo: git checkout -- index.html
- Risks/unknown: Live Worker CORS only allows https://abhinay-kal.github.io & http://localhost:8000 (live chat not exercised from 127.0.0.1:8792)
- Git: branch feature/tasteskill-redesign (uncommitted local edits; waiting for user approval)

## 2026-12-19 23:08 | Antigravity | Implement Telemetry Monograph (Direction A) via /webdesign
- Changed: DESIGN.md, index.html
- Why: Replace Noa-style bust/serif/kit chrome with cohesive Plus Jakarta Sans + IBM Plex Sans/Mono, 66k-dot 3D Latency Terrain mesh, and #0B111A telemetry panels
- Verify: Browser visual audit at 1440x900 & 375x812 (HTTP 200, 0 console errors, 0 horizontal overflow, Fix bug tab PASS; window.__HERO_DOTS.count & full load event unverified due to sandbox limits)
- Undo: git checkout -- index.html && rm DESIGN.md
- Risks/unknown: Minor faint terrain ridge behind right-side tagline on desktop; local changes not yet committed/pushed
- Git: branch feature/tasteskill-redesign (uncommitted local edits; waiting for user approval)

## 2026-12-18 01:30 | Antigravity | Compact #faq into 2x2 strip and add #contact multi-CTA row (Beat 5)
- Changed: index.html
- Why: Shrink #faq from 100vh to auto-height 2x2 strip and surface Copy email, Open résumé, GitHub, and LinkedIn in #contact
- Verify: copy-lint (0 FAIL, 669 words); Chrome verify_beat5.mjs (faqHeight=576, faqCols=2, 1440/375/320 0 overflow, 0 errors)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; real browser click/copy untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-18 01:18 | Antigravity | Fold #stack into compact Stack & Tooling ribbon inside #experience (#E2EAF2)
- Changed: index.html
- Why: Replace standalone 100vh #stack section with a horizontal Stack & Tooling ribbon (id=stack) inside #experience on #E2EAF2
- Verify: copy-lint (0 FAIL, 653 words); Chrome verify_beat4.mjs (ribbonChips=6, expBg=#E2EAF2, 1440/375/320 0 overflow, 0 errors)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; real mobile/Safari scroll untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-18 01:12 | Antigravity | Deduplicate #overview and #systems into 3 distinct Beat 3 acts
- Changed: index.html
- Why: Eliminate repetitive project cards so Matrix/Content Ops (#systems), Api-everything (#api-everything bg-band), and Judicial Delay (#pipeline) each own one visual act
- Verify: copy-lint (0 FAIL); Chrome verify_beat3.mjs (0 dead #overview links, 2 #systems cards, #EBF0F5 #api-everything, 4-tab switch OK, 1440/375/320 0 overflow)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; real browser scroll/tabs untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-18 00:55 | Antigravity | Move #proof right under #hero as #0F172A dark telemetry band (Beat 2)
- Changed: index.html
- Why: Break uniform light-page pacing with a Light Hero -> #0F172A Proof -> Light Deep Dives contrast cut
- Verify: copy-lint (0 FAIL); Chrome verify_beat2.mjs (nextAfterHero=proof, #0F172A/#EDF2F7/#38BDF8, 1440/375/320 0 overflow, 0 errors)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; real mobile/Safari scroll untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-18 00:15 | Antigravity | Replace botanical bust with leafless engineer hero-bust.glb
- Changed: assets/hero-bust.glb, index.html, share.jpg
- Why: Remove Noa Ellsworth leaf/bun silhouette from Beat 1 and scope 66k dots + glint strictly to engineer bust + visor
- Verify: copy-lint (0 FAIL); Chrome verify_bust.mjs (66,000 dots, phase ready, 1440/375/320 0 overflow, 0 errors)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Procedural engineer bust GLB; real GPU/Safari untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 23:36 | Antigravity | Fix 4 ui-ux-pro-max audit findings (focus offset, reduced-motion, touch targets, SVG aria-hidden)
- Changed: index.html
- Why: Address WCAG 2.2 scroll-padding-top, reactive prefers-reduced-motion, 44px mobile touch targets, contrast, and SVG aria-hidden
- Verify: copy-lint (0 FAIL); Chrome verify_audit_fixes.mjs (72px scrollPaddingTop, 0 unlabeled SVGs, 44px quick links, 0 errors)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; real iOS/Android tap feel untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:25 | Antigravity | Link #systems card headings and #overview repositories
- Changed: index.html
- Why: Make #systems cards clickable to Matrix, Api-everything, and Judicial Delay repos without breaking role=img
- Verify: copy-lint (0 FAIL, 0 WARN)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Link-only update; browser click-through not re-run
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:23 | Antigravity | Add SQLite FSM lease-recovery trade-off to Content Ops card
- Changed: index.html
- Why: Explain how expiring SQLite FSM leases recover crashed Playwright workers without Redis/RabbitMQ
- Verify: copy-lint (0 FAIL, 0 WARN)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Copy-only change; browser render not re-run
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:21 | Antigravity | Highlight GCRA burst pacing and DNS-rebinding SSRF guard in #api-everything
- Changed: index.html
- Why: Call out why GCRA beats fixed-window counters under bursts and name SSRF protection explicitly
- Verify: copy-lint (0 FAIL, 0 WARN)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Copy-only change; browser render not re-run
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:19 | Antigravity | Add root cause and 3-tier invalidation boundary to Matrix card
- Changed: index.html
- Why: Explain 4.0s TTFB root cause (origin queries + 1 req/s leak) and why 3-tier invalidation prevents stale reads
- Verify: copy-lint (0 FAIL, 0 WARN)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Copy-only change; browser render not re-run
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:18 | Antigravity | Link PyPI (v0.8.0) and Official MCP Registry in #api-everything
- Changed: index.html
- Why: Surface verified package distribution proof (PyPI + io.github.Abhinay-kal/api-everything) for recruiters
- Verify: copy-lint (0 FAIL, 0 WARN); URLs verified against Api-everything/README.md and server.json
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Live external link clicks untested interactively in browser
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:16 | Antigravity | Add Copy email and Résumé buttons to sticky header.nav
- Changed: index.html
- Why: Let recruiters copy email or open PDF résumé from sticky nav without launching mailto:
- Verify: copy-lint (0 FAIL); Chrome verify_nav.mjs at 1440x900 and 375x667 (0 overflow, 0 errors)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified (clipboard fallback verified); real browser clipboard prompt untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:14 | Antigravity | Add core stack and 2026 availability to #hero tagline
- Changed: index.html
- Why: Let recruiters qualify Python, TypeScript, Redis, and Immediate '26 status in 3s on screen 1
- Verify: copy-lint (0 FAIL, 0 WARN); Chrome layout/overflow check pending commit
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local copy-lint verified; live deploy pending push/merge
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-17 00:10 | Antigravity | Surface Open résumé, GitHub, and LinkedIn on mobile hero (<= 700px)
- Changed: index.html
- Why: Keep .hero-quick visible on mobile and add bottom-left Open résumé pill beside Explore systems
- Verify: copy-lint (0 FAIL); Chrome verify_mobile.mjs at 375x667, 320x640, and 1440x900 (0 overflow, 0 errors)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; real iOS/Android Safari untested
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-16 22:45 | Antigravity | Shift portfolio and 66k-dot WebGL hero to Mineral Paper light theme
- Changed: index.html, favicon.svg, share.jpg
- Why: Shift full site to Mineral Paper & Telemetry Blue (#F5F7FA/#FFFFFF/#0F172A/#0369A1/#0EA5E9) with NormalBlending ink-stipple hero
- Verify: copy-lint (0 FAIL); headless Chrome verify_66k.mjs (66,000 dots, 0 console/network errors, 7 viewports OK); perf (CLS 0.000, WebGL peak 1)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; Safari/Firefox & live Pages deploy pending push/merge
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-16 21:20 | Antigravity | Re-theme portfolio and 66k-dot WebGL hero to Obsidian Telemetry palette
- Changed: index.html, favicon.svg, share.jpg
- Why: Replace botanical moss/cream palette with systems/telemetry Obsidian (#0B0E14/#121722/#EDF2F7/#CBD5E1/#38BDF8)
- Verify: copy-lint (0 FAIL); headless Chrome verify_66k.mjs (66,000 dots, 0 console/network errors, 7 viewports OK); perf (CLS 0.000, WebGL peak 1)
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; PR #5 + this commit await merge to main for live Pages deploy
- Git: branch feature/tasteskill-redesign (local only; awaiting push/merge)

## 2026-12-16 19:08 | Antigravity | Commit missing assets/ runtime, UI, icons, diagrams, and responsive webp
- Changed: assets/system.css, assets/system.js, assets/ui/, assets/motion/, assets/layout/, assets/icons/, assets/diagrams/, assets/moments/, assets/api-everything-playground-480.webp, assets/api-everything-playground-760.webp
- Why: Fix 33 HTTP 404 asset requests on live GitHub Pages deployment (assets were untracked locally)
- Verify: find ... -flags +dataless returned 0 dataless files; live verification pending PR merge
- Undo: git revert HEAD (feature/tasteskill-redesign)
- Risks/unknown: Unused kit subdirs (backgrounds/, components/, effects/) intentionally omitted
- Git: branch feature/tasteskill-redesign (PR #4, --allow-public approved)

## 2026-12-16 18:45 | Antigravity | Rebuild portfolio with 66,000-dot WebGL hero and #0f110d dark moss system
- Changed: index.html, assets/hero-bust.glb (new placeholder GLB), share.jpg
- Why: Adopt Noa-inspired 66,000-dot Three.js WebGL hero & #0f110d/#f0e5c8/#7fa8a3 dark moss tokens across all sections
- Verify: copy-lint (0 FAIL, 0 WARN); headless Chrome verify_66k.mjs (66,000 dots, 0 console/network errors, 7 viewports OK); perf (CLS 0.000, WebGL peak 1; JS parsed FAIL expected due to Three.js)
- Undo: git revert HEAD~2..HEAD (feature/tasteskill-redesign)
- Risks/unknown: assets/hero-bust.glb is a procedural placeholder bust until custom GLB swap; Safari/Firefox & real GPU untested
- Git: branch feature/tasteskill-redesign (local only; public remote push awaiting user OK)

## 2026-12-15 00:45 | Antigravity | Rebuild portfolio with design-taste-frontend, visuals, and recruiter optimizations
- Changed: index.html, assets/ (runtime, icons, responsive webp), favicon.svg, share.jpg; removed home.css, home.js
- Why: Align visual system to cool-grey-cobalt devtool, add latency bars + Matrix cache diagram, optimize for SDE-1 recruiters
- Verify: copy-lint (0 FAIL), moments, 5-size layout/check (no findings), perf (0 FAIL), and gate.mjs (GATE: PASS)
- Undo: git revert HEAD~1..HEAD (feature/tasteskill-redesign)
- Risks/unknown: Local headless Chromium verified; Safari/Firefox, real device, and live GitHub Pages deployment untested
- Git: branch feature/tasteskill-redesign (local only; public remote push awaiting user OK)

## 2026-12-03 15:09 | Antigravity | Sync full-page Backend_Developer_v2.pdf into Portfolio
- Changed: Abhinay_Kalkhanday_Resume.pdf
- Why: Keep hosted portfolio PDF synced with Round 3 full-page typography rebalance of Backend_Developer_v2.pdf
- Verify: cmp -s byte-for-byte match against Backend_Developer_v2.pdf; not pushed or tested interactively in browser
- Undo: git revert c5fd5e0
- Risks/unknown: Branch is feature/visuals-light-default (open PR to main); push pending user approval (--allow-public)
- Git: branch feature/visuals-light-default (commit c5fd5e0 + AI-LOG commit; local only)

## 2026-12-01 22:45 | Claude Code | Part 1 of visuals: light by default, diagrams, one screenshot
- Changed: home.css, home.js (light default), index.html (2 architecture diagrams, 6 card flows, screenshot), new assets/api-everything-playground.webp (86 KB)
- Why: user asked for light default and more visuals; approved Part 1
- Verify: ran 375/620/768/801/1280/1440px (no sideways scroll), dark mode looked at, theme button both ways with dark device, console clean, editor view loads. Not run: Safari/Firefox, real phone, screen reader
- Undo: git revert the "light by default, add architecture diagrams" commit
- Risks/unknown: public judiciary repo's compose has 7 services, diagram shows the local 9; Api-everything demo.gif left out (it shows 174 recipes, the page says 244); card flows for private/Matrix work come from the page's own text
- Git: branch feature/visuals-light-default (also carries bugfix/live-test-fixes); pushed and PR to main opened with the user's OK (public repo)

## 2026-12-01 21:44 | Claude Code | Fix three problems found by testing the live site
- Changed: worker/src/prompt.js (page load 5.6s), style.css (terminal input min-width), home.js (no chart animation without layout)
- Why: chat said 5-6s vs 5.6s on the site; sideways scrollbar on phones; scaleX(NaN) warnings in the editor view
- Verify: ran local 375px and 1440px: terminal overflow 0, no console messages, home chart still animates to final bars; node --check. Not run: chat reply after redeploy, real phone, Safari/Firefox
- Undo: git revert 3687e7e c03796f b121546 (then redeploy the worker)
- Risks/unknown: chat keeps saying 5-6s until `cd worker && npx wrangler deploy` is run; résumé PDF still says 5–6s
- Git: branch bugfix/live-test-fixes, commits b121546, c03796f, 3687e7e; pushed in the same PR as the visuals branch with the user's OK (public repo)

## 2026-12-01 18:18 | Claude Code | Add a social preview image for shared links
- Changed: new social-card.html (design source) and social-card.png (1200x630, light colours); share tags in index.html
- Why: shared links showed no image; user approved the plan and chose a light palette
- Verify: ran PNG size 1200x630, looked at it full size and at 400px wide, share tags parsed, local server returns the image, no console errors. Not run: LinkedIn/WhatsApp/X previews (needs the live site)
- Undo: git revert the "fix the card regenerate command" commit, then git revert 9c15410
- Risks/unknown: numbers in the image are fixed, so re-render if they change (command is in social-card.html); social apps may cache the old preview
- Git: branch feature/social-preview, commit 9c15410 plus the regenerate command fix (command run as written, image unchanged); pushed and PR to main opened with the user's OK (public repo)

## 2026-12-01 15:31 | Claude Code | Fix the failed SonarCloud quality gate on PR #1
- Changed: ide.html (real buttons, input labels, CDN integrity hashes), style.css, script.js (startup tab, file text as blocks)
- Why: gate failed on reliability (44 bugs), security (4 CDN files) and duplication (file text rows)
- Verify: ran control positions/colours before vs after, Enter/Space on 8 controls, 375px, 213 editor lines identical, node --check. Sonar itself runs only after push
- Undo: git revert dbeece9, 9c5a530 and the "store each editor file" commit
- Risks/unknown: jsDelivr files now unminified (confetti ~25 KB); experience.ts numbering no longer skips 20; Safari/Firefox not run
- Git: branch refactor/redesign-home, PR #1 (Auto-fix)

## 2026-12-01 12:50 | Claude Code | Rebuild home page in direction A (Trace); move editor view to ide.html
- Changed: index.html, home.css, home.js (new home), ide.html (was index.html), preview.html (redirect), style.css, script.js
- Why: user picked simple page as home, new "Trace" design, plain HTML/CSS/JS
- Verify: ran 375/768/1440px, light+dark (not every combination), keyboard, no-JS, redirect keeps #hash, 203-string content check. Not run: real devices, Safari/Firefox, screen reader, reduced motion, mail draft
- Undo: git revert --no-commit dee3478^..HEAD && git commit (while this redesign is the newest work on the branch)
- Risks/unknown: stage auto-play removed; fonts still from Google Fonts; claims not on résumé (LCP, 4 sources, <200ms, Next.js, scikit-learn) unconfirmed; no social preview image
- Git: branch refactor/redesign-home (includes the two feature/portfolio-2026-sync commits); pushed and PR to main opened with the user's OK (public repo)

## 2026-12-01 12:30 | Claude Code | Mock up three directions for the home page redesign
- Changed: new mockups/ (index, a-trace, b-report, c-line, theme.js; untracked), AI-LOG.md
- Why: user chose simple page as home, a new visual direction (mockups first), plain HTML/CSS/JS
- Verify: browser check at 1440 and 375px, light and dark (not every combination); no sideways scroll at 375px. Real site files untouched
- Undo: delete mockups/; git revert the docs(log) commit
- Risks/unknown: non-résumé claims carried from the current site (LCP, 4 sources, <200ms, Next.js, scikit-learn) need confirming; mockups load Google Fonts
- Git: branch refactor/redesign-home (from feature/portfolio-2026-sync); local only

## 2026-12-01 01:02 | Antigravity | Sync Portfolio copy, preview, Copilot prompt, and hosted resume PDF
- Changed: Abhinay_Kalkhanday_Resume.pdf, script.js, preview.html, worker/src/prompt.js
- Why: Align live portfolio, AI Copilot facts, and hosted PDF with updated 2026 Backend Developer resumes and fix broken GitHub/Render links
- Verify: node --check (script.js, prompt.js), preview JSON template roundtrip, cmp -s PDF match; live browser render & wrangler deploy not run
- Undo: git revert ece9618 (or reset main before branch feature/portfolio-2026-sync)
- Risks/unknown: Interactive browser test & Cloudflare Worker deploy pending; remote is public (waiting user approval to push)
- Git: branch feature/portfolio-2026-sync (commit ece9618, plus AI-LOG commit; local only, awaiting --allow-public approval)

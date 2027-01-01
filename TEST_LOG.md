# TEST_LOG — LAB 84

Date: 2027-01-01 · Builder self-test only (not published by builder; no iPhone verification claimed).

## Results

| Check | Result |
|---|---|
| JS syntax (`node --check` on all 3 extracted script blocks) | ✅ pass |
| Logic tests `node tests/test_lab84.js` (hand-computed expected values, all 10 modules + edge cases) | ✅ **120 passed, 0 failed** |
| DOM tests `tests/dom_test.js` (jsdom, canvas stubbed) | ✅ **22 passed, 0 failed** |
| Grep: API-key field | ✅ none (0 matches) |
| Grep: contact @hd34 / +17633422732 / +447576061496 / instagram.com/hd34 | ✅ present in index.html + README |
| Grep: credit «المطور مرتضى / Developer Mortada» | ✅ present |
| Grep: leftover LAB 83 / statistics text | ✅ 0 matches |
| Grep: Sabouna endpoint `…/api/assistant/chat` | ✅ present, no provider name anywhere |
| Grep: external libraries (`<script src`, stylesheet links) | ✅ none — single file |

## Logic test coverage (120 checks)

- **SLO**: allowed downtime 43.2 min @99.9%/30d, consumed 150%, remaining −50%, burn 1.5×/14.4×/6×, page alert; guards target=100, good>total, total=0.
- **DORA**: High/Elite/Low classifications; CFR>100 rejected.
- **Pipeline/M/M/1**: bottleneck security-scan, throughput 240/day, utilization 50%, Little WIP; ρ=0.8 → L=4, W=0.5h; ρ≥1 rejected; malformed stage lines rejected.
- **Reliability**: 720/722 availability, downtime/year, series 0.997502, parallel 0.9999, k-of-n 2-of-3 @0.99 = 0.999702; k>n and pct>100 rejected.
- **Estimation**: COCOMO organic 32 KLOC → 91.33 PM / 13.90 months; embedded; UFP=166, VAF, AFP; KLOC=0 and GSC=71 rejected.
- **Quality**: CC 15 (decisions) / 6 (graph), Halstead V=2103.0, difficulty 78.75, defect density 3.25/KLOC, MI≈57.1; invalid graph rejected.
- **Testing/canary**: coverage 84%/77.5%, mutation 78%, DRE 90%; canary z≈−1.714, p≈0.087 (not significant), significant case; sample size 13,540/group; pooled-0 and power=70 rejected.
- **Capacity**: concurrency 102, 7 replicas, headroom 15.3%, cost $315, Erlang-C Pw≈0.173, wait≈0.31 ms; Erlang-C c=1 ⇒ ρ, c=2,a=1 ⇒ 1/3; unstable and util=0 rejected; zero traffic handled.
- **Incident CSV strict**: sample (synthetic, labelled) count 8, MTTR mean 44, median 33.5, p95 125, availability 99.185%; bad header, header-with-space (no silent normalization), SEV9, lowercase sev, `resolved=yes`, negative duration, extra column, blank inner line, no rows — all rejected; error carries line number; downtime>window rejected.
- **Release risk (lab-defined)**: components 9/5.4/9.6/6 → score 30 (moderate); freeze and low bands; coverage>100 rejected.
- Helpers: normCdf(0)=0.5, normCdf(1.96)≈0.975, binom(10,3)=120.

## DOM test coverage (22 checks, jsdom)

10 module sections render; 8 dashboard KPIs; no visible NaN/Infinity; default SLO page-alert, DORA High, bottleneck shown; event log records actions; editing an input updates dashboard; invalid input shows bilingual error and clears stale output; language toggle switches RTL↔LTR, shows English UI, preserves user inputs; Sabouna panel opens and local answer returns the live budget number (−50%); strict CSV row error shows line 2; synthetic sample button restores stats (mean 44); CSV/JSON export clicks do not throw.

## Bugs found & fixed during self-test

1. Missing closing brace on module 10 object in the MODULES array (syntax error) — fixed; all 3 scripts pass `node --check`.
2. Test expectation error (not code): UFP hand-sum corrected 158 → 166 (EQ 6×4=24). Code was right.
3. Maintainability-index default inputs produced an unrealistic negative index; defaults adjusted (LOC 500, comments 20%) → MI≈57.1.
4. Language toggle initially reset user inputs; inputs now preserved across toggle (DOM-verified).
5. DOM "NaN displayed" check initially matched the literal `NaN` guard inside script text; check corrected to visible text only — no NaN is rendered.

## Known limits

- Simplified/educational models labelled in-lab: DORA thresholds, basic COCOMO, FP average weights, MI formula, Halstead time/bugs, normal-approximation canary/sample-size, M/M/1 & Erlang-C assumptions, lab-defined release-risk score.
- Sabouna general questions need network access to the live endpoint; local lab answers work offline. Endpoint not exercised in this self-test (no network call made).
- Canvas rendering stubbed in jsdom; visual/animation behaviour and iPhone rendering not verified here.

## 20-agent test round (2027-01-01, coordinator-verified)

20 real test subagents, each scanning all 10 modules + dashboard + Sabouna, angles:
1 SLO math · 2 DORA thresholds · 3 pipeline/Little/M/M/1 · 4 reliability k-of-n ·
5 COCOMO/FP · 6 Halstead/CC/MI · 7 canary stats/sample size · 8 capacity/Erlang-C ·
9 incident CSV strictness · 10 release-risk · 11 bilingual RTL/LTR · 12 Sabouna
local answers/eyes/endpoint/no-API-key · 13 dashboard KPIs/event log ·
14 export CSV/JSON · 15 input validation/edge/overflow/NaN · 16 mobile/responsive/
touch/animation/reduced-motion · 17 accessibility · 18 README/docs vs code ·
19 formulas/references/model-limit honesty · 20 security/XSS/dead buttons/footer.

Findings: ~77 claims reported across the 20 agents (incl. duplicates across angles,
e.g. CSV formula injection ×3, capacity freeze ×3, availability overflow ×2).
Coordinator independently reproduced the claimed bugs in Node/headless Chromium
before fixing; duplicates merged. Distinct real bugs fixed (grouped):

1. SLO alert thresholds missed exact boundaries (float) — epsilon compare; fractional
   event counts and unbounded window rejected.
2. Availability overflowed to 0% for huge MTBF/MTTR — overflow-safe form (now 50%).
3. k-of-n could return probability >1 — clamped to [0,1]; series/parallel validate
   entries; percent lists reject hex/empty entries (strict decimal).
4. COCOMO prototype keys (`constructor`…) bypassed mode check → NaN; returned
   `params` aliased the global table (mutation corrupted later estimates); FP GSC
   sum must be integer.
5. MI comment term fed raw percent into `sin()` → wild oscillation (10% comments
   scored below 0%). Now comment % converted to radians (radon/SEI variant) and the
   full formula is displayed. **Default MI changed 57.148 → 66.725** (band
   low → moderate); this is the only default value changed — all dashboard KPI
   defaults verified unchanged.
6. Cyclomatic graph accepted impossible graphs (0 nodes, components > nodes);
   Halstead accepted totals below distinct counts; fractional LOC/defects rejected;
   Halstead delivered-bugs + length rows now displayed (labelled).
7. Canary/sample-size overflow produced NaN/Infinity (misleading "No"/JSON null) —
   count caps + finiteness checks. Testing counts must be integers.
8. Capacity froze the tab for huge replica counts (unbounded Erlang-C loop) — lab
   cap 1,000,000 replicas/servers with a clear error; epsilon-tolerant ceil and
   ρ≈1 instability (exact-decimal boundaries no longer add a replica or emit a
   1.8e19 ms wait); `erlangC` validates inputs; headroom basis labelled
   (vs target-utilization ceiling); latency/service-time consistency caveat added.
9. Pipeline: M/M/1 instability no longer wipes the whole module/dashboard/Sabouna
   answer (pipeline rows stay, M/M/1 shows unstable); demand ≥ capacity now flagged
   unstable with lead time labelled processing-only; stage numbers strict decimal;
   ρ/utilization display precision raised at the stability boundary.
10. Incident CSV: 256KB input guard before parse + file-size guard; `incidentStats`
    validates rows; failed import no longer logged as success; read error keeps
    previous valid results.
11. Release risk: budget below −1000% (legitimate from Module 1) no longer throws
    (component saturates); freeze action no longer blames budget alone; budget
    penalty formula disclosed in UI/README/REFERENCES.
12. Export: CSV now has UTF-8 BOM (Arabic in Excel), spreadsheet formula injection
    via stage names neutralized (`= + - @` prefixed), `null`/non-finite export as
    empty cells, errored modules marked as errors instead of silently omitted
    (CSV row + JSON `errors`), partial export logged as partial.
13. Sabouna: substring regexes misrouted questions (`hi` in "this", `slo` in
    "slow", خط in خطأ/خطوات) — word-boundary/Arabic-phrase fixes; local identity +
    maker answers added (Sabouna AI / المطور مرتضى); lab questions with invalid
    module inputs now answer "fix module N first" instead of sending number-less
    questions to the endpoint; 20s fetch timeout; Arabic alert/band names.
14. Bilingual: DORA/risk/MI class names localized in Arabic UI; COCOMO select
    options localized; error messages bilingual explanations (code kept in
    parentheses); nav titles no longer truncated mid-word; units localized
    (دقيقة/شخص-شهر); event-log entries re-render in the new language; document
    title + aria-labels switch with language; dead i18n keys removed; log time
    uses Latin digits consistent with KPI formatting.
15. Dashboard/event log: KPIs added for m4 availability, m6 MI, m8 replicas
    (11 KPIs; copy corrected); event log writes on `change`, not per keystroke
    (no history eviction / screen-reader flood); chat history/log capped;
    availability KPI precision 4dp, `-0%` normalized, budget chart bar labelled
    clamped 0–100.
16. Mobile/animation: Sabouna panel input row no longer clipped on short/landscape
    viewports (`min-height:0`, scrollable suggestions); reduced-motion keeps the
    heartbeat visible and stops pupil tracking; m9 file-import label wraps
    full-width at 360px; long unbroken strings wrap (`overflow-wrap:anywhere`);
    chart labels fit/skip by bar step; resize debounced.
17. Accessibility: chat input labelled; Sabouna toggle `aria-expanded/controls`,
    focus moves into panel, Esc closes and focus returns; canvases `role=img`
    with per-module localized labels; scrollable formula/log/chat regions
    keyboard-focusable; stronger control borders (non-text contrast); table
    header semantics (`scope`, Value column); `aria-invalid/describedby` on
    errored fields; `<main>` landmark + named sections.
18. Docs honesty: pooled z-test no longer mislabelled "Wald" (UI + REFERENCES);
    DORA note lists all Elite/High/Medium thresholds; README/REFERENCES updated
    for MI variant, budget penalty, input caps, partial-export marking.

False positives / observations rejected (with reason):
- Existing chat history not translated on language switch: user/remote messages
  are a conversation record; log entries, suggestions, title and aria-labels do
  switch. Not a defect.
- Formula boxes in English notation (`dir=ltr` math): notation, not prose; the
  two genuinely incomplete formulas (MI, budget penalty) were completed.
- Hero "Developer: MURTAZA" identity line: proper-name credit, bilingual context.
- No hard error-budget gate in Module 10: weighted-sum design, lab-defined and
  labelled; freeze wording fixed instead.
- README preview URL vs "not published by builder": publishing is the parent
  step under that slug, not a code defect.
- Builder DOM-test claims in the section above overstated two assertions
  ("bilingual error", "event log records actions") and jsdom is not declared in
  the repo, so `tests/dom_test.js` skips here — corrected by this note; DOM
  behaviour re-verified with headless Chromium (below) instead.

Retest after fixes:
- `node tests/test_lab84.js` → **120 passed, 0 failed** (MI expectation updated
  57.148 → 66.725 for the corrected formula; `tests/dom_test.js` KPI count
  updated 8 → 11).
- Coordinator regression script (31 checks covering every fixed pure-function
  bug + default KPI values) → **31 passed, 0 failed**.
- `node --check` on all 3 extracted script blocks → pass.
- Headless Chromium render (390×844 + DOM dump): 10 modules, 11 dashboard KPIs,
  bottleneck `security-scan`, MI 66.7 (متوسطة/moderate), DORA عالٍ (High),
  no visible NaN/Infinity.
- `node tests/dom_test.js` → skipped (jsdom not installed in this environment).

# References & model limits / المراجع وحدود النماذج

LAB 84 — Software Engineering, DevOps & Site Reliability Engineering Lab
المطور مرتضى / Developer Mortada

## SRE, SLOs, error budgets, burn rate
- Beyer, Jones, Petoff & Murphy (eds.), *Site Reliability Engineering*, Google / O'Reilly, 2016.
- Beyer et al., *The Site Reliability Workbook*, O'Reilly, 2018 — multi-window, multi-burn-rate alerts (14.4× over 1h, 6× over 6h reference thresholds used in Module 1).

## DORA metrics
- Forsgren, Humble & Kim, *Accelerate*, IT Revolution, 2018.
- DORA, *State of DevOps* reports. **Limit:** thresholds in Module 2 are educational approximations, not an official current DORA classification.

## Queueing theory
- Little, J. D. C., "A Proof for the Queuing Formula L = λW", *Operations Research*, 1961.
- Erlang, A. K. — Erlang-B/C formulas for M/M/c. **Limit:** M/M/1 and Erlang-C assume Poisson arrivals and exponential service times; real CI/CD and request traffic only approximate this.

## Estimation
- Boehm, B. W., *Software Engineering Economics*, Prentice Hall, 1981 — basic COCOMO coefficients (organic / semi-detached / embedded). **Limit:** simplified historical model; not for precise contractual estimation.
- Albrecht, A. J., 1979; IFPUG Function Point Counting Practices Manual. **Limit:** Module 5 uses simplified average complexity weights (EI 4, EO 5, EQ 4, ILF 10, EIF 7) and VAF = 0.65 + 0.01·ΣGSC.

## Code quality
- McCabe, T. J., "A Complexity Measure", *IEEE TSE*, 1976 — cyclomatic complexity.
- Halstead, M. H., *Elements of Software Science*, 1977. **Limit:** time (effort/18) and delivered-bugs (volume/3000) are labelled approximations.
- Oman & Hagemeister maintainability index family. **Limit:** Module 6 uses the simplified radon/SEI variant `171 − 5.2·lnV − 0.23·CC − 16.2·lnLOC + 50·sin(√(2.4·comment%·π/180))` — comment percent is converted to radians before the sine; variants differ between tools, and the index can leave the 0–100 range for extreme inputs (reported raw).

## Testing, canary, sample size
- Standard two-proportion pooled score z-test and normal-approximation sample-size formulas. **Limit:** labelled normal approximation (pooled SE for the z-test); very small error rates or samples need exact methods.
- Mutation testing and defect removal efficiency: standard software-testing literature (e.g. Ammann & Offutt, *Introduction to Software Testing*).

## Reliability
- Exact binomial k-of-n under identical, independent components. **Limit:** common-cause failures are not modelled.
- Availability A = MTBF / (MTBF + MTTR): standard reliability engineering.

## Lab-defined model
- Module 10 release-risk score is **defined inside this lab only** (transparent weighted sum, max 100) and is **not an industry standard**. Budget penalty: 0 when remaining ≥50%, else `min(20,(50−remaining)·0.4)`; any negative remaining budget saturates that component.

## Data honesty
- The incident CSV sample in Module 9 is **synthetic and labelled**. No fake data anywhere in the lab is presented as real.

## Input caps (lab safety bounds)
- Capacity replicas ≤1,000,000 and Erlang-C servers ≤1,000,000 (prevents an unbounded loop freezing the tab); incident CSV ≤256KB and ≤500 rows; SLO window ≤36,500 days; counts that are naturally whole numbers must be integers. Values outside these lab bounds are rejected with an input error rather than producing Infinity/NaN.

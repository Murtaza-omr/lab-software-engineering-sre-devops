# LAB 84 — مختبر هندسة البرمجيات وDevOps وموثوقية الأنظمة (SRE)
# LAB 84 — Software Engineering, DevOps & Site Reliability Engineering Lab

**MURTAZA ENGINEERING & TECHNOLOGY LABS** · Developer: MURTAZA
**المطور مرتضى / Developer Mortada**

🔗 المعاينة / Preview: https://murtaza-omr.github.io/lab-software-engineering-sre-devops/

## نبذة / About

مختبر تفاعلي ثنائي اللغة (عربي RTL / إنجليزي LTR) من عشر وحدات حقيقية الحساب في هندسة البرمجيات وDevOps وSRE. كل رقم يُحسب مباشرة من مدخلاتك، والنماذج المبسطة/التعليمية موسومة صراحة، والبيانات الاصطناعية موسومة «اصطناعية»، ولا تُقدَّم بيانات وهمية على أنها حقيقية.

A bilingual (Arabic RTL / English LTR) interactive lab with ten genuinely computed modules in software engineering, DevOps and SRE. Every number is computed live from your inputs; simplified/educational models are explicitly labelled, synthetic data is labelled "synthetic", and no fake data is presented as real.

## الوحدات / Modules

1. **SLO وميزانية الخطأ** — توقف مسموح، ميزانية مستهلكة/متبقية، معدل احتراق ساعة/6 ساعات وتنبيه متعدد النوافذ. / SLO, error budget, 1h/6h burn rate, multi-window alert.
2. **مقاييس DORA** — بعتبات تعليمية تقريبية موسومة. / DORA metrics with labelled educational thresholds.
3. **خط CI/CD والطوابير** — عنق زجاجة، إنتاجية، قانون ليتل، M/M/1. / Pipeline bottleneck, throughput, Little's law, M/M/1.
4. **الموثوقية والتوفر** — MTBF/MTTR، متسلسل/متوازٍ، k-of-n ذو حدين دقيق. / MTBF/MTTR, series/parallel, exact-binomial k-of-n.
5. **التقدير** — COCOMO أساسي مبسط موسوم + نقاط وظيفة. / Labelled simplified basic COCOMO + function points.
6. **جودة الكود** — تعقيد حلقي، Halstead، كثافة عيوب، مؤشر صيانة مبسط موسوم. / Cyclomatic complexity, Halstead, defect density, labelled simplified maintainability index.
7. **الاختبار والكاناري** — تغطية، طفرات، DRE، اختبار نسبتين وحجم عينة (تقريب طبيعي موسوم). / Coverage, mutation, DRE, two-proportion test and sample size (labelled normal approximation).
8. **السعة والتوسع** — تزامن ليتل، نسخ، هامش، كلفة، Erlang-C. / Little concurrency, replicas, headroom, cost, Erlang-C.
9. **تحليل حوادث CSV صارم** — ترويسة دقيقة، أخطاء بأرقام أسطر، MTTR متوسط/وسيط/p95. / Strict incident CSV, line-numbered errors, MTTR mean/median/p95.
10. **مخاطر الإصدار** — درجة معرّفة داخل المختبر فقط (ليست معياراً صناعياً). / Lab-defined release-risk score (not an industry standard).

إضافة إلى لوحة مؤشرات حية، رسوم بيانية من البيانات المحسوبة، سجل أحداث لإجراءاتك، تصدير CSV/JSON، ومساعدة **صابونة AI** (إجابات محلية من أرقام المختبر الحية + أسئلة عامة).

Plus a live KPI dashboard, charts from computed data, an event log of your actions, CSV/JSON export, and the **Sabouna AI** assistant (local answers from live lab numbers + general questions).

## طريقة الاستخدام / How to use

1. افتح رابط المعاينة أعلاه، أو افتح `index.html` مباشرة في المتصفح (ملف واحد، بلا مكتبات خارجية). / Open the preview link, or open `index.html` directly (single file, no external libraries).
2. بدّل اللغة بزر **English / العربية** أعلى الصفحة. / Switch language with the **English / العربية** button.
3. عدّل أي مدخل في أي وحدة — تُعاد الحسابات ولوحة المؤشرات والرسوم فوراً، والأخطاء تظهر برسائل واضحة بدل نتائج قديمة. / Edit any input — results, dashboard and charts recompute instantly; invalid input shows an error instead of stale results.
4. في وحدة الحوادث: الصق CSV أو استورده من ملف أو جرّب العيّنة الاصطناعية الموسومة. الترويسة يجب أن تكون بالضبط `duration_min,severity,resolved`. / In the incident module, paste or import CSV, or try the labelled synthetic sample. Header must be exactly `duration_min,severity,resolved`.
5. صدّر النتائج الحالية بزرَّي CSV / JSON في لوحة المؤشرات (الوحدات ذات الخطأ تُوسم كأخطاء في الملف بدل حذفها صامتاً). / Export current results with the CSV / JSON buttons (errored modules are marked as errors in the file instead of silently omitted).
6. اضغط كرة صابونة الحمراء لسؤالها عن أرقام المختبر أو أي سؤال عام. / Tap the red Sabouna sphere to ask about lab numbers or anything general.

## حدود النماذج / Model limits

- عتبات DORA تعليمية تقريبية، ليست تصنيفاً رسمياً حديثاً. / DORA thresholds are educational approximations.
- COCOMO الأساسي نموذج تاريخي مبسط (1981). / Basic COCOMO is a simplified historical model (1981).
- M/M/1 وErlang-C يفترضان وصولاً بواسونياً وخدمة أسّية. / M/M/1 and Erlang-C assume Poisson arrivals and exponential service.
- اختبار الكاناري اختبار z بالمجمّع (تقريب طبيعي موسوم)، وحجم العينة تقريب طبيعي موسوم. / The canary test is a pooled score z-test (labelled normal approximation); sample size is a labelled normal approximation.
- مؤشر الصيانة: نسبة التعليقات تُحوَّل إلى راديان قبل الجيب (صيغة radon/SEI). حدود إدخال مختبرية تمنع التجمد/التجاوز (مثلاً نسخ السعة ≤1,000,000 وCSV ≤256KB/500 صف). / Maintainability index converts comment % to radians before the sine (radon/SEI variant). Lab input caps prevent freezes/overflow (e.g. capacity replicas ≤1,000,000, incident CSV ≤256KB/500 rows).
- درجة مخاطر الإصدار معرّفة داخل هذا المختبر فقط، وعقوبة الميزانية: 0 عند متبقٍّ ≥50% وإلا min(20,(50−المتبقي)×0.4). / Release-risk score is lab-defined only; budget penalty is 0 at ≥50% remaining, else min(20,(50−remaining)×0.4).
- المراجع الكاملة في `docs/REFERENCES.md`. / Full references in `docs/REFERENCES.md`.

## الاختبارات / Tests

```bash
node tests/test_lab84.js   # 120 logic checks, hand-computed expected values
```

## التواصل / Contact

- Instagram: [@hd34](https://instagram.com/hd34)
- Phone: [+17633422732](tel:+17633422732)
- Phone: [+447576061496](tel:+447576061496)

**المطور مرتضى / Developer Mortada** — رخصة MIT، انظر `LICENSE`. / MIT license, see `LICENSE`.

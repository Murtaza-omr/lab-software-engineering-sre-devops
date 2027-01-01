"use strict";
/* LAB 84 logic tests — expected values hand-computed independently. */
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
global.window = {};
eval(scripts[0]);
const F = global.window.LAB84;
let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
function near(name, got, want, tol = 1e-6) {
  ok(name + ` (got ${got}, want ${want})`, Math.abs(got - want) <= tol);
}
function throws(name, fn) { try { fn(); ok(name + " should throw", false); } catch (e) { ok(name, true); } }

/* 1 SLO */
let r = F.calcSLO({target:99.9, windowDays:30, good:998500, total:1000000, err1h:1.44, err6h:0.6});
near("slo allowed downtime", r.allowedDowntimeMin, 43.2, 1e-9);
near("slo observed avail", r.observedAvailabilityPct, 99.85, 1e-9);
near("slo consumed", r.budgetConsumedPct, 150, 1e-9);
near("slo remaining", r.budgetRemainingPct, -50, 1e-9);
near("slo burn", r.burnRate, 1.5, 1e-9);
near("slo burn1h", r.burn1h, 14.4, 1e-9);
near("slo burn6h", r.burn6h, 6, 1e-9);
ok("slo alert page", r.alert === "page");
r = F.calcSLO({target:99, windowDays:30, good:999, total:1000, err1h:0.1, err6h:0.1});
ok("slo alert ok", r.alert === "ok");
throws("slo target 100", () => F.calcSLO({target:100, windowDays:30, good:1, total:2, err1h:0, err6h:0}));
throws("slo good>total", () => F.calcSLO({target:99, windowDays:30, good:3, total:2, err1h:0, err6h:0}));
throws("slo total 0", () => F.calcSLO({target:99, windowDays:30, good:0, total:0, err1h:0, err6h:0}));

/* 2 DORA */
r = F.calcDORA({deploysPerWeek:10, leadTimeH:20, cfrPct:12, mttrH:6});
ok("dora all high", r.overall === "High" && r.averageScore === 3);
r = F.calcDORA({deploysPerWeek:20, leadTimeH:0.5, cfrPct:3, mttrH:0.5});
ok("dora elite", r.overall === "Elite");
r = F.calcDORA({deploysPerWeek:0.2, leadTimeH:500, cfrPct:60, mttrH:500});
ok("dora low", r.overall === "Low");
throws("dora cfr>100", () => F.calcDORA({deploysPerWeek:1, leadTimeH:1, cfrPct:101, mttrH:1}));

/* 3 Pipeline + M/M/1 */
const st = F.parseStages("build,8,2\nunit-tests,12,4\nsecurity-scan,6,1\ndeploy,5,1");
r = F.calcPipeline(st, 120);
near("pipeline lead", r.leadTimeMin, 31);
ok("pipeline bottleneck", r.bottleneck === "security-scan");
near("pipeline throughput", r.throughputPerDay, 240);
near("pipeline utilization", r.utilizationPct, 50);
near("pipeline WIP", r.wipAtMaxThroughput, 240/1440*31, 1e-9);
r = F.calcMM1(8, 10);
near("mm1 rho", r.rho, 0.8); near("mm1 L", r.L, 4); near("mm1 Lq", r.Lq, 3.2);
near("mm1 W", r.W, 0.5); near("mm1 Wq", r.Wq, 0.4);
throws("mm1 unstable rho=1", () => F.calcMM1(10, 10));
throws("mm1 unstable rho>1", () => F.calcMM1(12, 10));
throws("stage bad line", () => F.parseStages("build,8"));
throws("stage zero runners", () => F.parseStages("build,8,0"));
throws("stage empty", () => F.parseStages("  \n"));

/* 4 Reliability */
r = F.calcAvailability({mtbfH:720, mttrH:2});
near("avail pct", r.availabilityPct, 720/722*100, 1e-9);
near("downtime/yr", r.downtimePerYearH, 2/722*8760, 1e-9);
near("series", F.seriesAvail(F.parsePctList("99.9,99.95,99.9")), 0.997502, 1e-9);
near("parallel", F.parallelAvail(F.parsePctList("99,99")), 0.9999, 1e-12);
near("kofn 2of3 p.99", F.kOfN(2, 3, 0.99), 0.999702, 1e-9);
near("kofn 3of3", F.kOfN(3, 3, 0.9), 0.729, 1e-12);
near("kofn 1of2", F.kOfN(1, 2, 0.9), 0.99, 1e-12);
throws("k>n", () => F.kOfN(4, 3, 0.9));
throws("pct list >100", () => F.parsePctList("99,101"));
throws("mtbf 0", () => F.calcAvailability({mtbfH:0, mttrH:1}));

/* 5 Estimation */
r = F.calcCOCOMO("organic", 32);
near("cocomo effort", r.effortPM, 91.3311, 1e-3);
near("cocomo duration", r.durationMonths, 13.8987, 1e-3);
near("cocomo staff", r.avgStaff, 91.3311/13.8987, 1e-3);
r = F.calcCOCOMO("embedded", 10);
near("cocomo embedded", r.effortPM, 3.6*Math.pow(10,1.2), 1e-9);
r = F.calcFunctionPoints({ei:12, eo:8, eq:6, ilf:4, eif:2, gsc:35});
near("ufp", r.ufp, 166); near("vaf", r.vaf, 1.0, 1e-12); near("afp", r.adjustedFP, 166);
near("vaf gsc0", F.calcFunctionPoints({ei:1,eo:0,eq:0,ilf:0,eif:0,gsc:0}).vaf, 0.65, 1e-12);
throws("cocomo kloc 0", () => F.calcCOCOMO("organic", 0));
throws("fp gsc 71", () => F.calcFunctionPoints({ei:0,eo:0,eq:0,ilf:0,eif:0,gsc:71}));

/* 6 Quality */
near("cc decisions", F.calcCyclomatic({mode:"decisions", decisions:14}).complexity, 15);
near("cc graph", F.calcCyclomatic({mode:"graph", edges:22, nodes:18, components:1}).complexity, 6);
r = F.calcHalstead({n1:18, n2:24, N1:180, N2:210});
near("halstead vocab", r.vocabulary, 42); near("halstead length", r.length, 390);
near("halstead volume", r.volume, 2103.0038, 1e-3);
near("halstead difficulty", r.difficulty, 78.75, 1e-9);
near("halstead effort", r.effort, 165611.55, 0.1);
r = F.calcQuality({defects:26, kloc:8, loc:500, commentPct:20, volume:2103.0038, cc:15});
near("defect density", r.defectDensityPerKLOC, 3.25);
near("MI simplified (comment % in radians)", r.maintainabilityIndex, 66.725, 0.01);
throws("halstead zero", () => F.calcHalstead({n1:0, n2:2, N1:5, N2:5}));
throws("cc graph invalid", () => F.calcCyclomatic({mode:"graph", edges:1, nodes:10, components:1}));

/* 7 Testing & canary */
r = F.calcTesting({stmtCovered:840, stmtTotal:1000, branchCovered:310, branchTotal:400,
  mutantsKilled:156, mutantsTotal:200, foundBefore:90, foundAfter:10});
near("stmt cov", r.statementCoveragePct, 84); near("branch cov", r.branchCoveragePct, 77.5);
near("mutation", r.mutationScorePct, 78); near("dre", r.defectRemovalEfficiencyPct, 90);
r = F.calcTwoProportion({x1:120, n1:10000, x2:95, n2:10000});
near("canary control", r.controlRatePct, 1.2, 1e-9);
near("canary rate", r.canaryRatePct, 0.95, 1e-9);
near("canary z", r.z, -1.714, 0.005);
ok("canary p in range", r.pValue > 0.08 && r.pValue < 0.095);
ok("canary not significant", r.significant05 === false);
r = F.calcTwoProportion({x1:500, n1:10000, x2:200, n2:10000});
ok("canary significant", r.significant05 === true && r.pValue < 0.001);
near("sample size", F.calcSampleSize({baselinePct:1.2, mdePp:0.4, power:80}).perGroup, 13540);
ok("sample 90 > 80", F.calcSampleSize({baselinePct:1.2, mdePp:0.4, power:90}).perGroup > 13540);
throws("coverage covered>total", () => F.calcTesting({stmtCovered:11, stmtTotal:10, branchCovered:1, branchTotal:2, mutantsKilled:1, mutantsTotal:2, foundBefore:1, foundAfter:1}));
throws("two-prop pooled 0", () => F.calcTwoProportion({x1:0, n1:100, x2:0, n2:100}));
throws("sample power 70", () => F.calcSampleSize({baselinePct:1.2, mdePp:0.4, power:70}));

/* 8 Capacity */
r = F.calcCapacity({rps:850, latencyMs:120, perReplicaRps:200, targetUtilPct:70, costPerReplica:45});
near("concurrency", r.concurrency, 102); near("replicas", r.replicas, 7);
near("headroom", r.headroomPct, 130/850*100, 1e-9);
near("utilization", r.utilizationPct, 850/1400*100, 1e-9);
near("monthly cost", r.monthlyCost, 315);
near("erlangC pw", r.erlangCWaitProb, 0.17314, 1e-4);
near("queue wait ms", r.queueWaitMs, 0.3148, 1e-3);
near("erlangC c1 = rho", F.erlangC(1, 0.8), 0.8, 1e-12);
near("erlangC c2 a1", F.erlangC(2, 1), 1/3, 1e-12);
throws("erlangC unstable", () => F.erlangC(2, 2));
throws("capacity util 0", () => F.calcCapacity({rps:10, latencyMs:10, perReplicaRps:10, targetUtilPct:0, costPerReplica:1}));
r = F.calcCapacity({rps:0, latencyMs:100, perReplicaRps:200, targetUtilPct:70, costPerReplica:45});
ok("capacity zero traffic", r.replicas === 1 && r.queueWaitMs === null);

/* 9 Incident CSV strict */
const sample = "duration_min,severity,resolved\n42,SEV2,true\n18,SEV3,true\n125,SEV1,true\n9,SEV4,true\n67,SEV2,true\n25,SEV3,false\n54,SEV2,true\n12,SEV4,true";
const rows = F.parseIncidentCSV(sample);
r = F.incidentStats(rows, 30);
near("incident count", r.count, 8); near("mttr mean", r.mttrMeanMin, 44);
near("mttr median", r.mttrMedianMin, 33.5); near("p95", r.p95Min, 125);
near("total downtime", r.totalDowntimeMin, 352);
near("incident availability", r.availabilityPct, (1-352/43200)*100, 1e-9);
ok("by severity", r.bySeverity.SEV1===1 && r.bySeverity.SEV2===3 && r.bySeverity.SEV3===2 && r.bySeverity.SEV4===2);
near("unresolved", r.unresolved, 1);
throws("csv bad header", () => F.parseIncidentCSV("duration,severity,resolved\n5,SEV1,true"));
throws("csv header spaces (no normalization)", () => F.parseIncidentCSV("duration_min, severity,resolved\n5,SEV1,true"));
throws("csv bad severity", () => F.parseIncidentCSV("duration_min,severity,resolved\n5,SEV9,true"));
throws("csv lowercase sev", () => F.parseIncidentCSV("duration_min,severity,resolved\n5,sev1,true"));
throws("csv bad resolved", () => F.parseIncidentCSV("duration_min,severity,resolved\n5,SEV1,yes"));
throws("csv negative duration", () => F.parseIncidentCSV("duration_min,severity,resolved\n-5,SEV1,true"));
throws("csv extra column", () => F.parseIncidentCSV("duration_min,severity,resolved\n5,SEV1,true,x"));
throws("csv blank line inside", () => F.parseIncidentCSV("duration_min,severity,resolved\n5,SEV1,true\n\n6,SEV2,true"));
throws("csv no rows", () => F.parseIncidentCSV("duration_min,severity,resolved"));
try { F.parseIncidentCSV("duration_min,severity,resolved\n5,SEV9,true"); ok("csv line number", false); }
catch (e) { ok("csv line number in error", /line 2/.test(e.message)); }
throws("downtime exceeds window", () => F.incidentStats(F.parseIncidentCSV(
  "duration_min,severity,resolved\n5000,SEV1,true"), 1));

/* 10 Release risk (lab-defined) */
r = F.calcReleaseRisk({changeLines:450, coveragePct:82, cfrPct:12, budgetRemainingPct:35});
near("risk size", r.components.size, 9); near("risk cov", r.components.coverage, 5.4, 1e-9);
near("risk cfr", r.components.cfr, 9.6, 1e-9); near("risk budget", r.components.budget, 6, 1e-9);
near("risk score", r.score, 30, 1e-9); ok("risk band moderate", r.band === "moderate");
ok("risk freeze", F.calcReleaseRisk({changeLines:5000, coveragePct:10, cfrPct:50, budgetRemainingPct:-20}).band === "freeze");
ok("risk low", F.calcReleaseRisk({changeLines:10, coveragePct:99, cfrPct:1, budgetRemainingPct:90}).band === "low");
throws("risk coverage>100", () => F.calcReleaseRisk({changeLines:10, coveragePct:101, cfrPct:1, budgetRemainingPct:50}));

/* helpers */
near("normCdf 0", F.normCdf(0), 0.5, 1e-7);
near("normCdf 1.96", F.normCdf(1.96), 0.975, 1e-4);
near("binom 10,3", F.binom(10, 3), 120);

console.log(`LAB84 logic tests: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

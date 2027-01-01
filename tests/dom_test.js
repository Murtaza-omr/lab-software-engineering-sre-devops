"use strict";
const fs=require("fs");
let JSDOM;try{({JSDOM}=require("jsdom"));}catch(e){console.log("jsdom not installed — DOM test skipped");process.exit(0);}
const html=fs.readFileSync(process.argv[2]||require("path").join(__dirname,"..","index.html"),"utf8");
let pass=0,fail=0;const ok=(n,c)=>{c?pass++:(fail++,console.log("FAIL:",n));};
const errors=[];
const dom=new JSDOM(html,{runScripts:"dangerously",url:"https://example.test/",
 pretendToBeVisual:true,
 beforeParse(w){
   w.HTMLCanvasElement.prototype.getContext=function(){
     return new Proxy({canvas:this},{get:(t,p)=>{
       if(p==="createLinearGradient")return()=>({addColorStop(){}});
       if(p==="measureText")return()=>({width:10});
       if(typeof t[p]!=="undefined")return t[p];
       return ()=>{};},set:()=>true});};
   w.matchMedia=q=>({matches:false,media:q,addEventListener(){}});
   w.URL.createObjectURL=()=>"blob:x";w.URL.revokeObjectURL=()=>{};
   w.addEventListener("error",e=>errors.push(String(e.message)));
 }});
const d=dom.window.document;
setTimeout(()=>{
  ok("no page errors: "+errors.join(";"),errors.length===0);
  ok("10 module sections",d.querySelectorAll("#modules section.card").length===10);
  ok("dashboard KPIs 11",d.querySelectorAll("#kpis .kpi").length===11);
  const clone=d.body.cloneNode(true);clone.querySelectorAll("script,style").forEach(e=>e.remove());const body=clone.textContent;
  ok("no NaN displayed",!/NaN/.test(body));
  ok("no Infinity displayed",!/Infinity/.test(body));
  ok("SLO default page alert shown",body.includes("استدعاء فوري"));
  ok("DORA High shown",body.includes("High"));
  ok("bottleneck shown",body.includes("security-scan"));
  ok("event log has entry",d.querySelectorAll("#eventLog div").length>=1);
  // change input -> dashboard updates
  const good=d.getElementById("m1_good");good.value="999500";
  good.dispatchEvent(new dom.window.Event("input",{bubbles:true}));
  ok("budget updates after input",d.getElementById("kpis").textContent.includes("50"));
  // invalid input -> error replaces stale
  good.value="2000000";good.dispatchEvent(new dom.window.Event("input",{bubbles:true}));
  ok("error shown",d.getElementById("m1_err").classList.contains("show"));
  ok("stale output cleared",d.getElementById("m1_out").innerHTML==="");
  good.value="998500";good.dispatchEvent(new dom.window.Event("input",{bubbles:true}));
  // language toggle preserves input + switches dir
  d.getElementById("langBtn").click();
  ok("dir ltr after toggle",d.documentElement.dir==="ltr");
  const c2=d.body.cloneNode(true);c2.querySelectorAll("script,style").forEach(e=>e.remove());ok("english UI",c2.textContent.includes("Live dashboard"));
  ok("input preserved across toggle",d.getElementById("m1_good").value==="998500");
  ok("english module title",d.body.textContent.includes("error budget"));
  d.getElementById("langBtn").click();
  ok("back to rtl",d.documentElement.dir==="rtl");
  // Sabouna local answer
  d.getElementById("sabounaBtn").click();
  ok("panel opens",d.getElementById("sabounaPanel").classList.contains("open"));
  d.getElementById("chatInput").value="كم ميزانية الخطأ المتبقية؟";
  d.getElementById("chatSend").click();
  ok("local answer with live number",d.getElementById("chatLog").textContent.includes("-50"));
  // CSV strict error via UI
  const csv=d.getElementById("m9_csv");csv.value="duration_min,severity,resolved\n5,SEV9,true";
  csv.dispatchEvent(new dom.window.Event("input",{bubbles:true}));
  ok("csv row error with line",d.getElementById("m9_err").textContent.includes("line 2"));
  d.getElementById("sampleBtn").click();
  ok("synthetic sample restores",d.getElementById("m9_out").textContent.includes("44"));
  // export buttons don't throw
  try{d.getElementById("exportCsv").click();d.getElementById("exportJson").click();ok("export clicks",true);}
  catch(e){ok("export clicks: "+e.message,false);}
  console.log(`LAB84 DOM tests: ${pass} passed, ${fail} failed`);
  process.exit(fail?1:0);
},600);

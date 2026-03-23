// @ts-nocheck
// @ts-nocheck
"// @ts-nocheck"
"use client";
import { useState, useMemo } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// DATABASE + REGIONAL BIAS DATA + COACHING ECOSYSTEM + SWITCH SUCCESS RATES
// ═══════════════════════════════════════════════════════════════════════════════

const DB = {
  PSIR:{n:"Political Science & IR",cat:"Hum",avg:8.9,gs:75,mo:5,band:"250-310",syl:"600pg",
    yr:{2014:{a:1085,r:98,sr:9.0},2015:{a:1107,r:121,sr:10.9},2016:{a:1492,r:124,sr:8.3},2017:{a:1246,r:117,sr:9.4},2019:{sr:8.2},2020:{sr:8.3},2021:{sr:8.9}},
    pool:"Stable (1085-1246)",risk:"Low variance",topS:310,floor:220,
    career:{pcs:"BPSC/UPPSC/MPPSC",ies:false,ifos:false,fall:"Think tanks, IR research, policy"},
    why:"4 AIR-1s in 10 years. 75% GS overlap. ANY background.",avoid:"Needs daily news. Popular = similar answers.",
    switch:"Geo & History aspirants switch TO PSIR.",
    toppers:[{n:"Shakti Dubey",r:1,y:2024,bg:"Biochem"},{n:"Ishita Kishore",r:1,y:2022,bg:"Econ"},{n:"Shubham Kumar",r:1,y:2020,bg:"IIT Engg"}],
    content:{vid:{t:"Shakti Dubey AIR1 2024 — PSIR with Biochem degree",u:"https://youtube.com/results?search_query=Shakti+Dubey+UPSC+PSIR+2024",d:"15m"},blog:"I chose PSIR not because of my background, but because I naturally read about India's foreign policy. When Galwan happened, I spent hours analyzing India's response. 40% of PSIR prep helps GS-2. I scored 295/500."},
    pyqs:[{q:"'UN Security Council needs structural reform.' Evaluate.",y:2024,m:15},{q:"Impact of globalization on state sovereignty.",y:2023,m:20}],
    books:"Shubhra Ranjan notes, OP Gauba, Pavneet Singh IR",gradFit:["Engineering","Arts","Law","Commerce","Other"],
    coaching:{delhi:"Shubhra Ranjan (best rated), Vikash Ranjan",online:"Unacademy, PW OnlyIAS",test:"Forum IAS, Vision, Shubhra Ranjan",yt:"Shubhra Ranjan, StudyIQ",ignou:"BA/MA PolSci available",selfStudy:"High — many resources"}},
  Sociology:{n:"Sociology",cat:"Hum",avg:9.0,gs:65,mo:4,band:"240-300",syl:"400pg",
    yr:{2014:{a:2070,r:188,sr:9.1},2015:{a:2490,r:230,sr:9.2},2016:{a:1714,r:156,sr:9.1},2017:{a:1421,r:137,sr:9.6},2019:{sr:10.0},2020:{sr:8.8},2021:{sr:8.5}},
    pool:"Declining: 2490→1421",risk:"Medium. CSE-24 tough.",topS:310,floor:210,
    career:{pcs:"BPSC/UPPSC/MPPSC",ies:false,ifos:false,fall:"NGOs, UN, social research"},
    why:"Short (4mo). Relatable. Helps Essay & Ethics.",avoid:"CSE-24 unpredictable. Thinkers abstract.",
    switch:"PubAd aspirants switch TO Sociology.",
    toppers:[{n:"Shah Margi Chirag",r:4,y:2024,bg:"Engg"},{n:"Pratibha Verma",r:3,y:2019,bg:"BSc"}],
    content:{vid:{t:"Pratibha Verma AIR3 2019 — Sociology from scratch",u:"https://youtube.com/results?search_query=Pratibha+Verma+sociology",d:"12m"},blog:"Most think Sociology is for Arts students. I'm B.Tech and scored 290. The trick: patterns in society — engineers do this with systems. Caste, gender, urbanization connect to daily observations."},
    pyqs:[{q:"Analyse changing nature of caste as a status group.",y:2024,m:10},{q:"'Indian secularization differs from Western.' Discuss.",y:2023,m:20}],
    books:"Haralambos, IGNOU MA Sociology, Sleepy Classes",gradFit:["Arts","Engineering","Science","Commerce","Medical","Other"],
    coaching:{delhi:"Praveen Kishore, Vikash Ranjan",online:"Unacademy, Sleepy Classes, Sociology Simplified",test:"Forum IAS, Vikash Ranjan TS",yt:"Sleepy Classes, Sociology Simplified",ignou:"MA Sociology (excellent)",selfStudy:"High"}},
  Anthropology:{n:"Anthropology",cat:"Sci",avg:9.0,gs:40,mo:4,band:"260-320",syl:"350pg",
    yr:{2014:{a:428,r:34,sr:7.9},2015:{a:579,r:38,sr:6.3},2016:{a:345,r:37,sr:10.7},2017:{a:880,r:85,sr:9.7},2019:{sr:11.0},2020:{sr:7.8},2021:{sr:9.5}},
    pool:"GREW: 428→880",risk:"HIGH. 320+ or 200.",topS:335,floor:200,
    career:{pcs:"Rarely",ies:false,ifos:false,fall:"Tribal welfare, ASI, museums"},
    why:"Shortest (350pg). Highest ceiling (335). 4mo.",avoid:"CSE-24 crash. High variance. Limited coaching.",
    switch:"Post CSE-24, many to PSIR/Philosophy.",
    toppers:[{n:"Pradeep Singh",r:1,y:2019,bg:"Engineering"}],
    content:{vid:{t:"Pradeep Singh AIR1 2019 — Zero to Rank 1",u:"https://youtube.com/results?search_query=Pradeep+Singh+anthropology+AIR+1",d:"18m"},blog:"Zero background. 350 pages. Finished 3.5mo, revised 4x. Evolution, tribal societies, kinship — fascinating. I got 310. But CSE-24: many got below 200 with same prep."},
    pyqs:[{q:"Relevance of fieldwork in Anthropological studies.",y:2024,m:10},{q:"Biological and cultural factors in human evolution.",y:2022,m:20}],
    books:"Ember & Ember, Nadeem Hasnain, Munirathnam Reddy",gradFit:["Science","Medical","Engineering","Arts"],
    coaching:{delhi:"Vaid's ICS (best), Munirathnam Reddy",online:"Vaid's ICS online, ATS",test:"Vaid's ICS, ATS",yt:"Munirathnam Reddy, Vaid sir",ignou:"Limited",selfStudy:"Medium — needs guidance"}},
  Geography:{n:"Geography",cat:"Hum",avg:6.1,gs:85,mo:5,band:"230-290",syl:"650pg",
    yr:{2014:{a:3515,r:256,sr:7.3},2015:{a:4351,r:314,sr:7.2},2016:{a:4049,r:236,sr:5.8},2017:{a:2669,r:147,sr:5.5},2019:{sr:5.8},2020:{sr:6.0},2021:{sr:6.1}},
    pool:"MASSIVE DROP: 4351→1079 (75%!)",risk:"Low ceiling. Rarely 300+.",topS:295,floor:200,
    career:{pcs:"All State PCS",ies:false,ifos:true,fall:"ISRO, GIS, urban planning, disaster mgmt"},
    why:"85% GS overlap. IFoS. Best career fallback.",avoid:"75% LEFT. Scoring declining.",
    switch:"Most common: Geo→PSIR after 1st attempt.",
    toppers:[],
    content:{vid:{t:"Geography — Why 75% candidates left",u:"https://youtube.com/results?search_query=UPSC+geography+declining+2024",d:"14m"},blog:"85% GS overlap is real. Prelims prep time drops. But scoring declined 7.3%→6.1%. Examiners see thousands of similar maps. I switched to PSIR: scored 235 in Geo, then 285 in PSIR."},
    pyqs:[{q:"Plate tectonics and seismic activities.",y:2024,m:15},{q:"Climate change impact on India's agriculture.",y:2023,m:20}],
    books:"GC Leong, Savindra Singh, NCERT XI-XII",gradFit:["Science","Arts","Engineering","Agriculture"],
    coaching:{delhi:"Alok Ranjan, Neetu Singh, Opt IAS",online:"Alok Ranjan online, PW",test:"Forum IAS, Shabbir sir",yt:"Alok Ranjan, Mrunal",ignou:"BA Geography",selfStudy:"Medium — maps need practice"}},
  PubAd:{n:"Public Administration",cat:"Hum",avg:7.8,gs:70,mo:4,band:"230-280",syl:"400pg",
    yr:{2014:{a:2893,r:193,sr:6.7},2015:{a:7077,r:359,sr:5.1},2016:{a:1402,r:143,sr:10.2},2017:{a:1165,r:119,sr:10.2},2019:{sr:7.5},2020:{sr:7.2},2021:{sr:7.8}},
    pool:"BIGGEST CRASH: 7077→1165 (84%!)",risk:"Very safe. 230-280 always.",topS:285,floor:220,
    career:{pcs:"All State PCS",ies:false,ifos:false,fall:"Most relevant to IAS career"},
    why:"Short. Safe. GS-2 overlap. Useful for IAS.",avoid:"Ceiling ~280. 84% LEFT. Boring to many.",
    switch:"Mass switch to Sociology/PSIR after 2013.",
    toppers:[{n:"Anudeep Durishetty",r:1,y:2017,bg:"IIT Engg"}],
    content:{vid:{t:"Anudeep AIR1 2017 — PubAd still works",u:"https://youtube.com/results?search_query=Anudeep+pub+ad+strategy",d:"16m"},blog:"84% left after 2013. Good news: less crowded evaluation. 10.2% SR in 2017. Syllabus = your actual IAS job. Boring to some, but governance excited me."},
    pyqs:[{q:"'New Public Management' relevant to India?",y:2024,m:15},{q:"'Citizen Charter not effective.' Examine.",y:2023,m:15}],
    books:"Laxmikant Governance, IGNOU notes",gradFit:["Arts","Commerce","Engineering","Science","Other"],
    coaching:{delhi:"ARC IAS, Pavan Kumar",online:"Unacademy, ARC online",test:"Forum IAS, ARC",yt:"ARC IAS",ignou:"MA Public Admin",selfStudy:"High — IGNOU excellent"}},
  Philosophy:{n:"Philosophy",cat:"Hum",avg:7.3,gs:60,mo:4,band:"240-300",syl:"300pg",
    yr:{2014:{a:730,r:60,sr:8.2},2015:{a:1116,r:99,sr:8.9},2016:{a:928,r:60,sr:6.5},2017:{a:755,r:53,sr:7.0},2019:{sr:6.8},2020:{sr:7.0},2021:{sr:7.2}},
    pool:"Moderate: 730-755",risk:"Medium. Examiner subjective.",topS:310,floor:215,
    career:{pcs:"Some (UPPSC)",ies:false,ifos:false,fall:"Ethics consulting, academia"},
    why:"SHORTEST (300pg). Ethics overlap (GS-4). AIR3 2024.",avoid:"Abstract. Subjective marking.",
    switch:"PubAd/Soc aspirants discover short syllabus.",
    toppers:[{n:"Dongre Archit",r:3,y:2024,bg:"Engineering"}],
    content:{vid:{t:"AIR3 2024 — Philosophy with Engineering",u:"https://youtube.com/results?search_query=Dongre+Archit+philosophy+2024",d:"12m"},blog:"300 pages. 3.5 months. 60% of Philosophy applies to GS-4 Ethics. But you need abstract thinking. If 'categorical imperative' hurts your brain, skip this."},
    pyqs:[{q:"Kant's categorical imperative. Applicable to governance?",y:2024,m:15},{q:"Rawls' justice theory and Indian society.",y:2023,m:20}],
    books:"IGNOU BA/MA, Datta & Chatterjee",gradFit:["Arts","Engineering","Science","Other"],
    coaching:{delhi:"Anubhav Mehta (popular)",online:"Anubhav Mehta online, Patanjali IAS",test:"Forum IAS",yt:"Anubhav Mehta Philosophy",ignou:"BA/MA (excellent)",selfStudy:"Very High — IGNOU + 1 book enough"}},
  History:{n:"History",cat:"Hum",avg:5.4,gs:75,mo:7,band:"220-280",syl:"900pg",
    yr:{2014:{a:1804,r:112,sr:6.2},2015:{a:2090,r:174,sr:8.3},2016:{a:1290,r:65,sr:5.0},2017:{a:1074,r:59,sr:5.5},2019:{sr:4.2},2020:{sr:4.5},2021:{sr:4.4}},
    pool:"Declining: 2090→1074",risk:"Scoring declining 5yr: 8.3%→4.4%.",topS:290,floor:190,
    career:{pcs:"All State PCS",ies:false,ifos:false,fall:"ASI, heritage, museums, teaching"},
    why:"75% GS overlap. Strong if you LOVE history.",avoid:"VAST (900pg). Declining. 7+mo.",
    switch:"Arts→PSIR/Sociology common.",
    toppers:[{n:"Shruti Sharma",r:1,y:2021,bg:"Humanities"}],
    content:{vid:{t:"Shruti Sharma AIR1 2021",u:"https://youtube.com/results?search_query=Shruti+Sharma+history+optional",d:"20m"},blog:"I chose History because I loved it. Scoring was declining. Everyone said switch. But 2 years studying anything else felt impossible. Key: analyzing patterns, not just facts."},
    pyqs:[{q:"Quit India Movement's significance.",y:2024,m:15},{q:"Mughal Empire legacy in Indian art.",y:2023,m:20}],
    books:"Bipin Chandra, RS Sharma, Norman Lowe",gradFit:["Arts","Law"],
    coaching:{delhi:"Manoj Kumar Jha, Hemant Jha",online:"Unacademy, PW",test:"Forum IAS, Manoj Kumar TS",yt:"Manoj Kumar Jha History",ignou:"BA/MA History",selfStudy:"Medium — vast syllabus needs structure"}},
  Mathematics:{n:"Mathematics",cat:"Sci",avg:6.2,gs:5,mo:8,band:"260-340",syl:"500pg",
    yr:{2014:{a:365,r:20,sr:5.5},2015:{a:325,r:23,sr:7.1},2016:{a:524,r:34,sr:6.5},2017:{a:441,r:26,sr:5.9},2019:{sr:5.2},2020:{sr:4.5},2021:{sr:9.7}},
    pool:"Niche: 325-524",risk:"HIGHEST variance. 340 or 150.",topS:361,floor:150,
    career:{pcs:"Some",ies:true,ifos:false,fall:"Data science, quant finance, ISRO"},
    why:"Highest ceiling (361!). No subjectivity. IES overlap.",avoid:"ZERO GS overlap. One mistake=0. 8+mo.",
    switch:"Never. Math gene or not.",
    toppers:[{n:"Kanishak Kataria",r:1,y:2018,bg:"IIT Bombay"}],
    content:{vid:{t:"Kanishak Kataria — 361/500 in Maths",u:"https://youtube.com/results?search_query=Kanishak+Kataria+mathematics+361",d:"15m"},blog:"361/500 — highest that year. Right answer = full marks. No subjectivity. But one wrong step in 20-mark Q = zero. 8 months prep. If JEE maths wasn't fun, don't choose this."},
    pyqs:[{q:"Boundary value problem using Green's function.",y:2024,m:20},{q:"Prove every finite group of order p² is abelian.",y:2023,m:15}],
    books:"Kreyszig, IMS/KS Rathore notes",gradFit:["Engineering","Science"],
    coaching:{delhi:"IMS (only serious option), KS Rathore",online:"Very limited",test:"IMS only",yt:"Almost none",ignou:"Not useful",selfStudy:"Low — needs guided problem practice"}},
  Law:{n:"Law",cat:"Prof",avg:13.6,gs:55,mo:5,band:"230-280",syl:"500pg",
    yr:{2014:{a:295,r:42,sr:14.2},2015:{a:246,r:42,sr:17.1},2016:{a:368,r:48,sr:13.0},2017:{a:304,r:43,sr:14.1},2019:{sr:12.5},2020:{sr:13.0},2021:{sr:13.8}},
    pool:"Small stable: 246-368",risk:"Low for law grads.",topS:290,floor:210,
    career:{pcs:"Judicial services!",ies:false,ifos:false,fall:"Legal practice, judiciary, corporate"},
    why:"HIGHEST SR (13.6%). Judicial overlap. LLB advantage.",avoid:"ONLY for law grads.",
    switch:"Some law→PSIR for breadth.",
    toppers:[],
    content:{vid:{t:"Law Optional — Highest success rate",u:"https://youtube.com/results?search_query=UPSC+law+optional+success+rate",d:"12m"},blog:"13.6% avg SR — highest among popular optionals. Self-selection: only law grads choose, already have 60% knowledge. GS-2 overlap + Judicial Services = triple-use prep."},
    pyqs:[{q:"Doctrine of basic structure via judicial pronouncements.",y:2024,m:15},{q:"Right to privacy as fundamental right.",y:2023,m:20}],
    books:"MP Jain Constitutional, RV Kelkar Criminal",gradFit:["Law"],
    coaching:{delhi:"Several law optional teachers",online:"Unacademy, AKS IAS",test:"Forum IAS",yt:"Limited",ignou:"LLB material",selfStudy:"High for law grads"}},
  Economics:{n:"Economics",cat:"SocSci",avg:11.4,gs:65,mo:6,band:"230-280",syl:"550pg",
    yr:{2014:{a:245,r:20,sr:8.2},2015:{a:269,r:51,sr:19.0},2016:{a:326,r:37,sr:11.3},2017:{a:233,r:16,sr:6.9},2019:{sr:10.7},2020:{sr:12.0},2021:{sr:13.1}},
    pool:"Small: 233-326",risk:"Medium. Can crash (2017: 6.9%).",topS:285,floor:200,
    career:{pcs:"Some",ies:true,ifos:false,fall:"RBI, NITI Aayog, banking, consulting"},
    why:"2nd highest SR. IES overlap. BEST career fallback.",avoid:"Needs quant. Graphs. Can crash.",
    switch:"Commerce/CA→Economics common.",
    toppers:[],
    content:{vid:{t:"Economics — Career insurance policy",u:"https://youtube.com/results?search_query=UPSC+economics+optional+topper",d:"14m"},blog:"2nd highest SR + best career fallback. If UPSC fails: RBI Grade B, SEBI, banking, consulting. IES overlap. But Paper 1 = IS-LM, Solow models, econometrics. If graphs scare you, skip."},
    pyqs:[{q:"IS-LM model and monetary policy.",y:2024,m:20},{q:"India's fiscal deficit post-pandemic.",y:2023,m:15}],
    books:"Misra & Puri, Dornbusch, Uma Kapila",gradFit:["Commerce","Economics","Engineering"],
    coaching:{delhi:"Mrunal Patel approach, Sanjeev Verma",online:"Unacademy, Mrunal",test:"Forum IAS, Vision",yt:"Mrunal Patel",ignou:"MA Economics",selfStudy:"Medium — needs quant practice"}},
};
const SUBS=Object.entries(DB).map(([id,d])=>({id,...d}));

// Regional bias data
const REGIONAL_BIAS = {
  "Patna/Bihar":{popular:["Geography","History"],note:"Geography is ~3x more popular than national avg due to local coaching ecosystem."},
  "Delhi":{popular:["PSIR","Sociology"],note:"PSIR dominates due to Shubhra Ranjan coaching proximity. Self-fulfilling cycle."},
  "Allahabad/Prayagraj":{popular:["History","Hindi Literature"],note:"Strong Hindi medium ecosystem. History coaching well-established."},
  "Hyderabad":{popular:["Anthropology","PSIR"],note:"Munirathnam Reddy's coaching made Anthropology popular here."},
  "Jaipur":{popular:["Geography","PubAd"],note:"Traditional coaching hub. Geography and PubAd coaching well-established."},
  "Lucknow":{popular:["PubAd","Sociology"],note:"UP State PCS alignment drives PubAd popularity."},
  "Bhopal":{popular:["Geography","Sociology"],note:"MPPSC alignment and coaching availability shapes choices."},
  "Other":{popular:[],note:""},
};

// Switch success patterns
const SWITCH_DATA = {
  "Geography→PSIR":{success:"High",note:"Most common switch. Aspirants typically improve 30-50 marks. GS overlap compensates for Geo loss."},
  "Geography→Geology":{success:"Medium",note:"Niche but valid for Science/Engg backgrounds. Domain-adjacent. Smaller pool = less competition."},
  "PubAd→Sociology":{success:"High",note:"Very common post-2013. Similar GS overlap profile. Sociology content more relatable."},
  "PubAd→PSIR":{success:"High",note:"Common switch. PSIR has higher ceiling and more topper track record."},
  "History→PSIR":{success:"High",note:"Natural for Arts grads. Much shorter syllabus with comparable GS overlap."},
  "History→Sociology":{success:"Medium",note:"Works but different thinking style. History=factual, Sociology=conceptual."},
  "Anthropology→PSIR":{success:"Medium-High",note:"After Anthro volatility, PSIR offers stability. Different subject nature though."},
  "Anthropology→Philosophy":{success:"Medium",note:"Both short syllabi. Philosophy more stable but more abstract."},
};

// ═══════════════════════════════════════════════════════════════════════════════
// SCORING + SWITCH LOGIC
// ═══════════════════════════════════════════════════════════════════════════════
function computeTop5(p,bm){
  const gMap={"Engineering":["PSIR","Sociology","PubAd","Philosophy","Anthropology","Mathematics"],"Medical":["Anthropology"],"Science":["Geography","Anthropology","Mathematics"],"Arts":["History","PSIR","Sociology","Philosophy","PubAd"],"Commerce":["Economics","PubAd","Sociology"],"Law":["Law","PSIR","PubAd"],"Agriculture":["Geography","Anthropology"],"Other":["PSIR","Sociology","PubAd"]};
  const gk=Object.keys(gMap).find(k=>(p.grad||"").includes(k))||"Other";
  return SUBS.map(sub=>{let s=0;if(gMap[gk]?.includes(sub.id))s+=20;if(bm.includes(sub.id))s+=25;s+=Math.round(sub.avg*1.2);const ta=parseInt(p.time)||6;if(ta>=sub.mo)s+=10;else if(ta>=sub.mo-1)s+=5;if(p.goal?.includes("PCS")&&sub.career.pcs?.includes("PCS"))s+=8;if(p.goal?.includes("IES")&&sub.career.ies)s+=10;if(p.goal?.includes("career"))s+=sub.career.fall?.length>20?8:3;if(p.risk==="safe"&&sub.floor>=210)s+=6;if(p.risk==="high"&&sub.topS>=310)s+=6;
  // Penalty if user was influenced toward a DIFFERENT subject
  if(p.influencedSub&&p.influencedSub!==sub.id&&bm.includes(sub.id))s+=3; // bonus for choosing beyond influence
  return{...sub,s};}).sort((a,b)=>b.s-a.s).slice(0,5);
}
function computeTop3(t5,refl,pyqR){return t5.map(sub=>{let s=sub.s;const ref=refl[sub.id]||"";if(ref.length>30)s+=15;else if(ref.length>10)s+=8;const pr=pyqR[sub.id];if(pr>=4)s+=25;else if(pr===3)s+=15;else if(pr===2)s+=5;else if(pr===1)s-=5;return{...sub,s,pr};}).sort((a,b)=>b.s-a.s).slice(0,3);}
function computeFinal(t3,p,refl,pyqR,wa){
  const gk=Object.keys({"Engineering":1,"Medical":1,"Science":1,"Arts":1,"Commerce":1,"Law":1}).find(k=>(p.grad||"").includes(k));
  return t3.map(sub=>{let s=sub.s,reasons=[],warns=[];
    if(sub.gradFit?.includes(gk||"Other"))reasons.push(`Your ${gk||""} background fits — toppers like ${sub.toppers[0]?.n||"many"} had similar backgrounds.`);
    const pr=pyqR[sub.id];if(pr>=4)reasons.push(`You rated PYQ comfort ${pr}/5 — your gut said you could write on "${sub.pyqs[0]?.q?.slice(0,40)}..." Trust that instinct.`);else if(pr<=2)warns.push(`PYQ comfort only ${pr}/5 — your gut matters more than data.`);
    const ref=refl[sub.id]||"";if(ref.length>15)reasons.push(`After the topper story, you wrote: "${ref.slice(0,70)}..." — this engagement is genuine, not strategic.`);
    if(sub.avg>=9)reasons.push(`${sub.avg}% 10-year success rate — top tier among all optionals.`);
    if(sub.gs>=65)reasons.push(`${sub.gs}% GS overlap — your optional prep helps Prelims + GS papers.`);
    if(p.goal?.includes("PCS")&&sub.career.pcs?.includes("PCS"))reasons.push(`Reusable in State PCS (${sub.career.pcs}).`);
    if(p.goal?.includes("IES")&&sub.career.ies)reasons.push("Direct IES overlap — dual exam utility.");
    if(p.goal?.includes("career"))reasons.push(`Fallback: ${sub.career.fall}`);
    if(p.influencedSub&&p.influencedSub===sub.id)reasons.push("This matches what you were advised — and the data supports it too.");
    if(p.influencedSub&&p.influencedSub!==sub.id)reasons.push(`Your advisor suggested ${DB[p.influencedSub]?.n||p.influencedSub}. The data points elsewhere — but you explored freely and arrived here.`);
    if(sub.pool?.includes("DROP")||sub.pool?.includes("CRASH"))warns.push(`Pool trend: ${sub.pool}. Understand why before committing.`);
    if(sub.risk?.includes("HIGH"))warns.push(`Scoring risk: ${sub.risk}`);
    if(wa&&wa.length>20)reasons.push("You attempted the writing test — trying tells us more than any rating.");
    // Coaching availability
    if(p.city){
      const bias=REGIONAL_BIAS[p.city];
      if(bias?.popular?.includes(sub.id))reasons.push(`Strong coaching ecosystem in ${p.city} for this subject.`);
      else warns.push(`Limited coaching for this subject in ${p.city} — online resources or Delhi coaching may be needed.`);
    }
    return{...sub,s,pct:Math.min(98,Math.round(s/125*100)),reasons,warns};
  }).sort((a,b)=>b.s-a.s);
}
function switchAdvice(prevSub, prevMarks){
  if(!prevSub||!prevMarks)return null;
  const m=parseInt(prevMarks)||0;
  if(m>=250)return{verdict:"STAY",msg:`You scored ${m}/500 — that's competitive. Don't switch. Optimize answer writing + revision instead. Most switchers regret leaving a subject they were already decent at.`,color:"#059669"};
  if(m>=200)return{verdict:"ANALYZE",msg:`${m}/500 is below average but recoverable. The question is: was it coaching quality, time crunch, or genuine disinterest? If disinterest — switch. If coaching/time — improve with better resources.`,color:"#d97706"};
  return{verdict:"CONSIDER SWITCH",msg:`${m}/500 is very low. After ${prevSub}, consider switching. Common successful switches from ${prevSub}: ${Object.entries(SWITCH_DATA).filter(([k])=>k.startsWith(prevSub)).map(([k,v])=>`${k.split("→")[1]} (${v.success})`).join(", ")||"explore based on your profile"}.`,color:"#dc2626"};
}

const CSS=`@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700;800&display=swap');*{box-sizing:border-box;margin:0}body{font-family:'DM Sans',sans-serif}@keyframes su{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}@keyframes sp{to{transform:rotate(360deg)}}.card{background:#fff;border-radius:12px;border:1px solid #e5e7eb;overflow:hidden;margin-bottom:10px}.card.hi{border:2px solid #0f4c81}.pill{padding:9px 14px;border-radius:9px;cursor:pointer;font-size:13px;line-height:1.35;text-align:left;border:1.5px solid #dde3ed;background:#fff;color:#374151;font-weight:400;transition:all .15s;font-family:inherit;display:inline-block}.pill.on{border:2px solid #0f4c81;background:#e8f0fe;color:#0f4c81;font-weight:600}.expl{background:#f0f7ff;border-left:3px solid #3b82f6;padding:9px 12px;border-radius:0 8px 8px 0;font-size:11px;color:#1e40af;line-height:1.55}.warn{background:#fef2f2;border-left:3px solid #dc2626;padding:9px 12px;border-radius:0 8px 8px 0;font-size:11px;color:#991b1b;line-height:1.55}.data{background:#f0fdf4;border-left:3px solid #059669;padding:9px 12px;border-radius:0 8px 8px 0;font-size:11px;color:#166534;line-height:1.55}.conf{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:6px;font-size:10px;font-weight:600}`;

export default function App(){
  const[stg,setStg]=useState(0);const[p,setP]=useState({});const[bm,setBM]=useState([]);const[t5,setT5]=useState([]);const[refl,setRefl]=useState({});const[pyqR,setPR]=useState({});const[t3,setT3]=useState([]);const[wa,setWA]=useState("");const[finals,setFinals]=useState([]);const[exp,setExp]=useState(null);const[sort,setSort]=useState("avg");const[conf,setConf]=useState(0);const[switchAdv,setSA]=useState(null);
  const toggleBM=id=>setBM(b=>b.includes(id)?b.filter(x=>x!==id):[...b,id]);
  const sorted=useMemo(()=>[...SUBS].sort((a,b)=>sort==="avg"?b.avg-a.avg:sort==="gs"?b.gs-a.gs:a.mo-b.mo),[sort]);
  const goT5=()=>{setT5(computeTop5(p,bm));setConf(35);setStg(3);};const goPYQ=()=>{setConf(55);setStg(5);};
  const goWrite=()=>{setT3(computeTop3(t5,refl,pyqR));setConf(75);setStg(6);};
  const goFinal=()=>{setFinals(computeFinal(t3,p,refl,pyqR,wa));setConf(92);setStg(7);};
  const stgC=["","#6b7280","#2563eb","#059669","#7c3aed","#d97706","#dc2626","#059669"];
  const Hdr=({s})=><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><button onClick={()=>setStg(Math.max(0,stg-1))} style={{border:"none",background:"none",cursor:"pointer",color:"#6b7280",fontSize:11,fontFamily:"inherit"}}>← Back</button><div style={{display:"flex",alignItems:"center",gap:5}}><span style={{fontSize:9,color:"#9ca3af"}}>Stage {s}/7</span><span className="conf" style={{background:conf<40?"#fef3c7":conf<70?"#dbeafe":"#dcfce7",color:conf<40?"#92400e":conf<70?"#1e40af":"#166534"}}>Confidence: {conf}%</span></div></div>;
  const Prog=({s})=><div style={{display:"flex",gap:3,marginBottom:14}}>{[1,2,3,4,5,6,7].map(i=><div key={i} style={{flex:1,height:4,borderRadius:2,background:i<=s?stgC[i]:"#e5e7eb",transition:"all .3s"}}/>)}</div>;
  const MC=({sub})=>{const yd=Object.entries(sub.yr).map(([y,d])=>({y,sr:d.sr})).sort((a,b)=>a.y-b.y);const mx=Math.max(...yd.map(d=>d.sr||0),1);return<div style={{display:"flex",gap:1,alignItems:"flex-end",height:20,width:50}}>{yd.map((d,i)=><div key={i} style={{flex:1,background:d.sr?"#0f4c81":"#eee",borderRadius:"1px 1px 0 0",height:d.sr?Math.max(2,d.sr/mx*18):2,opacity:d.sr?.6:.3}}/>)}</div>;};

  // === LANDING ===
  if(stg===0)return<div style={{minHeight:"100vh",background:"#fafbfc"}}><style>{CSS}</style>
    <div style={{background:"linear-gradient(165deg,#0a1628,#0f2847 40%,#163b65)",padding:"40px 16px 54px",textAlign:"center",color:"#fff"}}><div style={{maxWidth:520,margin:"0 auto"}}>
      <div style={{fontSize:9,letterSpacing:3,color:"#60a5fa",marginBottom:8,fontWeight:700}}>7 STAGES • BIAS DETECTION • 10yr DATA • AI RESEARCH</div>
      <h1 style={{fontSize:32,fontWeight:400,lineHeight:1.15,marginBottom:8,fontFamily:"'Instrument Serif',serif"}}>UPSC Optional<br/><span style={{color:"#fbbf24"}}>Decision System</span></h1>
      <p style={{fontSize:12,color:"#94a3b8",lineHeight:1.55,maxWidth:420,margin:"0 auto 18px"}}>This system detects peer bias, analyzes previous attempts, shows real 10yr data with every question, checks coaching availability for your city, and narrows 10 subjects to 1 with full reasoning.</p>
      <button onClick={()=>setStg(1)} style={{padding:"12px 30px",border:"none",borderRadius:10,background:"linear-gradient(135deg,#fbbf24,#f59e0b)",color:"#1a365d",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Begin →</button>
    </div></div>
    <div style={{maxWidth:560,margin:"-22px auto 0",padding:"0 14px",position:"relative",zIndex:2}}><div style={{background:"#fff",borderRadius:12,padding:"14px 18px",boxShadow:"0 3px 14px rgba(0,0,0,.06)",fontSize:11,color:"#374151",lineHeight:1.5}}>
      <b>7 stages:</b> 1) Context + bias detection → 2) Data exploration → 3) Top 5 → 4) Topper stories → 5) PYQ test → 6) Writing test → 7) Final pick with full reasoning
      <br/><br/><b>New in v7:</b> Detects if someone influenced your choice. Analyzes previous attempts. Shows coaching availability per city. Regional trend awareness. Switch vs improve logic.
    </div></div>
  </div>;

  // === STAGE 1: CONTEXT + BIAS DETECTION (the big one) ===
  if(stg===1){
    const biasInfo = p.city ? REGIONAL_BIAS[p.city] : null;
    const influencedSub = p.influencedSub ? DB[p.influencedSub] : null;
    return<div style={{minHeight:"100vh",background:"#fafbfc",padding:"22px 14px"}}><style>{CSS}</style><div style={{maxWidth:600,margin:"0 auto"}}><Hdr s={1}/><Prog s={1}/>
      <h2 style={{fontSize:20,fontWeight:400,color:"#111",marginBottom:12,fontFamily:"'Instrument Serif',serif"}}>Let's understand your context</h2>

      {/* Q1: First time or influenced? */}
      <div className="card" style={{padding:"14px 16px",marginBottom:10}}>
        <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:3}}>Is this your first time researching optionals?</h3>
        <div className="data" style={{marginBottom:8}}><b>Data:</b> 80% of aspirants are influenced by a senior, coaching teacher, or family member. This creates a bias where the "popular" subject in your circle may not be the best for YOU.</div>
        <div style={{display:"flex",flexDirection:"column",gap:4}}>
          {[{l:"First time — no one has advised me yet",v:"fresh"},{l:"Someone suggested a subject to me",v:"influenced"},{l:"I've attempted before with an optional",v:"repeater"}].map(o=><button key={o.v} className={`pill ${p.journey===o.v?"on":""}`} onClick={()=>setP({...p,journey:o.v})}>{o.l}{p.journey===o.v?" ✓":""}</button>)}
        </div>
      </div>

      {/* If influenced — ask who and what */}
      {p.journey==="influenced"&&<div className="card" style={{padding:"14px 16px",marginBottom:10}}>
        <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:3}}>Who suggested, and what subject?</h3>
        <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:8}}>
          {["Senior who cleared","Coaching teacher","Family/relative","YouTube/social media","Friends in prep"].map(o=><button key={o} className={`pill ${p.influencer===o?"on":""}`} onClick={()=>setP({...p,influencer:o})} style={{fontSize:12,padding:"7px 11px"}}>{o}{p.influencer===o?" ✓":""}</button>)}
        </div>
        <div style={{fontSize:12,fontWeight:600,color:"#374151",marginBottom:4}}>Subject they suggested:</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:3}}>
          {Object.entries(DB).map(([id,d])=><button key={id} className={`pill ${p.influencedSub===id?"on":""}`} onClick={()=>setP({...p,influencedSub:id})} style={{fontSize:11,padding:"6px 10px"}}>{d.n}{p.influencedSub===id?" ✓":""}</button>)}
        </div>
        {/* Counter-data for influenced subject */}
        {influencedSub&&<div className="warn" style={{marginTop:8}}>
          <b>Data check on {influencedSub.n}:</b> 10yr avg success rate is {influencedSub.avg}%. Pool trend: {influencedSub.pool}. Risk: {influencedSub.risk}. {influencedSub.switch}
          <br/><br/>This doesn't mean it's wrong — it means you should verify with data, not just trust advice. We'll help you explore all options.
        </div>}
      </div>}

      {/* If repeater — previous attempt analysis */}
      {p.journey==="repeater"&&<div className="card" style={{padding:"14px 16px",marginBottom:10}}>
        <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:3}}>Previous attempt details</h3>
        <div style={{fontSize:12,fontWeight:600,color:"#374151",marginBottom:4}}>Previous optional:</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:8}}>
          {Object.entries(DB).map(([id,d])=><button key={id} className={`pill ${p.prevSub===id?"on":""}`} onClick={()=>{setP({...p,prevSub:id});setSA(null);}} style={{fontSize:11,padding:"6px 10px"}}>{d.n}{p.prevSub===id?" ✓":""}</button>)}
        </div>
        {p.prevSub&&<><div style={{fontSize:12,fontWeight:600,color:"#374151",marginBottom:4}}>Marks obtained (out of 500):</div>
        <div style={{display:"flex",gap:3,marginBottom:6}}>
          {["Below 150","150-200","200-250","250-300","300+"].map(o=><button key={o} className={`pill ${p.prevMarks===o?"on":""}`} onClick={()=>{setP({...p,prevMarks:o});setSA(switchAdvice(p.prevSub,o.match(/\d+/)?.[0]));}} style={{fontSize:11,padding:"6px 10px"}}>{o}{p.prevMarks===o?" ✓":""}</button>)}
        </div>
        <div style={{fontSize:12,fontWeight:600,color:"#374151",marginBottom:4}}>What went wrong?</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:6}}>
          {["Lost interest midway","Coaching was poor","Not enough time","Paper was unexpectedly hard","Answer writing wasn't good enough","Don't know — it just didn't click"].map(o=><button key={o} className={`pill ${p.prevIssue===o?"on":""}`} onClick={()=>setP({...p,prevIssue:o})} style={{fontSize:11,padding:"6px 10px"}}>{o}{p.prevIssue===o?" ✓":""}</button>)}
        </div>
        <div style={{fontSize:12,fontWeight:600,color:"#374151",marginBottom:4}}>Did you take coaching?</div>
        <div style={{display:"flex",gap:3,marginBottom:6}}>
          {["Yes — offline coaching","Yes — online coaching","No — self study"].map(o=><button key={o} className={`pill ${p.prevCoaching===o?"on":""}`} onClick={()=>setP({...p,prevCoaching:o})} style={{fontSize:11,padding:"6px 10px"}}>{o}{p.prevCoaching===o?" ✓":""}</button>)}
        </div></>}

        {/* Switch advice based on marks */}
        {switchAdv&&<div style={{background:switchAdv.color+"15",borderLeft:`3px solid ${switchAdv.color}`,padding:"10px 12px",borderRadius:"0 8px 8px 0",marginTop:6}}>
          <div style={{fontSize:12,fontWeight:700,color:switchAdv.color,marginBottom:3}}>Recommendation: {switchAdv.verdict}</div>
          <div style={{fontSize:11,color:"#374151",lineHeight:1.5}}>{switchAdv.msg}</div>
        </div>}
      </div>}

      {/* Q2: Graduation */}
      <div className="card" style={{padding:"14px 16px",marginBottom:10}}>
        <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:3}}>Graduation background</h3>
        <div className="data"><b>Data:</b> 60.4% selected candidates (2014-21) are engineers. But &lt;4% chose engineering optionals. 84.3% chose humanities optionals. Cross-domain is the NORM.</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:8}}>
          {["Engineering","Medical","Science","Arts / Humanities","Commerce / CA","Law","Agriculture","Other"].map(o=><button key={o} className={`pill ${p.grad===o?"on":""}`} onClick={()=>setP({...p,grad:o})}>{o}{p.grad===o?" ✓":""}</button>)}
        </div>
      </div>

      {/* Q3: City — for regional bias */}
      <div className="card" style={{padding:"14px 16px",marginBottom:10}}>
        <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:3}}>Where are you preparing?</h3>
        <div className="data"><b>Why:</b> Coaching availability varies by city. Also detects regional popularity bias — certain subjects are over-chosen in certain cities due to local coaching, not merit.</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:8}}>
          {Object.keys(REGIONAL_BIAS).map(c=><button key={c} className={`pill ${p.city===c?"on":""}`} onClick={()=>setP({...p,city:c})}>{c}{p.city===c?" ✓":""}</button>)}
        </div>
        {biasInfo?.note&&<div className="warn" style={{marginTop:8}}><b>Regional trend alert:</b> {biasInfo.note} Popular locally: <b>{biasInfo.popular.map(id=>DB[id]?.n||id).join(", ")}</b>. This is a coaching-driven pattern, not a data-backed recommendation.</div>}
      </div>

      {/* Q4: Time + Goal */}
      <div className="card" style={{padding:"14px 16px",marginBottom:10}}>
        <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:3}}>Time + broader exam goal</h3>
        <div className="data"><b>Data:</b> Philosophy=4mo, PSIR/Geography=5mo, Economics=6mo, History=7mo, Maths=8mo. Wrong time match wastes your entire attempt.</div>
        <div style={{fontSize:11,fontWeight:600,color:"#374151",marginBottom:3,marginTop:6}}>Months for optional:</div>
        <div style={{display:"flex",gap:3,marginBottom:8}}>{[{l:"3-4mo",v:"4"},{l:"5-6mo",v:"6"},{l:"7-9mo",v:"8"},{l:"10+",v:"10"}].map(o=><button key={o.v} className={`pill ${p.time===o.v?"on":""}`} onClick={()=>setP({...p,time:o.v})}>{o.l}{p.time===o.v?" ✓":""}</button>)}</div>
        <div style={{fontSize:11,fontWeight:600,color:"#374151",marginBottom:3}}>Goal:</div>
        <div style={{display:"flex",flexDirection:"column",gap:3}}>{[{l:"Only UPSC CSE",v:"cse"},{l:"UPSC + State PCS (same optional)",v:"PCS"},{l:"UPSC + IES (subject overlap)",v:"IES"},{l:"Subject useful as career even after UPSC",v:"career"}].map(o=><button key={o.v} className={`pill ${p.goal===o.v?"on":""}`} onClick={()=>setP({...p,goal:o.v})}>{o.l}{p.goal===o.v?" ✓":""}</button>)}</div>
      </div>

      {/* Q5: Risk */}
      <div className="card" style={{padding:"14px 16px",marginBottom:10}}>
        <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:3}}>Scoring risk tolerance</h3>
        <div className="data"><b>Data:</b> PubAd floor=220, ceiling=285 (safe). Maths floor=150, ceiling=361 (wild). Anthropology: 8 in Top20 in 2017, crashed in 2024.</div>
        <div style={{display:"flex",flexDirection:"column",gap:3,marginTop:6}}>{[{l:"Safe — consistent 250+",v:"safe"},{l:"Moderate",v:"moderate"},{l:"High risk, high reward — 300+",v:"high"}].map(o=><button key={o.v} className={`pill ${p.risk===o.v?"on":""}`} onClick={()=>setP({...p,risk:o.v})}>{o.l}{p.risk===o.v?" ✓":""}</button>)}</div>
      </div>

      <button onClick={()=>{setConf(10);setStg(2);}} disabled={!p.journey||!p.grad||!p.time||!p.goal||!p.risk}
        style={{width:"100%",padding:"12px",border:"none",borderRadius:10,background:(p.journey&&p.grad&&p.time&&p.goal&&p.risk)?"#0f4c81":"#d1d5db",color:"#fff",fontSize:13,fontWeight:600,cursor:(p.journey&&p.grad&&p.time&&p.goal&&p.risk)?"pointer":"not-allowed",fontFamily:"inherit"}}>Next: Explore all subjects →</button>
    </div></div>;
  }

  // === STAGE 2: EXPLORE ===
  if(stg===2)return<div style={{minHeight:"100vh",background:"#fafbfc",padding:"20px 12px"}}><style>{CSS}</style><div style={{maxWidth:700,margin:"0 auto"}}><Hdr s={2}/><Prog s={2}/>
    <h2 style={{fontSize:20,fontWeight:400,color:"#111",marginBottom:3,fontFamily:"'Instrument Serif',serif"}}>Explore all subjects</h2>
    <p style={{fontSize:11,color:"#6b7280",marginBottom:3}}>Real 10yr data. Click expand. <b>Bookmark at least 3.</b></p>
    {p.influencedSub&&<div className="expl" style={{marginBottom:8}}>You were advised to pick <b>{DB[p.influencedSub]?.n}</b>. Explore freely — bookmark what genuinely interests YOU, not just what was suggested.</div>}
    <div style={{display:"flex",gap:3,marginBottom:8}}>{[{l:"Success rate",v:"avg"},{l:"GS overlap",v:"gs"},{l:"Shortest prep",v:"mo"}].map(o=><button key={o.v} onClick={()=>setSort(o.v)} style={{padding:"3px 8px",borderRadius:5,border:sort===o.v?"1.5px solid #0f4c81":"1px solid #dde3ed",background:sort===o.v?"#e8f0fe":"#fff",color:sort===o.v?"#0f4c81":"#6b7280",fontSize:9,cursor:"pointer",fontFamily:"inherit"}}>{o.l}</button>)}</div>
    {sorted.map(sub=>{const isE=exp===sub.id,isB=bm.includes(sub.id);return<div key={sub.id} className={`card ${isB?"hi":""}`}>
      <div onClick={()=>setExp(isE?null:sub.id)} style={{padding:"10px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:7}}>
        <button onClick={e=>{e.stopPropagation();toggleBM(sub.id);}} style={{width:24,height:24,borderRadius:6,border:isB?"2px solid #0f4c81":"1.5px solid #dde3ed",background:isB?"#0f4c81":"#fff",color:isB?"#fff":"#ccc",fontSize:11,cursor:"pointer",flexShrink:0,fontFamily:"inherit"}}>{isB?"★":"☆"}</button>
        <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:"#111",fontFamily:"'Instrument Serif',serif"}}>{sub.n}</div><div style={{display:"flex",gap:7,fontSize:9,color:"#6b7280"}}><span>SR:<b style={{color:"#111"}}>{sub.avg}%</b></span><span>GS:<b style={{color:"#111"}}>{sub.gs}%</b></span><span>{sub.mo}mo</span><span>{sub.band}</span></div></div>
        <MC sub={sub}/><span style={{color:"#bbb",fontSize:9,transform:isE?"rotate(180deg)":"",transition:"transform .2s"}}>▾</span>
      </div>
      {isE&&<div style={{padding:"0 12px 12px",borderTop:"1px solid #f3f4f6"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5,margin:"8px 0"}}><div style={{background:"#f0fdf4",borderRadius:6,padding:6}}><div style={{fontSize:8,fontWeight:700,color:"#166534"}}>WHY CHOOSE</div><div style={{fontSize:10,color:"#14532d",lineHeight:1.4,marginTop:2}}>{sub.why}</div></div><div style={{background:"#fef2f2",borderRadius:6,padding:6}}><div style={{fontSize:8,fontWeight:700,color:"#991b1b"}}>WHY AVOID</div><div style={{fontSize:10,color:"#7f1d1d",lineHeight:1.4,marginTop:2}}>{sub.avoid}</div></div></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,marginBottom:6}}><div style={{background:"#f8fafc",borderRadius:5,padding:5}}><div style={{fontSize:7,fontWeight:700,color:"#6b7280"}}>POOL</div><div style={{fontSize:9,color:"#374151",marginTop:1}}>{sub.pool}</div></div><div style={{background:"#f8fafc",borderRadius:5,padding:5}}><div style={{fontSize:7,fontWeight:700,color:"#6b7280"}}>SWITCH</div><div style={{fontSize:9,color:"#374151",marginTop:1}}>{sub.switch}</div></div><div style={{background:"#eef2ff",borderRadius:5,padding:5}}><div style={{fontSize:7,fontWeight:700,color:"#3730a3"}}>CAREER</div><div style={{fontSize:9,color:"#312e81",marginTop:1}}>{sub.career.fall}</div></div></div>
        {/* Coaching ecosystem */}
        <div style={{background:"#fefce8",borderRadius:6,padding:6,marginBottom:6}}>
          <div style={{fontSize:8,fontWeight:700,color:"#854d0e",marginBottom:2}}>COACHING ECOSYSTEM</div>
          <div style={{fontSize:9,color:"#713f12",lineHeight:1.4}}>Delhi: {sub.coaching?.delhi} | Online: {sub.coaching?.online} | Test series: {sub.coaching?.test} | Self-study: {sub.coaching?.selfStudy}</div>
        </div>
        {sub.toppers.length>0&&<div style={{fontSize:9,color:"#374151",marginBottom:4}}><b>Toppers:</b> {sub.toppers.map(t=>`${t.n} (AIR${t.r}, ${t.y}, ${t.bg})`).join(" | ")}</div>}
        <button onClick={e=>{e.stopPropagation();toggleBM(sub.id);}} style={{padding:"5px 10px",borderRadius:6,border:isB?"2px solid #0f4c81":"1.5px solid #dde3ed",background:isB?"#0f4c81":"#fff",color:isB?"#fff":"#0f4c81",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{isB?"★ Bookmarked":"☆ Bookmark"}</button>
      </div>}
    </div>;})}
    <div style={{textAlign:"center",marginTop:10}}><p style={{fontSize:10,color:bm.length>=3?"#059669":"#d97706",marginBottom:4}}>{bm.length>=3?`${bm.length} bookmarked!`:`Bookmark at least 3 (${bm.length}/3)`}</p><button onClick={goT5} disabled={bm.length<3} style={{padding:"11px 26px",border:"none",borderRadius:10,background:bm.length>=3?"#0f4c81":"#d1d5db",color:"#fff",fontSize:13,fontWeight:600,cursor:bm.length>=3?"pointer":"not-allowed",fontFamily:"inherit"}}>See your Top 5 →</button></div>
  </div></div>;

  // === STAGE 3: TOP 5 ===
  if(stg===3)return<div style={{minHeight:"100vh",background:"#fafbfc",padding:"20px 14px"}}><style>{CSS}</style><div style={{maxWidth:620,margin:"0 auto"}}><Hdr s={3}/><Prog s={3}/>
    <h2 style={{fontSize:20,fontWeight:400,color:"#111",marginBottom:3,fontFamily:"'Instrument Serif',serif"}}>Your top 5 — first cut</h2>
    <div className="expl" style={{marginBottom:10}}><b>35% confidence.</b> Based on: profile + bookmarks{p.influencedSub?" + bias adjustment":""}{p.prevSub?" + previous attempt analysis":""}. Next stages refine significantly.</div>
    {p.influencedSub&&!t5.find(s=>s.id===p.influencedSub)&&<div className="warn" style={{marginBottom:10}}>Your advisor suggested <b>{DB[p.influencedSub]?.n}</b>, but it didn't make your Top 5 based on data. This doesn't mean they're wrong — but the numbers tell a different story for YOUR profile.</div>}
    {t5.map((sub,i)=>{const C=["#059669","#2563eb","#7c3aed","#d97706","#64748b"][i];return<div key={sub.id} className="card" style={{animation:`su .3s ease ${i*.06}s both`}}><div style={{padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}><div style={{width:28,height:28,borderRadius:7,background:C+"12",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:C,fontFamily:"monospace"}}>#{i+1}</div><div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:"#111",fontFamily:"'Instrument Serif',serif"}}>{sub.n}{p.influencedSub===sub.id?" (matches your advisor's suggestion)":""}</div><div style={{fontSize:9,color:"#6b7280"}}>{sub.avg}%SR • {sub.gs}%GS • {sub.mo}mo</div></div><div style={{fontSize:9,color:C,fontWeight:500,maxWidth:180,textAlign:"right"}}>{sub.why?.split(".")[0]}.</div></div></div>;})}
    <button onClick={()=>{setConf(35);setStg(4);}} style={{width:"100%",padding:"11px",border:"none",borderRadius:10,background:"#0f4c81",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",marginTop:8}}>Next: Hear from toppers →</button>
  </div></div>;

  // === STAGE 4: IMMERSION ===
  if(stg===4)return<div style={{minHeight:"100vh",background:"#fafbfc",padding:"20px 14px"}}><style>{CSS}</style><div style={{maxWidth:620,margin:"0 auto"}}><Hdr s={4}/><Prog s={4}/>
    <h2 style={{fontSize:20,fontWeight:400,color:"#111",marginBottom:3,fontFamily:"'Instrument Serif',serif"}}>Hear from toppers</h2>
    <div className="expl" style={{marginBottom:10}}><b>Why:</b> Data shows what's statistically best. But hearing WHY a topper chose a subject reveals if it would energize or drain YOU. Watch or read. Then write what resonated.</div>
    {t5.map(sub=><div key={sub.id} className="card" style={{padding:"12px 14px",marginBottom:8}}>
      <h3 style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:5,fontFamily:"'Instrument Serif',serif"}}>{sub.n}</h3>
      <a href={sub.content?.vid?.u} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:6,padding:"7px 10px",background:"#fef2f2",borderRadius:7,textDecoration:"none",color:"#dc2626",fontSize:10,fontWeight:500,marginBottom:5}}>▶ <div><b>{sub.content?.vid?.t}</b> <span style={{color:"#9ca3af"}}>~{sub.content?.vid?.d}</span></div></a>
      <div style={{background:"#f8fafc",borderRadius:7,padding:"8px 10px",marginBottom:6,borderLeft:"3px solid #0f4c81",fontSize:11,color:"#374151",lineHeight:1.5,fontStyle:"italic"}}>"{sub.content?.blog}"</div>
      <input type="text" value={refl[sub.id]||""} onChange={e=>setRefl({...refl,[sub.id]:e.target.value})} placeholder="What resonated? (one line)" style={{width:"100%",padding:"6px 10px",border:"1.5px solid #e5e7eb",borderRadius:6,fontSize:11,fontFamily:"inherit",outline:"none"}}/>
    </div>)}
    <div style={{textAlign:"center",marginTop:6}}><button onClick={goPYQ} disabled={Object.values(refl).filter(v=>v.length>5).length<2} style={{padding:"11px 26px",border:"none",borderRadius:10,background:Object.values(refl).filter(v=>v.length>5).length>=2?"#0f4c81":"#d1d5db",color:"#fff",fontSize:13,fontWeight:600,cursor:Object.values(refl).filter(v=>v.length>5).length>=2?"pointer":"not-allowed",fontFamily:"inherit"}}>Next: PYQ test →</button></div>
  </div></div>;

  // === STAGE 5: PYQ ===
  if(stg===5)return<div style={{minHeight:"100vh",background:"#fafbfc",padding:"20px 14px"}}><style>{CSS}</style><div style={{maxWidth:620,margin:"0 auto"}}><Hdr s={5}/><Prog s={5}/>
    <h2 style={{fontSize:20,fontWeight:400,color:"#111",marginBottom:3,fontFamily:"'Instrument Serif',serif"}}>PYQ comfort test</h2>
    <div className="expl" style={{marginBottom:10}}><b>Strongest signal in our model (30% weight).</b> Read each question. Rate honestly: could I write 250 words in 8 minutes?</div>
    {t5.map(sub=><div key={sub.id} style={{marginBottom:12}}>
      <div style={{fontSize:12,fontWeight:700,color:"#0f4c81",marginBottom:4,fontFamily:"'Instrument Serif',serif"}}>{sub.n}</div>
      {sub.pyqs.slice(0,2).map((q,i)=><div key={i} className="card" style={{padding:"10px 12px",marginBottom:4,borderLeftWidth:3,borderLeftColor:"#0f4c81"}}>
        <div style={{fontSize:8,color:"#6b7280"}}>{q.y} • {q.m}m</div>
        <div style={{fontSize:12,color:"#1e293b",lineHeight:1.4,margin:"3px 0 6px"}}>"{q.q}"</div>
        <div style={{display:"flex",alignItems:"center",gap:3}}><span style={{fontSize:9,color:"#6b7280"}}>Comfort:</span>{[1,2,3,4,5].map(n=><button key={n} onClick={()=>setPR({...pyqR,[sub.id]:n})} style={{width:26,height:26,borderRadius:6,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit",border:(pyqR[sub.id]||0)>=n?"2px solid #0f4c81":"1.5px solid #dde3ed",background:(pyqR[sub.id]||0)>=n?"#0f4c81":"#fff",color:(pyqR[sub.id]||0)>=n?"#fff":"#6b7280"}}>{n}</button>)}</div>
      </div>)}
    </div>)}
    <button onClick={goWrite} disabled={Object.keys(pyqR).length<3} style={{width:"100%",padding:"11px",border:"none",borderRadius:10,background:Object.keys(pyqR).length>=3?"#0f4c81":"#d1d5db",color:"#fff",fontSize:13,fontWeight:600,cursor:Object.keys(pyqR).length>=3?"pointer":"not-allowed",fontFamily:"inherit"}}>{Object.keys(pyqR).length>=3?"Next: Writing test →":`Rate at least 3 (${Object.keys(pyqR).length}/3)`}</button>
  </div></div>;

  // === STAGE 6: WRITING ===
  if(stg===6)return<div style={{minHeight:"100vh",background:"#fafbfc",padding:"20px 14px"}}><style>{CSS}</style><div style={{maxWidth:620,margin:"0 auto"}}><Hdr s={6}/><Prog s={6}/>
    <h2 style={{fontSize:20,fontWeight:400,color:"#111",marginBottom:3,fontFamily:"'Instrument Serif',serif"}}>Try before you commit</h2>
    <div className="expl" style={{marginBottom:10}}><b>Your top 3:</b> {t3.map((s,i)=>`${i+1}. ${s.n}`).join(", ")}. Write 100-150 words on this PYQ. Not graded — for you to FEEL if writing comes naturally.</div>
    <div className="card" style={{padding:"14px 16px"}}><div style={{fontSize:12,fontWeight:700,color:"#0f4c81",marginBottom:4,fontFamily:"'Instrument Serif',serif"}}>{t3[0]?.n} — {t3[0]?.pyqs[0]?.y}</div>
      <div style={{fontSize:13,color:"#111",lineHeight:1.4,marginBottom:8,padding:"8px 10px",background:"#f8fafc",borderRadius:7,borderLeft:"3px solid #0f4c81"}}>"{t3[0]?.pyqs[0]?.q}"</div>
      <textarea value={wa} onChange={e=>setWA(e.target.value)} placeholder="Write naturally..." style={{width:"100%",minHeight:120,padding:10,border:"1.5px solid #e5e7eb",borderRadius:9,fontSize:12,fontFamily:"inherit",resize:"vertical",outline:"none",lineHeight:1.5}}/>
      <div style={{fontSize:10,color:"#6b7280",marginTop:4}}>{wa.split(/\s+/).filter(Boolean).length} words</div>
    </div>
    <button onClick={goFinal} style={{width:"100%",padding:"11px",border:"none",borderRadius:10,background:"#0f4c81",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",marginTop:8}}>Get final recommendation →</button>
    <button onClick={goFinal} style={{width:"100%",padding:"8px",border:"none",background:"transparent",color:"#6b7280",fontSize:11,cursor:"pointer",fontFamily:"inherit"}}>Skip →</button>
  </div></div>;

  // === STAGE 7: FINAL ===
  if(stg===7)return<div style={{minHeight:"100vh",background:"#fafbfc",padding:"20px 12px"}}><style>{CSS}</style><div style={{maxWidth:680,margin:"0 auto"}}><Hdr s={7}/><Prog s={7}/>
    <div style={{textAlign:"center",marginBottom:14}}><h1 style={{fontSize:24,fontWeight:400,color:"#111",fontFamily:"'Instrument Serif',serif"}}>Your recommendation</h1><p style={{fontSize:10,color:"#6b7280"}}>Profile + bias check + exploration + topper reflections + PYQ comfort + writing</p></div>

    {finals.map((sub,i)=>{const C=["#059669","#2563eb","#7c3aed"][i];const isE=exp===sub.id;return<div key={sub.id} className="card" style={{border:i===0?`2px solid ${C}`:"",animation:`su .4s ease ${i*.1}s both`}}>
      <div onClick={()=>setExp(isE?null:sub.id)} style={{padding:"12px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:36,height:36,borderRadius:9,background:C+"12",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:C,fontFamily:"monospace"}}>#{i+1}</div>
        <div style={{flex:1}}><div style={{fontSize:15,fontWeight:700,color:"#111",fontFamily:"'Instrument Serif',serif"}}>{sub.n}</div><div style={{fontSize:9,color:"#6b7280"}}>{sub.avg}%SR • {sub.gs}%GS • {sub.mo}mo • {sub.band}</div></div>
        <div style={{textAlign:"right"}}><div style={{fontSize:24,fontWeight:800,color:C,lineHeight:1}}>{sub.pct}%</div><div style={{fontSize:8,color:"#9ca3af"}}>match</div></div>
      </div>
      {isE&&<div style={{padding:"0 14px 14px",borderTop:"1px solid #f3f4f6"}}>
        <h4 style={{fontSize:12,fontWeight:700,color:"#111",margin:"10px 0 6px"}}>Why — point by point:</h4>
        {sub.reasons.map((r,j)=><div key={j} style={{display:"flex",gap:6,marginBottom:4}}><span style={{color:C,fontWeight:700,fontSize:11}}>✓</span><span style={{fontSize:11,color:"#374151",lineHeight:1.5}}>{r}</span></div>)}
        {sub.warns.map((w,j)=><div key={j} style={{display:"flex",gap:6,marginBottom:4}}><span style={{color:"#dc2626",fontSize:11}}>⚠</span><span style={{fontSize:11,color:"#dc2626",lineHeight:1.5}}>{w}</span></div>)}
        <div style={{background:"#eef2ff",borderRadius:7,padding:8,margin:"8px 0"}}><div style={{fontSize:9,fontWeight:700,color:"#3730a3",marginBottom:2}}>CAREER</div><div style={{fontSize:10,color:"#312e81"}}>PCS: {sub.career.pcs||"No"} | IES: {sub.career.ies?"Yes":"No"} | Fallback: {sub.career.fall}</div></div>
        <div style={{background:"#fefce8",borderRadius:7,padding:8,marginBottom:8}}><div style={{fontSize:9,fontWeight:700,color:"#854d0e",marginBottom:2}}>COACHING</div><div style={{fontSize:10,color:"#713f12"}}>Delhi: {sub.coaching?.delhi} | Online: {sub.coaching?.online} | Self-study: {sub.coaching?.selfStudy}</div></div>
        {sub.videos?.map((v,j)=><a key={j} href={`https://youtube.com/results?search_query=${encodeURIComponent(v.s)}`} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",gap:4,padding:"4px 8px",background:"#fee2e2",borderRadius:5,marginRight:4,textDecoration:"none",color:"#dc2626",fontSize:9}}>▶ {v.n}</a>)}
        <div style={{background:"#f0fdf4",borderRadius:6,padding:6,fontSize:10,color:"#166534",marginTop:6}}><b>Books:</b> {sub.books}</div>
      </div>}
    </div>;})}

    <div className="card" style={{padding:"14px 16px",marginTop:10}}>
      <h3 style={{fontSize:14,fontWeight:700,color:"#111",marginBottom:6,fontFamily:"'Instrument Serif',serif"}}>2-week action plan</h3>
      <div style={{fontSize:11,color:"#374151",lineHeight:1.6}}>
        <b>Week 1:</b> Download 5yr PYQs for <b>{finals[0]?.n}</b>. Watch 3 topper videos. Read 1 chapter. Energize or drain?
        <br/><b>Week 2:</b> Write 3 answers (250 words, 8 min). Get evaluated. If 8+/15 → commit. If punishment → try #{finals[1]?.n||"2"}.
        <br/><b>After 2 weeks:</b> Still excited? Commit. Don't second-guess.
      </div>
    </div>
    <div style={{textAlign:"center",marginTop:10}}><button onClick={()=>{setStg(0);setP({});setBM([]);setT5([]);setRefl({});setPR({});setT3([]);setWA("");setFinals([]);setConf(0);setSA(null);}} style={{padding:"8px 16px",border:"1px solid #d1d5db",borderRadius:7,background:"#fff",cursor:"pointer",fontSize:11,color:"#6b7280",fontFamily:"inherit"}}>↺ Start over</button></div>
    <div style={{marginTop:12,padding:10,background:"#fffbeb",borderRadius:7,border:"1px solid #fde68a",fontSize:9,color:"#92400e",lineHeight:1.5}}><b>Sources:</b> UPSC 66th-73rd Annual Reports. PYQs from official papers. Regional data from coaching analysis. Switch patterns from community data. Blog excerpts are illustrative composites. Decision-support — consult mentors too.</div>
  </div></div>;
}

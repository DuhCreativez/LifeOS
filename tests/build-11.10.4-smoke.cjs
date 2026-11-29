// node tests/build-11.5-smoke.cjs
const fs=require('node:fs'),cp=require('node:child_process');
const assert=(v,m)=>{if(!v)throw Error(m)},equal=(a,b,m)=>assert(JSON.stringify(a)===JSON.stringify(b),m);
function boot(html,legacy,movement){
 const root={};Function("globalThis",legacy)(root);if(movement)Function("globalThis",movement)(root);
 const all=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean);all.forEach(s=>Function(s));
 const code=all[0],i=code.indexOf("document.addEventListener('submit',");assert(i>0,"test boundary");
 const nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){}},localStorage={getItem(){return null},setItem(){}};
 const api=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nreturn {state,storageOK,exerciseCatalog,filterExercises,generateRoutine,addExerciseToDraft,finishWorkout,validate,upgrade,fresh,routineItems,makeRoutineDraft,validateRoutineData,pgProfile,pgRecords,bpMatches,workoutSet,totals,recommend,billInfo,checkExpenseFunds,bpRestricted,spendingRange:typeof spendingRange==='function'?spendingRange:null,spendingTotals:typeof spendingTotals==='function'?spendingTotals:null,expenses, movementDetails:typeof movementDetails==='function'?movementDetails:null,setState:s=>{state=s}};")(root,document,window,localStorage);return {root,api};
}
function run(before,after,legacy,movement,worker){
 const a=boot(before,legacy,null),b=boot(after,legacy,movement),o=a.api,n=b.api,base=a.root.LIFEOS_EXERCISES;
 assert(o.storageOK&&n.storageOK,"fresh state validation");equal(base.length,889,"legacy count");equal(n.exerciseCatalog().length,1008,"catalog count");equal(n.exerciseCatalog().slice(0,889),base,"legacy records unchanged");assert(new Set(n.exerciseCatalog().map(x=>x.id)).size===1008,"unique IDs");
 const p=b.root.LIFEOS_MOVEMENT_CATALOG;assert(p.pilot.every(x=>x.movement.generatorEligible===false),"generator gate");
 for(const broken of [[p.pilot[0],p.pilot[0]],[{...p.pilot[0],movement:{...p.pilot[0].movement,generatorEligible:true}}]]){let rejected=false;try{p.validate(broken,base)}catch(e){rejected=true}assert(rejected,"invalid metadata rejected")}
 const f={q:"bench press",category:"strength",equipment:"",muscle:"",level:"",custom:false};equal(o.filterExercises(o.exerciseCatalog(),f),n.filterExercises(n.exerciseCatalog(),f),"legacy search");
 assert(n.filterExercises(n.exerciseCatalog(),{q:"tandem stance"}).some(x=>x.id==="movement:supported-tandem-stand"),"alias search");
 const custom={id:"custom:test",name:"Seated hip march",category:"strength",equipment:"body only",primary:[],secondary:[],level:"custom"};assert(p.merge(base,[custom]).length===1009,"custom collision preserves IDs");
 const gen={objective:"mixed",minutes:"30",level:"beginner",equipment:"",muscle:"",exclude:""};equal(o.generateRoutine(gen,o.exerciseCatalog(),()=>.25),n.generateRoutine(gen,n.exerciseCatalog(),()=>.25),"generator parity");
 const s=n.upgrade(n.fresh()),bench=base.find(x=>x.category==="strength"&&/bench press/i.test(x.name));assert(bench,"bench exercise");
 let x=n.addExerciseToDraft(s,bench);x.sets[0].reps=8;x.sets[0].weight=135;assert(n.workoutSet(x,x.sets[0],0).includes("Load"),"weight UI");n.finishWorkout(s);n.validate(s);assert(s.health.length===1&&s.health[0].exercises[0].sets[0].weight===135,"lift saved");
 const r={id:"routine-test",name:"Test routine",items:[{exerciseId:bench.id,sets:3,reps:8}]};s.routines=[r];n.validateRoutineData(s);r.items[0].reps=10;n.validateRoutineData(s);assert(n.makeRoutineDraft(r,s).exercises[0].plan.reps===10,"routine reuse");
 let y=n.addExerciseToDraft(s,p.pilot[0]);y.sets[0].duration=2;assert(y.mode==="timed","timed log");n.finishWorkout(s);n.validate(s);
 const restored=JSON.parse(JSON.stringify(s));n.validate(n.upgrade(restored));assert(restored.health.length===2,"backup roundtrip");
 const oldState=o.upgrade(o.fresh());oldState.routines=[{id:"legacy-routine",name:"Legacy",items:[{exerciseId:bench.id,sets:2,reps:6}]}];o.validate(oldState);n.validate(n.upgrade(JSON.parse(JSON.stringify(oldState))));
 assert(n.bpMatches(p.pilot[0],{type:"exercise",target:p.pilot[0].id}),"restriction matching");equal(n.totals(s),o.totals(s),"financial totals parity");
 assert(worker.includes('"./movements.js"')&&worker.includes("11.10.4"),"offline asset revision");Function(worker);
 return ["syntax","legacy data/IDs","pilot validation","search/aliases","custom IDs","generator parity","strength logging","routine edit/reuse","timed logging","backup roundtrip and legacy routine","restriction ID","financial parity","offline asset"];
}

function check112(before,after,legacy,movement,worker){
 const a=boot(before,legacy,null),b=boot(after,legacy,movement),o=a.api,n=b.api,cat=n.exerciseCatalog(),p=b.root.LIFEOS_MOVEMENT_CATALOG;
 const forms=cat.filter(x=>x.movement?.kind==='form');
 equal(forms.map(x=>x.movement.sequence.length),[10,24,6,16],"ordered sequences");
 for(const f of forms){assert(f.movement.sequence.every(id=>cat.some(x=>x.id===id&&x.movement.kind==='movement')),"valid form references");assert(n.movementDetails(f).includes(f.movement.sequence.length+" steps"),"form display");}
 equal(n.filterExercises(cat,{q:"",discipline:"Tai Chi"}).length,24,"discipline filter");assert(n.filterExercises(cat,{q:"Baduajin"}).some(x=>x.id==="movement:bad-form"),"Baduajin alias");
 const st=n.upgrade(n.fresh()),acc=st.accounts[0].id,g=st.categories.find(x=>x.name==="Groceries").id,bud=st.budgets.find(x=>x.name==="Groceries").id;
 const rent=st.budgets.find(x=>x.name==="Rent");Object.assign(rent,{cadence:"bill",target:10000,start:"2026-11-01",frequency:"monthly",dueDay:1,scheduleId:"test-schedule"});
 const rc=st.categories.find(x=>x.name==="Rent").id;
 st.ledger=[{id:"opening-test",type:"opening",account:acc,amount:100000,date:"2026-10-01",alloc:{[bud]:20000,[rent.id]:10000}},{id:"free-test",type:"expense",account:acc,budget:"free",category:g,amount:5000,date:"2026-11-01"},{id:"budget-test",type:"expense",account:acc,budget:bud,category:g,amount:2500,date:"2026-11-28"},{id:"old-test",type:"expense",account:acc,budget:"free",category:g,amount:1000,date:"2026-10-31"},{id:"allocation-test",type:"allocate",amount:1000,date:"2026-11-28",alloc:{[bud]:1000}},{id:"bill-test",type:"expense",account:acc,budget:rent.id,category:rc,amount:10000,date:"2026-11-01",billDue:"2026-11-01",billSchedule:"test-schedule"}];
 n.validate(st);const t=n.totals(st);equal([t.cash,t.free,t.b[bud],t.b[rent.id]],[81500,63000,18500,0],"ledger totals");
 const total=(period,from='',to='')=>n.spendingTotals(st,n.spendingRange(period,"2026-11-28",from,to)).total;
 equal([total("day"),total("week"),total("month"),total("year"),total("all"),total("custom","2026-10-31","2026-11-01")],[2500,2500,17500,18500,18500,16000],"period spending excludes allocations");
 assert(n.spendingRange("custom","2026-11-28","2026-11-02","2026-11-01")===null,"invalid range");assert(n.billInfo(rent,t,"2026-11-28",st).due==="2026-12-01","paid bill advances");
 let rejected=false;try{n.checkExpenseFunds(t,acc,"free",64000)}catch(e){rejected=true}assert(rejected,"insufficient funds");
 o.setState(st);n.setState(st);equal(o.recommend(t,15000,true,"2026-11-28"),n.recommend(t,15000,true,"2026-11-28"),"recommendation unchanged");
 const f=cat.find(x=>x.id==="movement:bad-form"),x=n.addExerciseToDraft(st,f);x.sets[0].duration=8;n.finishWorkout(st);n.validate(n.upgrade(JSON.parse(JSON.stringify(st))));assert(st.health[0].minutes===8,"form duration and backup");
 const restricted={...st,physical:{restrictions:[{active:true,date:"2026-11-01",type:"exercise",target:f.movement.sequence[1]}]}};assert(n.bpRestricted(f,restricted,"2026-11-28").length===1,"form inherits explicit child restriction");
 assert(n.expenses(t).includes("no budget required")&&n.expenses(t).includes("Actual spending by category"),"expense screen");
 assert(after.includes("--nc-warning:#F5FF00")&&after.includes("--nc-error:#FF007F")&&after.includes("--nc-info:#008CFF")&&after.includes("storageOK?'success':'error'"),"semantic alert styles and storage failure");
 return ["form order and reference UI","discipline and aliases","direct/funded/bill spending","six date ranges and invalid dates","insufficient funds","bill progression","recommendation parity","timed form backup","form restrictions","expense screen","alert markup"];
}



function check114(html,legacy,movement){
 const root={};Function("globalThis",legacy)(root);Function("globalThis",movement)(root);
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0];
 const i=code.indexOf("document.addEventListener('submit',");
 const nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={scrollIntoView(){}}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};toast=()=>{};return {fresh,upgrade,validate,exerciseCatalog,exerciseMenu,pgExercise,routineNav,pgClick,exHandleClick,routineClick,setState:s=>{state=s},nav:()=>({exerciseView,libraryTarget,exerciseDetailOrigin,exerciseDetailTarget,exercisePage,exerciseFilters,routineEditor}),setNav:(v,t,p,q)=>{exerciseView=v;libraryTarget=t;exercisePage=p;exerciseFilters.q=q}};")(root,document,window,localStorage);
 const s=n.upgrade(n.fresh());n.setState(s);const id=n.exerciseCatalog().find(x=>x.category==='strength').id;
 let menu=n.exerciseMenu();assert(menu.includes('Start workout')&&menu.includes('Progress &amp; records')&&menu.includes('Advanced training &amp; recovery'),"simple menu");
 n.setNav('library','browse',3,'bench');n.pgClick({pgopen:id});assert(n.pgExercise().includes('Add to workout'),"detail add");n.pgClick({pgback:'1'});equal([n.nav().exerciseView,n.nav().libraryTarget,n.nav().exercisePage,n.nav().exerciseFilters.q],['library','browse',3,'bench'],"library context");
 n.routineClick({rtcreate:'1'});n.routineClick({rtadd:'1'});n.pgClick({pgopen:id});assert(n.pgExercise().includes('Add to routine'),"routine target");n.pgClick({pgadd:id});equal(n.nav().exerciseView,'builder',"builder return");equal(n.nav().routineEditor.items[0].exerciseId,id,"routine ID");assert(!s.exerciseDraft,"routine not workout");
 n.pgClick({pgopen:id});n.pgClick({pgback:'1'});equal(n.nav().exerciseView,'builder',"builder back");
 n.setNav('library','session',0,'');n.pgClick({pgopen:id});n.pgClick({pgadd:id});equal(n.nav().exerciseView,'workout',"workout target");equal(s.exerciseDraft.exercises[0].exerciseId,id,"workout ID");const draft=JSON.stringify(s.exerciseDraft);n.pgClick({pgopen:id});n.pgClick({pgback:'1'});equal(JSON.stringify(s.exerciseDraft),draft,"draft preserved");n.validate(s);assert(n.exerciseMenu().includes('Resume workout'),"resume");
 n.setNav('progress','routine',0,'');n.pgClick({pgopen:id});assert(n.pgExercise().includes('Add to workout'),"stale target avoided");assert(n.pgExercise().includes('ex-progress-detail" open'),"progress expanded");n.pgClick({pgback:'1'});equal(n.nav().exerciseView,'progress',"progress back");
 return ["simple/advanced menu","library context","routine add","builder return","workout and draft preservation","progress navigation"];
}


function checkAnatomy(html,legacy,movement,mod,worker){
 const root={};for(const code of [legacy,movement,mod])Function("globalThis",code)(root);const cat=root.LIFEOS_MOVEMENT_CATALOG.merge(root.LIFEOS_EXERCISES),a=root.LIFEOS_EXERCISE_ANATOMY;
 assert(cat.length===1008,"all catalog entries retained");
 const coverage={mapped:0,neutral:0};for(const ex of cat){const d=a.map(ex);assert(!d.unknownMuscles.length&&!d.unknownRegions.length,"unmapped label "+ex.id);assert(!d.primary.some(k=>d.secondary.includes(k)),"overlap");const view=a.render(ex);assert(view.includes('aria-label="front view')&&view.includes('aria-label="back view'),"two views");if(d.primary.length||d.secondary.length||d.regions.length)coverage.mapped++;else coverage.neutral++}
 const bench=cat.find(x=>x.primary.includes("chest")&&x.secondary.includes("triceps")&&/bench press/i.test(x.name)),map=a.map(bench),view=a.render(bench);assert(map.primary.includes("chest")&&map.secondary.includes("triceps")&&view.includes('data-muscle="chest"')&&view.includes('fill="#45E8FF"'),"bench mapping");
 const form=cat.find(x=>x.id==="movement:bad-form");assert(!a.map(form).primary.length&&a.map(form).regions.length&&a.render(form).includes("Whole-form overview"),"form regions only");
 const unknown={primary:["<script>"],secondary:["chest"],movement:{regions:["unknown"]}};assert(a.map(unknown).unknownMuscles.length===1&&a.render(unknown).includes("&lt;script&gt;"),"unknown and escaped");
 assert(a.render({primary:[],secondary:[]}).includes("No specific areas mapped"),"neutral fallback");
 assert(html.includes('LIFEOS_EXERCISE_ANATOMY?.render(ex)')&&html.includes('src="./exercise-anatomy.js"')&&worker.includes('"./exercise-anatomy.js"'),"UI and precache");
 const src=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=src.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",src.slice(0,i)+"\nrender=()=>{};return {pgClick,pgExercise};")(root,document,window,localStorage);n.pgClick({pgopen:bench.id});assert(n.pgExercise().includes('ex-anatomy-views'),"actual detail renders map");
 return ["catalog-wide map coverage","all known labels mapped","primary/secondary priority","two views per entry","form regional overview","unknown/neutral fallback and escaping","offline asset and detail integration"];
}


function checkVideo(html,legacy,movement,anatomy,video,worker){
 const root={};for(const src of [legacy,movement,anatomy,video])Function("globalThis",src)(root);
 const a=root.LIFEOS_EXERCISE_VIDEO,cat=root.LIFEOS_MOVEMENT_CATALOG.merge(root.LIFEOS_EXERCISES);
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const canonical="https://www.youtube.com/watch?v=AbCdEf123_-";
 assert(a.canonical(canonical)===canonical&&a.canonical("https://youtu.be/AbCdEf123_-?si=test")===canonical&&a.canonical("https://m.youtube.com/watch?t=5&v=AbCdEf123_-")===canonical,"canonical direct URLs");
 for(const bad of ["javascript:alert(1)","http://youtube.com/watch?v=AbCdEf123_-","https://youtube.com.evil.test/watch?v=AbCdEf123_-","https://youtube.com@evil.test/watch?v=AbCdEf123_-","https://www.youtube.com:443/watch?v=AbCdEf123_-","https://www.youtube.com/watch?v=short","https://www.youtube.com/watch?v=AbCdEf123_-&v=12345678901","https://www.youtube.com/playlist?list=AbCdEf123_-","https://youtu.be/AbCdEf123_-/extra","https://youtube.com\\@evil.test/watch?v=AbCdEf123_-"])assert(a.canonical(bad)===null,"reject unsafe "+bad);
 assert(cat.length===1008,"catalog count");
 for(const ex of cat){const out=a.render(ex);assert(out.includes("No verified demonstration linked yet")&&out.includes("Find demonstration on YouTube (search)")&&a.search(ex).startsWith("https://www.youtube.com/results?search_query=")&&!out.includes("<iframe")&&out.includes('rel="noopener noreferrer"'),"fallback "+ex.id)}
 const fake={name:"<script> & squat",equipment:"barbell",movement:{discipline:"Tai Chi",style:"Yang"}};
 assert(decodeURIComponent(a.search(fake)).includes("<script> & squat Tai Chi Yang barbell")&&!a.render(fake).includes("<script>")&&a.search({name:"\uD800"})&&a.render(null)==="","custom query, safe encoding, missing record");
 const ref={url:canonical,title:"<b>Example</b>",channel:"Example & channel",variant:"Barbell",verifiedOn:"2026-11-29",matchStatus:"verified"};
 const direct=a.render(fake,[ref,{...ref,url:"https://youtu.be/AbCdEf123_-"}]);assert(direct.includes("Matched demonstration")&&direct.includes("&lt;b&gt;Example&lt;/b&gt;")&&direct.includes("Example &amp; channel")&&direct.includes("Barbell")&&direct.includes("Checked 2026-11-29")&&direct.split(canonical).length===2&&!direct.includes("No verified"),"reviewed render and dedupe");
 for(const v of [{...ref,matchStatus:"pending"},{...ref,url:"https://evil.test/"},{...ref,verifiedOn:"2026-02-30"},{...ref,channel:""}])assert(a.render(fake,[v]).includes("No verified demonstration linked yet"),"invalid reference falls back");
 assert(html.includes('src="./exercise-video.js"')&&worker.includes('"./exercise-video.js"')&&worker.includes("11.10.4"),"offline asset and cache");
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};return {pgClick,pgExercise};")(root,document,window,localStorage);n.pgClick({pgopen:cat[0].id});const detail=n.pgExercise();assert(detail.includes("ex-video-reference")&&detail.indexOf("ex-anatomy-views")<detail.indexOf("ex-video-reference")&&detail.indexOf("ex-video-reference")<detail.indexOf("ex-progress-detail"),"detail integration and order");
 return ["canonical direct URLs","malicious and malformed URLs","1,008 search-only entries and safe external links","custom/unknown encoding","verified fixture metadata and deduplication","invalid references fall back","precache and version","actual detail order"];
}

function check115(html,legacy,movement,anatomy,video,refs,worker){
const root={};for(const s of [legacy,movement,anatomy,video,refs])Function("globalThis",s)(root);
const r=root.LIFEOS_EXERCISE_REFERENCES,cat=root.LIFEOS_MOVEMENT_CATALOG.merge(root.LIFEOS_EXERCISES);
assert(r.validate(cat),"stable ID reference integrity");
const c=r.coverage(cat);equal(c,{total:1008,direct:8,searchOnly:1000,instructions:12,mapped:997,neutral:11},"reference coverage");
assert(cat.every(x=>r.practice(x).length&&r.render(x).includes("Exercise encyclopedia")),"all entries classified and rendered");
assert(r.matches(cat.find(x=>x.id==="movement:bad-1"),{practice:"Traditional movement",discipline:"Qigong",posture:"standing"}),"combined browse filters");
assert(r.values(cat.find(x=>x.id==="fedb:Plank"),"intensity").includes("Not assessed"),"unknown metadata");
assert(!r.matches(cat.find(x=>x.id==="fedb:Plank"),{intensity:"high"}),"unknown not inferred");
assert(r.render({id:"custom:x",name:"<script>",category:"other",equipment:"<script>",level:"custom"}).includes("&lt;script&gt;"),"custom escaped");
assert(r.get("custom:x")===null&&r.get("toString")===null,"no fabricated custom references");
assert(html.includes('src="./exercise-references.js"')&&worker.includes('"./exercise-references.js"'),"offline data");
const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};return {pgClick,pgExercise,exerciseLibrary,filterExercises,exHandleClick,filters:()=>exerciseFilters};")(root,document,window,localStorage);
const b=n.filterExercises(cat,{practice:"Traditional movement",discipline:"Qigong",posture:"standing"});assert(b.length>0&&b.every(x=>x.movement.discipline==="Qigong"&&x.movement.posture==="standing"),"actual combined filtering");
assert(n.filterExercises(cat,{q:"tandem stance"}).some(x=>x.id==="movement:supported-tandem-stand"),"aliases");
assert(n.filterExercises(cat,{q:"impossible-zzyyqq"}).length===0,"empty match");
assert(n.exerciseLibrary().includes("Reference coverage")&&n.exerciseLibrary().includes('data-exfilter="restrictionStatus"'),"library controls");
n.pgClick({pgopen:"fedb:Plank"});let page=n.pgExercise();assert(page.includes("mwlp75MS6Rg")&&page.includes("Matched demonstration")&&page.includes("Common mistakes"),"actual direct reference");
n.pgClick({pgopen:"movement:bad-1"});assert(n.pgExercise().includes("No verified demonstration linked yet"),"unreviewed fallback");
n.exHandleClick({exresetfilters:"1"});assert(n.filters().q===""&&!n.filters().practice,"reset");
return ["reference IDs","coverage","all entries classified","combined browse","unknown handling","escaped custom metadata","offline reference asset","actual filters and aliases","no results","library controls","direct detail and fallback","reset"];
}


function check116(html,legacy,movement,anatomy,video,refs,worker){
const root={};for(let s of [legacy,movement,anatomy,video,refs])Function("globalThis",s)(root);
const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nreturn {fresh,upgrade,validate,exerciseCatalog,addExerciseToDraft,finishWorkout,normalizeExerciseSet,exerciseMinutes,workoutSet,routineItems,makeRoutineDraft,pgRecords,setDescription,aiCanonical};")(root,document,window,localStorage);
let s=n.upgrade(n.fresh()),cat=n.exerciseCatalog(s),f=cat.find(x=>x.id==="movement:bad-form"),component=cat.find(x=>x.id===f.movement.sequence[0]),bench=cat.find(x=>x.id==="fedb:Dumbbell_Bench_Press");
let x=n.addExerciseToDraft(s,f);assert(n.workoutSet(x,x.sets[0],0).includes("Rounds"),"form metrics");
x.sets[0].rounds=2;x.sets[0].duration=5;x.sets[0].holdSeconds=30;
let w=n.finishWorkout(s);assert(w.minutes===5&&w.exercises[0].sets[0].rounds===2,"total time not doubled");
x=n.addExerciseToDraft(s,component);x.sets[0].holdSeconds=45;x.sets[0].leftReps=4;x.sets[0].rightReps=5;w=n.finishWorkout(s);assert(w.minutes===.75&&n.setDescription(w.exercises[0].sets[0],w.exercises[0]).includes("4 left reps"),"hold and side logging");
assert(n.pgRecords(s).rows.some(x=>x.holdSeconds===45&&x.rightReps===5),"progress metrics");n.validate(n.upgrade(JSON.parse(JSON.stringify(s))));
let routine={name:"Timed",items:[{exerciseId:f.id,sets:1,reps:null,duration:8}]};assert(n.makeRoutineDraft(routine,s).exercises[0].plan.duration===8,"routine target duration");assert(n.makeRoutineDraft(routine,s).exercises[0].sets[0].duration==="","target not actual");
x=n.addExerciseToDraft(s,f);x.sets[0].duration=8;x=n.addExerciseToDraft(s,component);x.sets[0].duration=1;let rejected=false;try{n.finishWorkout(s)}catch(e){rejected=/overlap/.test(e.message)}assert(rejected&&s.exerciseDraft.exercises.length===2,"form duplicate time and draft preservation");
let b=n.addExerciseToDraft(n.fresh(),bench),ui=n.workoutSet(b,b.sets[0],0);assert(ui.includes("Load")&&ui.includes("More measurements"),"strength quick entry");
assert(html.includes("--field-divider:var(--identity")&&html.includes("border-radius:0!important")&&html.includes("summary::after")&&html.includes("ex-session-add"),"shared input and action styles");
assert(root.LIFEOS_EXERCISE_REFERENCES.get("fedb:Leg_Press").videos[0].url.endsWith("cDGOn-yfKJA"),"new content direct match");
return ["form metrics","duration and hold no double count","side reps and holds","progress and backup","routine targets separate from actual","form overlap rejected without lost draft","quick strength entry","style contract","content match"];
}

function check1162(html,legacy,movement,anatomy,video,refs,worker){
 const root={};for(let src of [legacy,movement,anatomy,video,refs])Function("globalThis",src)(root);
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',");
 let classes=new Set(),nodes={},el={dataset:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c)},setAttribute(){},textContent:"",hidden:false},document={getElementById:id=>id==='toast'?el:nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage","setTimeout","clearTimeout",code.slice(0,i)+"\nreturn {fresh,upgrade,addExerciseToDraft,exerciseCatalog,workoutAttention,toast,setStorage:v=>storageOK=v};")(root,document,window,localStorage,()=>0,()=>{});
 let s=n.upgrade(n.fresh()),cat=n.exerciseCatalog(s),ex=cat.find(x=>x.id==="fedb:Barbell_Curl");assert(n.workoutAttention({exercises:[]})==="empty","empty guidance");
 let x=n.addExerciseToDraft(s,ex);assert(n.workoutAttention(s.exerciseDraft)==="entry","unfilled guidance");x.sets[0].reps=8;assert(n.workoutAttention(s.exerciseDraft)==="recorded","recorded guidance");
 x.sets[0].reps=-1;assert(n.workoutAttention(s.exerciseDraft)==="entry","invalid entry not promoted");x.sets[0].reps=8;n.addExerciseToDraft(s,ex);assert(n.workoutAttention(s.exerciseDraft)==="entry","another unfilled exercise");
 n.setStorage(true);n.toast("Workout saved","success");assert(classes.has("guided-success")&&el.textContent.includes("SAVED"),"success animation");
 n.toast("Storage failed","error");assert(!classes.has("guided-success"),"failure no celebration");n.setStorage(false);n.toast("Example","success");assert(!classes.has("guided-success"),"nonpersistent no animation");
 assert(html.includes(".glass:has(>form.live-form)")&&html.includes("--focus-ring:var(--field-focus)")&&html.includes("prefers-reduced-motion:reduce")&&html.includes("aria-current"),"style contract");
 const ref=root.LIFEOS_EXERCISE_REFERENCES;assert(ref.get("fedb:Romanian_Deadlift").videos.length===0&&ref.get("fedb:Seated_Leg_Curl").videos[0].url.endsWith("_2Kd0d-JEUM"),"source-specific fallback");
 return ["empty and entry guidance","recorded guidance","invalid and incomplete guidance","persisted success feedback","failure and memory-only feedback","open form and reduced motion contract","batch evidence fallback"];
}

function check117(html,legacy,movement,anatomy,video,refs,worker){
 const root={};for(let src of [legacy,movement,anatomy,video,refs])Function("globalThis",src)(root);
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};return {fresh,upgrade,validate,bodyCheckins,awarenessSave,awarenessGate,systemNotice,awarenessPage,aiReportData,aiRows,exerciseCatalog,addExerciseToDraft,finishWorkout,pgClick,pgExercise,setState:s=>{state=s}};")(root,document,window,localStorage);
 let s=n.upgrade(n.fresh()),now=new Date(),mk=o=>({get:k=>o[k]??''});n.setState(s);assert(n.awarenessGate(s,now).code==='missing','missing gate');n.validate(s);
 let x=n.awarenessSave(s,mk({symptoms:'none',concern:'no',energy:'3'}),now);assert(n.awarenessGate(s,now).allowed,'explicit current report');n.validate(n.upgrade(JSON.parse(JSON.stringify(s))));
 assert(!n.awarenessGate(s,new Date(+now+5*3600000)).allowed,'stale gate');
 let bad=false;try{n.awarenessSave(s,mk({symptoms:'present',concern:'no'}),now)}catch(_){bad=true}assert(bad&&n.bodyCheckins(s).length===1,'invalid region no append');
 n.awarenessSave(s,mk({symptoms:'present',concern:'no',region:'Rhip',pain:'3',provoking:'bending',note:'private synthetic note'}),now);assert(n.awarenessGate(s,now).code==='review','symptoms pause');
 n.awarenessSave(s,mk({symptoms:'unsure',concern:'yes'}),now);assert(n.awarenessGate(s,now).code==='stop','urgent stop');n.validate(s);
 const ex=n.exerciseCatalog(s).find(x=>x.id==='fedb:Barbell_Curl');let draft=n.addExerciseToDraft(s,ex);draft.sets[0].reps=5;n.finishWorkout(s);n.validate(s);assert(s.health.length===1,'manual logging independent');
 let report=n.aiReportData(s,{from:x.date,to:x.date,sections:['checkins'],notes:false});assert(report.sections.checkins.length===3&&!JSON.stringify(report).includes('private synthetic note')&&!JSON.stringify(report).includes('bending')&&n.aiRows(report).length===12,'opt-in export privacy');
 assert(n.systemNotice('error','<test>','&warn').includes('role="alert"')&&n.systemNotice('error','<test>','&warn').includes('&lt;test&gt;'),'safe semantic alert');
 assert(n.awarenessPage().includes('Save current check-in')&&html.includes("if(!gate.allowed){toast(gate.message,gate.severity)"),'UI and actual generator guard');
 n.pgClick({pgopen:'fedb:Barbell_Curl'});let page=n.pgExercise();assert(page.includes('ex-reference-deck')&&page.includes('ex-anatomy')&&page.includes('ex-video-reference')&&page.includes('ex-encyclopedia'),'reference panels retained');
 assert(html.includes('#F5FF00')&&html.includes('#FF007F')&&html.includes('#008CFF')&&html.includes('.nc-notice'),'shared night city palette');
 return ['legacy backup and missing gate','fresh self-report','expired check-in','invalid region and atomic append','symptom and urgent gates','manual workout independent','opt-in private export','escaped semantic alerts','check-in form and generation gate','reference panel layout contract','night city palette'];
}

function check118(html,legacy,movement,anatomy,video,refs,worker){
 const root={};for(let src of [legacy,movement,anatomy,video,refs])Function("globalThis",src)(root);
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};return {fresh,upgrade,validate,awarenessSave,adaptiveProposal,adaptiveReviewValid,adaptiveMeta,exerciseCatalog,routineItems,makeRoutineDraft,adaptiveReview,routineGenerator,setPlan:p=>{adaptiveDraft=p},setState:s=>{state=s}};")(root,document,window,localStorage);
 let s=n.upgrade(n.fresh()),now=new Date(),cat=n.exerciseCatalog(s),mk=o=>({get:k=>o[k]??''}),p={objective:'mixed',minutes:'30',equipment:'',level:'beginner',muscle:'',exclude:''},gen=(prefs=p,st=s,t=now)=>n.adaptiveProposal(prefs,st,n.exerciseCatalog(st),t,()=>.25);
 n.setState(s);assert(!gen().ok,'missing check-in blocks');
 n.awarenessSave(s,mk({symptoms:'none',concern:'no',energy:'4'}),now);
 let a=gen();assert(a.ok&&a.items.length&&a.estimatedMinutes<=30&&a.items.reduce((v,x)=>v+x.estimatedMinutes,0)===a.estimatedMinutes,'time bounds');equal(a,gen(),'deterministic proposal');
 assert(new Set(a.items.map(x=>x.exerciseId)).size===a.items.length&&a.items.every(x=>n.adaptiveMeta(cat.find(e=>e.id===x.exerciseId))&&x.reason),'eligibility and reasons');
 for(let mode of ['strength','cardio','mobility','mixed'])for(let minutes of ['10','20','30','45','60']){let q=gen({...p,objective:mode,minutes});assert(q.ok&&q.estimatedMinutes<=+minutes&&q.items.some(x=>x.phase==='Main activity'),'mode/time coverage '+mode+minutes)}
 assert(!gen({...p,objective:'movement'}).ok&&!gen({...p,objective:'recovery'}).ok&&cat.filter(x=>x.movement).every(x=>!n.adaptiveMeta(x)),'unreviewed and clinical modes excluded');
 let exact=gen({...p,objective:'strength',equipment:'dumbbell',muscle:'chest',exclude:'flyes'});assert(exact.ok&&exact.items.every(x=>{let e=cat.find(y=>y.id===x.exerciseId);return e.equipment==='dumbbell'&&e.primary.includes('chest')&&!/flyes/i.test(e.name)}),'equipment focus exclusions');
 assert(!gen({...p,equipment:'not available'}).ok,'empty pool no fallback');
 let restricted=JSON.parse(JSON.stringify(s));restricted.physical={measurements:[],conditions:[],observations:[],restrictions:[{id:'r1',date:now.toISOString().slice(0,10),updated:now.toISOString(),note:'',type:'exercise',target:a.items[0].exerciseId,label:'Synthetic restriction',active:true,source:'self',conditionId:null}]};restricted.physical.restrictions[0].date=restricted.bodyCheckins[0].date;assert(!n.adaptiveReviewValid(a,restricted,now).allowed,'changed restriction blocks review');let b=gen(p,restricted);assert(!b.ok||b.items.every(x=>x.exerciseId!==a.items[0].exerciseId),'hard exclusion');
 assert(!n.adaptiveReviewValid(a,s,new Date(+now+5*3600000)).allowed,'stale approval blocks');
 n.setPlan(a);assert(n.adaptiveReview().includes('Approve &amp; begin')||n.adaptiveReview().includes('Approve & begin'),'review UI');assert(n.routineGenerator().includes('Traditional movement practices'),'mode UI');
 let draft=n.makeRoutineDraft({name:a.name,items:n.routineItems(a,s)},s);assert(draft.exercises.length===a.items.length&&draft.exercises.every(x=>x.sets[0].duration===''&&x.sets[0].reps===''),'targets not actual');n.validate(n.upgrade(JSON.parse(JSON.stringify(s))));
 n.awarenessSave(s,mk({symptoms:'present',concern:'no',region:'Rhip'}),now);assert(!gen().ok&&!n.adaptiveReviewValid(a,s,now).allowed,'symptoms gate before generation and approval');
 return ['missing check-in','bounded deterministic proposal','unique eligible items and reasons','four mode/time matrices','unreviewed movement and recovery excluded','equipment/focus/text exclusions','empty pool','changed restrictions','stale review','review and modes markup','draft target separation','symptoms gate'];
}

function check119(html,legacy,movement,anatomy,video,refs,worker){
 const root={};for(let src of [legacy,movement,anatomy,video,refs])Function("globalThis",src)(root);
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};return {fresh,upgrade,validate,awarenessSave,responseSave,responseRecords,responseRecentConcern,responsePanel,responsePage,responseHistory,responseClick,adaptiveProposal,adaptiveReviewValid,exerciseCatalog,addExerciseToDraft,finishWorkout,aiReportData,aiRows,workoutExercise,exerciseHistory,setContext:c=>{responseContext=c},setState:s=>{state=s}};")(root,document,window,localStorage);
 let s=n.upgrade(n.fresh()),now=new Date(),mk=o=>({get:k=>o[k]??''}),cat=n.exerciseCatalog(s),p={objective:'strength',minutes:'30',equipment:'',level:'beginner',muscle:'',exclude:''};n.setState(s);n.validate(s);assert(n.responseRecords(s).length===0,'missing remains unknown');
 n.awarenessSave(s,mk({symptoms:'none',concern:'no',energy:'4'}),now);let plan=n.adaptiveProposal(p,s,cat,now,()=>.25);assert(plan.ok,'initial plan');let ex=cat.find(x=>x.id===plan.items[0].exerciseId),e=n.addExerciseToDraft(s,ex),c={exerciseId:ex.id,name:ex.name,instanceId:e.id,sessionDate:s.exerciseDraft.date,back:'workout'};n.setContext(c);
 assert(n.responsePage().includes('Record response')&&n.workoutExercise(e,0).includes('data-rspdraft'),'entry form');
 let a=n.responseSave(s,c,mk({phase:'before',response:'comfortable',pain:'0'}),now);assert(!n.responseRecentConcern(ex.id,s,now),'comfortable not a restriction');equal(plan,n.adaptiveProposal(p,s,cat,now,()=>.25),'comfortable no escalation');
 let b=n.responseSave(s,c,mk({phase:'during',response:'stopped',region:'Rhip',pain:'4',effort:'5',minutes:'2',note:'private synthetic'}),now);assert(n.responseRecentConcern(ex.id,s,now)?.id===b.id,'recent concern');
 assert(!n.adaptiveReviewValid(plan,s,now).allowed,'existing plan rechecked');let q=n.adaptiveProposal(p,s,cat,now,()=>.25);assert(!q.ok||q.items.every(x=>x.exerciseId!==ex.id),'no fallback to aggravating exercise');
 let bad=false;try{n.responseSave(s,c,mk({phase:'nextDay',response:'worse'}),now)}catch(_){bad=true}assert(bad&&n.responseRecords(s).length===2,'next-day date validation');
 e.sets[0].reps=5;let w=n.finishWorkout(s);assert(n.responseRecords(s).every(x=>x.workoutId===w.id)&&w.minutes===0,'link to saved workout without double counting');
 let d=new Date(now);d.setDate(d.getDate()+1);n.responseSave(s,{...c,workoutId:w.id},mk({phase:'nextDay',response:'unchanged'}),d);n.validate(n.upgrade(JSON.parse(JSON.stringify(s))));
 let later=new Date(now);later.setDate(later.getDate()+31);assert(!n.responseRecentConcern(ex.id,s,later),'expiry not clearance');
 assert(n.responsePanel(ex.id).includes('Physical response memory')&&n.responseHistory().includes('Stopped due to discomfort')&&n.exerciseHistory().includes('data-rsphistory'),'history and per exercise UI');
 let report=n.aiReportData(s,{from:a.date,to:a.date,sections:['responses'],notes:false});assert(report.sections.responses.length===2&&!JSON.stringify(report).includes('private synthetic')&&n.aiRows(report).length===8,'opt-in export private notes excluded');
 assert(!n.responseRecentConcern('not-same-id',s,now),'stable IDs isolate concern');
 return ['legacy backup and unknown','optional response form','comfortable no escalation','recent concern filter','approval recheck and no fallback','next-day validation','workout linking without time duplication','follow-up backup roundtrip','expiry','history/detail UI','private report','stable ID isolation'];
}

function check1110(html,legacy,movement,anatomy,video,refs,worker){
 const root={};for(let src of [legacy,movement,anatomy,video,refs])Function("globalThis",src)(root);
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};return {fresh,upgrade,validate,awarenessSave,responseSave,responseRecords,responseRecentConcern,responseLinkWorkout,responseLine,bpTraining,bpReported,adaptiveProposal,adaptiveReviewValid,exerciseCatalog,addExerciseToDraft,finishWorkout,makeRoutineDraft,aiReportData,aiRows,aiReportText,pgRecords,pgScore,pgClick,pgExercise,workoutExercise,totals,routineItems,diaryRecord,setState:s=>{state=s}};")(root,document,window,localStorage);
 let s=n.upgrade(n.fresh()),now=new Date(),mk=o=>({get:k=>o[k]??''}),cat=n.exerciseCatalog(s),p={objective:'mixed',minutes:'30',equipment:'',level:'beginner',muscle:'',exclude:''},gen=(prefs=p)=>n.adaptiveProposal(prefs,s,cat,now,()=>.25);n.setState(s);let money=JSON.stringify(n.totals(s));n.awarenessSave(s,mk({symptoms:'none',concern:'no',energy:'4'}),now);let plan=gen();assert(plan.ok&&n.adaptiveReviewValid(plan,s,now).allowed,'fresh proposal');let cut=JSON.parse(JSON.stringify(plan));cut.items=cut.items.filter(x=>x.phase!=='Main activity');cut.estimatedMinutes=cut.items.reduce((v,x)=>v+x.estimatedMinutes,0);assert(!n.adaptiveReviewValid(cut,s,now).allowed,'main removal blocks approval');
 let only=n.adaptiveProposal({...p,muscle:'quadriceps',equipment:'other'},s,cat,now,()=>.25);assert(only.ok&&only.items.some(x=>x.phase==='Main activity')&&n.adaptiveReviewValid(only,s,now).allowed,'cardio-only mixed main');
 let plank=cat.find(x=>x.id==='fedb:Plank'),curl=cat.find(x=>x.id==='fedb:Barbell_Curl');let d=n.makeRoutineDraft({name:'Synthetic mixed session',items:[{exerciseId:plank.id,sets:1,reps:null,duration:.5},{exerciseId:curl.id,sets:1,reps:8}]},s);assert(d.exercises[0].mode==='timed'&&d.exercises[0].sets[0].duration==='','timed plan mode and blank actual');s.exerciseDraft=d;let x=d.exercises[0],y=d.exercises[1];x.sets[0].holdSeconds=30;y.sets[0].leftReps=5;y.sets[0].rightReps=5;
 let c={exerciseId:curl.id,name:curl.name,instanceId:y.id,sessionDate:d.date};n.responseSave(s,c,mk({phase:'during',response:'stopped',region:'Relbow',pain:'4',minutes:'2',note:'synthetic private'}),now);assert(n.workoutExercise(y,1).includes('Recent response report'),'active draft warning');let w=n.finishWorkout(s);n.validate(s);assert(w.minutes===.5&&n.responseRecords(s)[0].workoutId===w.id,'actual time separate and linked');let t=n.bpTraining(s,7,d.date);assert(t.abdomen.primary===1&&t.RupperArm.primary===1,'holds and side reps counted');assert(n.pgRecords(s,d.date).rows.length===2,'progress metric coverage');let b=n.bpReported(s,7,d.date);assert(b.Relbow.marked&&b.Relbow.latest.reportSource==='Exercise response'&&b.Relbow.latest.pain===4&&!b.Lelbow.marked,'sided response map');
 n.awarenessSave(s,mk({symptoms:'present',concern:'no',region:'Lhip'}),now);b=n.bpReported(s,7,d.date);assert(b.Lhip.marked&&b.Lhip.latest===null&&b.Lhip.latestReport.reportSource==='Body check-in','unknown pain retained');assert(!gen().ok,'check-in gate retained');
 s.routines=[{id:'synthetic-routine',name:'Timed plan',items:[{exerciseId:plank.id,sets:1,reps:null,duration:.5}]}];n.diaryRecord(s,mk({date:d.date,note:'synthetic diary',rating:'3'}));let report=n.aiReportData(s,{from:d.date,to:d.date,sections:['workouts','routines','responses','checkins'],notes:false});assert(report.sections.routines[0].items[0].duration===.5&&n.aiRows(report).some(r=>r[4]==='planned duration'&&r[5]===.5)&&n.aiReportText(report).includes('planned min per entry'),'all report formats timed plans');assert(!JSON.stringify(report).includes('synthetic private')&&!JSON.stringify(report).includes('synthetic diary'),'section and note privacy');let clone=n.validate(n.upgrade(JSON.parse(JSON.stringify(s))));assert(JSON.stringify(clone)===JSON.stringify(s)&&JSON.stringify(n.totals(clone))===money,'backup and finances preserved');
 let obs=n.responseRecords(s)[0];s.health=s.health.filter(v=>v.id!==w.id);assert(n.responseLine(obs).includes('no longer present')&&n.responseRecords(s).length===1,'orphan observation preserved');
 let count=0;for(let e of cat){let a=root.LIFEOS_EXERCISE_ANATOMY.render(e),v=root.LIFEOS_EXERCISE_VIDEO.render(e,root.LIFEOS_EXERCISE_REFERENCES.get(e.id)?.videos),r=root.LIFEOS_EXERCISE_REFERENCES.render(e);assert(a.includes('Body areas worked')&&v.includes('youtube.com/results?search_query=')&&r.includes('ex-encyclopedia'),'catalog panel '+e.id);count++}assert(count===1008,'all catalog panels');assert(html.includes('Build 11.10.4')&&worker.includes('11.10.4')&&html.includes('LifeOS.live.v2'),'version and storage identity');
 return ['main activity approval gate','mixed cardio-only phase','timed plan actual separation','active draft response warning','workout link and actual time','body map universal metrics and progress','sided response and check-in map','check-in gate retained','routine duration reports','report privacy and backup finance parity','orphan observation retained','1008 reference panels and release identity'];
}

function check11101(html){
 const delta=html.match(/function welcomeFrameDelta\([^\n]+/)[0],animate=html.match(/function animateWelcome\([^\n]+/)[0],should=html.match(/function welcomeShouldAnimate\([^\n]+/)[0];
 const run=Function("let frame=0,bootRunning=true,welcomeComplete=false,document={hidden:false},welcomeLastFrame=null,welcomeElapsed=0,seen=[],readyCount=0;function progress(p){seen.push(p)}function markReady(){readyCount++}function requestAnimationFrame(){return 1}\n"+delta+"\n"+animate+"\n"+should+"\nreturn {step:animateWelcome,result:()=>({elapsed:welcomeElapsed,p:seen.at(-1),readyCount}),hide:()=>{document.hidden=true},show:()=>{document.hidden=false},should:welcomeShouldAnimate};");
 let x=run();for(let t=0;t<=1480;t+=20)x.step(t);assert(x.result().p<100&&x.result().readyCount===0,'still animating before 1.5 seconds');for(let t=1500;t<=1500;t+=20)x.step(t);assert(x.result().p===100&&x.result().readyCount===1,'welcome completes at 1500 ms');let y=run();y.step(0);y.step(20);y.hide();y.step(1000);y.show();y.step(5000);assert(y.result().elapsed===20,'hidden time not counted');assert(!y.should('system',true)&&y.should('on',true)&&!y.should('off',false),'motion preference preserved');return ['1.5-second welcome timing','hidden tab pause','motion preference'];
}

function check11102(html){const fn=html.match(/function progress\([^\n]+/)[0],run=Function("let values={},nodes={};function $(id){return nodes[id]||(nodes[id]={style:{}})};let enter={style:{setProperty:(k,v)=>values[k]=Number(v)}};"+fn+";return {set:progress,values,nodes};")();run.set(99);assert(run.values['--illum']<.35,'charge remains dim');run.set(100);assert(run.values['--illum']===1&&run.nodes['portal-status'].textContent==='SYSTEM READY','ready illumination');assert(html.includes('#portal-enter:not(.ready) .progress')&&html.includes('#portal-enter.ready .progress')&&html.includes('#portal-enter.ready .portal-enter'),'separate dim and ready CSS');return ['dim charge and full ready glow','ready invitation styling']}

function check11103(html){assert(html.indexOf('id="home-quick"')<html.indexOf('class="progress-overview"'),'quick actions before progress');assert(html.includes('id="key-detail-0"')&&html.includes('wk+\' / \'+state.settings.exerciseTarget'),'actual progress context');assert(html.includes('<details class="ex-more alloc-details">')&&html.includes('if(details)details.open=true')&&html.includes('name="al_'),'allocation fields remain editable and expand on recommendation');assert(html.includes('aria-label="Back to Command Center"')&&html.includes('#detail:not([hidden])')&&html.includes('grid-template-columns:repeat(2,minmax(0,1fr))'),'compact task layout');return ['quick actions and progress context','allocation review disclosure','compact responsive layout']}

function check11104(html,legacy,movement,anatomy,video,refs){
 const root={};for(let src of [legacy,movement,anatomy,video,refs])Function("globalThis",src)(root);
 const code=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean)[0],i=code.indexOf("document.addEventListener('submit',"),nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){},scrollTo(){}},localStorage={getItem(){return null},setItem(){}};
 const n=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nrender=()=>{};return {fresh,upgrade,validate,totals,entry,budgetSpending,budgetMonthlySpending,budgetCategory,budgetCard,budgetSpendingSummary,budgetCategoryField,targetNeed,contributed,overview,day,setState:s=>{state=s}};")(root,document,window,localStorage);
 let s=n.upgrade(n.fresh()),now=n.day(),b=s.budgets.find(x=>x.name==='Groceries'),c=s.categories.find(x=>x.name==='Groceries'),gas=s.categories.find(x=>x.name==='Gasoline'),a=s.accounts[0],h=s.budgets.find(x=>x.name==='Miscellaneous');n.setState(s);b.target=30000;s.settings.holdingBudget=h.id;h.name='Allocated Funds';n.entry(s,{type:'opening',amount:30000,account:a.id});n.entry(s,{type:'expense',amount:6500,account:a.id,budget:'free',category:c.id,date:now});let t=n.totals(s),v=n.budgetSpending(b,s,now);assert(v.total===6500&&v.free===6500&&v.own===0&&v.other===0&&t.b[b.id]===0&&t.cash===23500,'zero reserve grocery purchase');
 n.entry(s,{type:'allocate',amount:9000,alloc:{[h.id]:5000,[b.id]:4000}});n.entry(s,{type:'expense',amount:2000,account:a.id,budget:h.id,category:c.id,date:now});n.entry(s,{type:'expense',amount:1000,account:a.id,budget:b.id,category:c.id,date:now});n.entry(s,{type:'expense',amount:500,account:a.id,budget:b.id,category:gas.id,date:now});n.entry(s,{type:'budgetMove',amount:1000,from:h.id,to:b.id});n.validate(s);t=n.totals(s);v=n.budgetSpending(b,s,now);assert(v.total===9500&&v.free===6500&&v.own===1000&&v.other===2000&&t.b[b.id]===3500&&t.cash===20000,'all sources exactly once and unrelated category excluded');assert(n.budgetMonthlySpending(s,now).total===10000,'all categories aggregate without double counting');assert(n.targetNeed(b,t,now)===26500,'funding calculation unchanged');
 let htmlCard=n.budgetCard(b,t,now);assert(htmlCard.includes('ACTUAL SPENDING')&&htmlCard.includes('$95.00')&&htmlCard.includes('$35.00')&&htmlCard.includes('$300.00'),'card target reserved spent');assert(n.overview(t).includes('$95.00')&&n.budgetSpendingSummary().includes('$100.00'),'overview and monthly summary');
 assert(!n.budgetCategory(h,s),'holding is not a purpose category');b.spendingCategory=c.id;c.name='Food shopping';b.name='Household';assert(n.budgetSpending(b,s,now).total===9500,'explicit stable category ID survives rename');b.spendingCategory='';assert(n.budgetSpending(b,s,now)===null,'explicit no link');b.spendingCategory=c.id;let clone=n.validate(n.upgrade(JSON.parse(JSON.stringify(s))));assert(n.budgetSpending(clone.budgets.find(x=>x.id===b.id),clone,now).total===9500,'backup preserves link');let bad=false;try{clone.budgets[0].spendingCategory='invalid';n.validate(clone)}catch(_){bad=true}assert(bad,'invalid category rejected');
 b.cadence='daily';assert(n.budgetSpending(b,s,now).label==='Today','daily display period');b.cadence='weekly';assert(n.budgetSpending(b,s,now).label==='This week','weekly display period');assert(n.budgetCategoryField(b).includes('spendingCategory')&&!n.budgetCategoryField(b).includes('name="spendingCategory" required'),'optional editable link');
 return ['zero reserve purchase','all sources and category isolation','aggregate no double counting','funding unchanged','card and overview totals','holding exclusion','stable link and no link','backup link validation','period and editor'];
}
const before=cp.execFileSync('git',['show','0d9566b593a9b0e3e97231cc21fdacfdd3e98b5f:index.html'],{encoding:'utf8',maxBuffer:2*1024*1024});
const args=[before,...['index.html','exercises.js','movements.js','sw.js','exercise-anatomy.js'].map(p=>fs.readFileSync(p,'utf8'))];const video=fs.readFileSync('exercise-video.js','utf8'),refs=fs.readFileSync('exercise-references.js','utf8');console.log([...run(...args),...check112(...args),...check114(args[1],args[2],args[3]),...checkAnatomy(args[1],args[2],args[3],args[5],args[4]),...checkVideo(args[1],args[2],args[3],args[5],video,args[4]),...check115(args[1],args[2],args[3],args[5],video,refs,args[4]),...check116(args[1],args[2],args[3],args[5],video,refs,args[4]),...check1162(args[1],args[2],args[3],args[5],video,refs,args[4]),...check117(args[1],args[2],args[3],args[5],video,refs,args[4]),...check118(args[1],args[2],args[3],args[5],video,refs,args[4]),...check119(args[1],args[2],args[3],args[5],video,refs,args[4]),...check1110(args[1],args[2],args[3],args[5],video,refs,args[4]),...check11101(args[1]),...check11102(args[1]),...check11103(args[1]),...check11104(args[1],args[2],args[3],args[5],video,refs)].map(x=>'PASS '+x).join('\n'));

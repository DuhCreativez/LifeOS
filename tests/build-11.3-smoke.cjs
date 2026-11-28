// node tests/build-11.3-smoke.cjs (requires historical 11.2.1 commit)
const fs=require("node:fs"),cp=require("node:child_process");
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
 assert(worker.includes('"./movements.js"')&&worker.includes("11.3.0"),"offline asset revision");Function(worker);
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


function check113(before,after,legacy,movement,worker,priorMovement){
 const a=boot(before,legacy,priorMovement),b=boot(after,legacy,movement),o=a.api,n=b.api,prior=o.exerciseCatalog(),cat=n.exerciseCatalog();
 equal(prior.length,950,"previous catalog size");equal(cat.slice(0,950),prior,"all previous records byte-equivalent in catalog");const added=cat.slice(950);equal(added.length,58,"new records");
 const groups={"Martial arts":9,"Yoga":12,"Pilates":10,"Functional movement":8,"Balance":3,"Mobility":5,"Physiotherapy":9,"Recovery":2};
 for(const [discipline,count] of Object.entries(groups)){equal(n.filterExercises(added,{q:"",discipline}).length,count,"discipline "+discipline)}
 assert(added.every(x=>x.movement.source.url.startsWith("https://")&&x.movement.generatorEligible===false&&x.movement.clinicalReview==="not-reviewed"),"source and eligibility");
 assert(added.filter(x=>x.movement.discipline==="Physiotherapy").every(x=>x.movement.prerequisites.length),"clinician-directed labels");
 assert(n.filterExercises(cat,{q:"zenkutsu dachi"}).some(x=>x.id==="movement:karate-front-stance"),"karate alias");
 assert(n.filterExercises(cat,{q:"tadasana"}).some(x=>x.id==="movement:yoga-mountain"),"yoga alias");
 const s=n.upgrade(n.fresh());for(const [id,mode] of [["movement:functional-wall-press","strength"],["movement:boxing-shadow-round","cardio"],["movement:pilates-hundred","timed"],["movement:recovery-seated-breath","timed"]]){
 const x=n.addExerciseToDraft(s,cat.find(v=>v.id===id));equal(x.mode,mode,"recording mode");if(mode==="strength")x.sets[0].reps=5;else x.sets[0].duration=2;
 }n.finishWorkout(s);n.validate(n.upgrade(JSON.parse(JSON.stringify(s))));equal(s.health[0].exercises.length,4,"new movement logging");
 const r={id:"new-routine",name:"Mixed movement",items:[{exerciseId:"movement:yoga-mountain",sets:1,reps:null},{exerciseId:"movement:functional-wall-press",sets:2,reps:5}]};s.routines=[r];n.validateRoutineData(s);equal(n.makeRoutineDraft(r,s).exercises.map(x=>x.exerciseId),r.items.map(x=>x.exerciseId),"new manual routine");
 const scripts=h=>[...h.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]);equal(scripts(before),scripts(after),"application script identity");
 return ["950 prior records identical","58 added records and 8 discipline counts","source and eligibility metadata","clinician directed prerequisites","karate and yoga alias search","strength/cardio/timed logs","new mixed routine","application JavaScript identity"];
}
const prior=path=>cp.execFileSync("git",["show","42b5755a383f1a6991106492a0169122206c7fba:"+path],{encoding:"utf8",maxBuffer:2*1024*1024});
const args=[prior("index.html"),...["index.html","exercises.js","movements.js","sw.js"].map(path=>fs.readFileSync(path,"utf8")),prior("movements.js")];
console.log([...run(...args),...check112(...args),...check113(...args)].map(x=>"PASS "+x).join("\n"));

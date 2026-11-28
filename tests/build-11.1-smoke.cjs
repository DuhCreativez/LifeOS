// Run: node tests/build-11.1-smoke.cjs with baseline git history available.
const fs=require("node:fs"),cp=require("node:child_process");
const assert=(v,m)=>{if(!v)throw Error(m)},equal=(a,b,m)=>assert(JSON.stringify(a)===JSON.stringify(b),m);
function boot(html,legacy,movement){
 const root={};Function("globalThis",legacy)(root);if(movement)Function("globalThis",movement)(root);
 const all=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean);all.forEach(s=>Function(s));
 const code=all[0],i=code.indexOf("document.addEventListener('submit',");assert(i>0,"test boundary");
 const nodes={},document={getElementById:id=>nodes[id]||(nodes[id]={}),querySelector:()=>null},window={addEventListener(){}},localStorage={getItem(){return null},setItem(){}};
 const api=Function("globalThis","document","window","localStorage",code.slice(0,i)+"\nreturn {state,storageOK,exerciseCatalog,filterExercises,generateRoutine,addExerciseToDraft,finishWorkout,validate,upgrade,fresh,routineItems,makeRoutineDraft,validateRoutineData,pgProfile,pgRecords,bpMatches,workoutSet,totals};")(root,document,window,localStorage);return {root,api};
}
function run(before,after,legacy,movement,worker){
 const a=boot(before,legacy,null),b=boot(after,legacy,movement),o=a.api,n=b.api,base=a.root.LIFEOS_EXERCISES;
 assert(o.storageOK&&n.storageOK,"fresh state validation");equal(base.length,889,"legacy count");equal(n.exerciseCatalog().length,894,"pilot count");equal(n.exerciseCatalog().slice(0,889),base,"legacy records unchanged");assert(new Set(n.exerciseCatalog().map(x=>x.id)).size===894,"unique IDs");
 const p=b.root.LIFEOS_MOVEMENT_CATALOG;assert(p.pilot.every(x=>x.movement.generatorEligible===false),"generator gate");
 for(const broken of [[p.pilot[0],p.pilot[0]],[{...p.pilot[0],movement:{...p.pilot[0].movement,generatorEligible:true}}]]){let rejected=false;try{p.validate(broken,base)}catch(e){rejected=true}assert(rejected,"invalid metadata rejected")}
 const f={q:"bench press",category:"strength",equipment:"",muscle:"",level:"",custom:false};equal(o.filterExercises(o.exerciseCatalog(),f),n.filterExercises(n.exerciseCatalog(),f),"legacy search");
 assert(n.filterExercises(n.exerciseCatalog(),{q:"tandem stance"}).some(x=>x.id==="movement:supported-tandem-stand"),"alias search");
 const custom={id:"custom:test",name:"Seated hip march",category:"strength",equipment:"body only",primary:[],secondary:[],level:"custom"};assert(p.merge(base,[custom]).length===895,"custom collision preserves IDs");
 const gen={objective:"mixed",minutes:"30",level:"beginner",equipment:"",muscle:"",exclude:""};equal(o.generateRoutine(gen,o.exerciseCatalog(),()=>.25),n.generateRoutine(gen,n.exerciseCatalog(),()=>.25),"generator parity");
 const s=n.upgrade(n.fresh()),bench=base.find(x=>x.category==="strength"&&/bench press/i.test(x.name));assert(bench,"bench exercise");
 let x=n.addExerciseToDraft(s,bench);x.sets[0].reps=8;x.sets[0].weight=135;assert(n.workoutSet(x,x.sets[0],0).includes("Load"),"weight UI");n.finishWorkout(s);n.validate(s);assert(s.health.length===1&&s.health[0].exercises[0].sets[0].weight===135,"lift saved");
 const r={id:"routine-test",name:"Test routine",items:[{exerciseId:bench.id,sets:3,reps:8}]};s.routines=[r];n.validateRoutineData(s);r.items[0].reps=10;n.validateRoutineData(s);assert(n.makeRoutineDraft(r,s).exercises[0].plan.reps===10,"routine reuse");
 let y=n.addExerciseToDraft(s,p.pilot[0]);y.sets[0].duration=2;assert(y.mode==="timed","timed log");n.finishWorkout(s);n.validate(s);
 const restored=JSON.parse(JSON.stringify(s));n.validate(n.upgrade(restored));assert(restored.health.length===2,"backup roundtrip");
 const oldState=o.upgrade(o.fresh());oldState.routines=[{id:"legacy-routine",name:"Legacy",items:[{exerciseId:bench.id,sets:2,reps:6}]}];o.validate(oldState);n.validate(n.upgrade(JSON.parse(JSON.stringify(oldState))));
 assert(n.bpMatches(p.pilot[0],{type:"exercise",target:p.pilot[0].id}),"restriction matching");equal(n.totals(s),o.totals(s),"financial totals parity");
 assert(worker.includes('"./movements.js"')&&worker.includes("11.1.0"),"offline asset revision");Function(worker);
 return ["syntax","legacy data/IDs","pilot validation","search/aliases","custom IDs","generator parity","strength logging","routine edit/reuse","timed logging","backup roundtrip and legacy routine","restriction ID","financial parity","offline asset"];
}
const baseline=cp.execFileSync("git",["show","7c2dc6a75fd91089139b90060a70fb3300886549:index.html"],{encoding:"utf8",maxBuffer:2*1024*1024});
console.log(run(baseline,...["index.html","exercises.js","movements.js","sw.js"].map(path=>cp.execFileSync("git",["show","021862b20872e61b5fbd3baf9d4d2b6e67cc22e1:"+path],{encoding:"utf8",maxBuffer:2*1024*1024}))).join("\nPASS "));

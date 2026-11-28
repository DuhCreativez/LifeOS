/* LifeOS movement metadata schema 1. Source-linked pilot; not clinically reviewed. */
(function(root){
"use strict";
const schemaVersion=1;
const sources={
 sitting:{publisher:"NHS",title:"Sitting exercises",url:"https://www.nhs.uk/live-well/exercise/sitting-exercises/"},
 balance:{publisher:"NHS",title:"Balance exercises",url:"https://www.nhs.uk/live-well/exercise/balance-exercises/"},
 otago:{publisher:"Royal Orthopaedic Hospital NHS Foundation Trust",title:"Otago Strength and Balance exercises",url:"https://roh.nhs.uk/services-information/therapy/otago-strength-and-balance-exercises"}
};
const make=(id,name,category,equipment,primary,secondary,source,section,aliases,purposes,regions,patterns,posture,support,metrics,load,balance)=>({
 id:"movement:"+id,name,category,equipment,primary,secondary,level:"beginner",
 movement:{schemaVersion,discipline:"general movement",style:null,kind:"movement",aliases,purposes,regions,patterns,posture,intensity:null,impact:"low",support,metrics,load,balance,range:null,prerequisites:[],variants:[],restrictionTags:[],sequence:[],source:{...sources[source],section,accessed:"2026-11-28",license:"reference only; no source instructions or media reproduced"},review:"source-linked",clinicalReview:"not-reviewed",generatorEligible:false,evidenceScope:"movement identity only; demands are preliminary editorial tags"}
});
const pilot=[
 make("seated-hip-march","Seated hip march","mobility","chair",["quadriceps"],[],"sitting","Hip marching",["chair march","hip marching"],["mobility","strength"],["hip","thigh"],["hip flexion"],"seated","stable chair",["reps","duration"],"bodyweight limb","seated"),
 make("seated-ankle-point-flex","Seated ankle point and flex","mobility","chair",["calves"],["quadriceps"],"sitting","Ankle stretch",["ankle pumps","ankle stretch"],["mobility"],["ankle","foot","thigh"],["ankle plantarflexion","ankle dorsiflexion","knee extension"],"seated","stable chair",["reps","duration"],"bodyweight limb","seated"),
 make("seated-chest-opening","Seated chest opening","stretching","chair",["chest"],["shoulders"],"sitting","Chest stretch",["seated chest stretch"],["flexibility","mobility"],["chest","shoulder"],["shoulder horizontal abduction","thoracic extension"],"seated","stable chair",["duration","reps"],"unloaded","seated"),
 make("sideways-walking","Sideways walking","balance","body only",["glutes","quadriceps"],["calves","adductors"],"balance","Sideways walking",["lateral stepping","side steps"],["balance","coordination"],["hip","knee","ankle","foot"],["lateral stepping","weight shifting"],"standing","wall or stable support nearby",["reps","duration"],"bodyweight","dynamic"),
 make("supported-tandem-stand","Supported heel-to-toe stand","balance","other",["calves"],["glutes"],"otago","Heel toe standing - hold support",["tandem stance","heel toe standing"],["balance"],["hip","knee","ankle","foot"],["narrow stance","static balance"],"standing","fixed support",["duration"],"bodyweight","static")
];
function validate(records,base=[]){
 if(!Array.isArray(records))throw Error("Movement catalog must be an array");
 const ids=new Set(base.map(x=>x.id)),names=new Set(base.map(x=>x.name.trim().toLowerCase())),known=new Set(records.map(x=>x?.id));
 const list=v=>Array.isArray(v)&&v.every(x=>typeof x==="string"&&x.trim()),str=v=>typeof v==="string"&&!!v.trim();
 for(const x of records){
 const m=x?.movement,s=m?.source;
 if(!x||!str(x.id)||!/^movement:[a-z0-9-]+$/.test(x.id)||ids.has(x.id)||!str(x.name)||names.has(x.name.trim().toLowerCase())||!str(x.category)||!str(x.equipment)||!str(x.level)||!list(x.primary)||!list(x.secondary))throw Error("Invalid or duplicate movement: "+(x?.id||"?"));
 if(!m||m.schemaVersion!==schemaVersion||!str(m.discipline)||!["movement","form"].includes(m.kind)||!["source-linked","unreviewed"].includes(m.review)||m.clinicalReview!=="not-reviewed"||m.generatorEligible!==false||!["posture","impact","support","load","balance","evidenceScope"].every(k=>str(m[k]))||!["aliases","purposes","regions","patterns","metrics","prerequisites","variants","restrictionTags","sequence"].every(k=>list(m[k]))||!m.metrics.length||!s||!["publisher","title","section","license","accessed"].every(k=>str(s[k]))||!/^https:\/\//.test(s.url))throw Error("Incomplete movement metadata: "+x.id);
 if(m.kind==="movement"&&m.sequence.length||m.kind==="form"&&(!m.sequence.length||m.sequence.some(id=>id===x.id||!known.has(id))))throw Error("Invalid sequence: "+x.id);
 ids.add(x.id);names.add(x.name.trim().toLowerCase());
 }return records;
}
function merge(base,custom=[],records=pilot){
 const ids=new Set([...base,...custom].map(x=>x.id));
 return [...base,...validate(records,base).filter(x=>!ids.has(x.id)),...custom];
}
root.LIFEOS_MOVEMENT_CATALOG=Object.freeze({schemaVersion,pilot,validate,merge});
})(globalThis);

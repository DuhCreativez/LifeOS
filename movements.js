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
pilot.push(...[{"id":"movement:bad-open","name":"Baduanjin · Opening posture","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["预备势","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle"],"patterns":["standing"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["standing"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"预备势","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-1","name":"Baduanjin · Two hands lift the sky","category":"mobility","equipment":"body only","primary":["shoulders"],"secondary":["middle back"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["两手托天理三焦","hold up heaven","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["shoulder","upperBack"],"patterns":["overhead reach"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["overhead reach"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"两手托天理三焦","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-2","name":"Baduanjin · Draw the bow","category":"mobility","equipment":"body only","primary":["shoulders","quadriceps"],"secondary":["glutes","middle back"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["左右开弓似射雕","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["shoulder","hip","knee","lowerBack"],"patterns":["wide stance","arm reach","trunk rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["wide stance","arm reach","trunk rotation"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"左右开弓似射雕","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-3","name":"Baduanjin · One hand up, one down","category":"mobility","equipment":"body only","primary":["shoulders"],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["调理脾胃须单举","raise one hand","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["shoulder","upperBack"],"patterns":["overhead reach"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["overhead reach"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"调理脾胃须单举","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-4","name":"Baduanjin · Look back","category":"mobility","equipment":"body only","primary":["neck"],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["五劳七伤往后瞧","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["neck"],"patterns":["neck rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["neck rotation"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"五劳七伤往后瞧","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-5","name":"Baduanjin · Sway head and tail","category":"mobility","equipment":"body only","primary":["quadriceps","abdominals"],"secondary":["glutes"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["摇头摆尾去心火","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["lowerBack","hip","knee","neck"],"patterns":["trunk rotation","wide stance","trunk bending"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["trunk rotation","wide stance","trunk bending"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"摇头摆尾去心火","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-6","name":"Baduanjin · Reach toward the feet","category":"mobility","equipment":"body only","primary":["hamstrings","lower back"],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["两手攀足固肾腰","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["lowerBack","hip","thigh"],"patterns":["forward bend","hip flexion"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["forward bend","hip flexion"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"两手攀足固肾腰","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-7","name":"Baduanjin · Clench fists and gaze","category":"mobility","equipment":"body only","primary":["quadriceps","shoulders"],"secondary":["glutes","forearms"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["攒拳怒目增气力","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["shoulder","elbow","wrist","hip","knee"],"patterns":["wide stance","controlled punch"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["wide stance","controlled punch"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"攒拳怒目增气力","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-8","name":"Baduanjin · Heel rises and settling","category":"mobility","equipment":"body only","primary":["calves"],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["背后七颠百病消","seven bounces","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["ankle","foot","calf"],"patterns":["heel raise","standing balance"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["heel raise","standing balance"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"背后七颠百病消","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-close","name":"Baduanjin · Closing posture","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"movement","aliases":["收势","Baduanjin"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle"],"patterns":["standing"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["standing"],"sequence":[],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"收势","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:bad-form","name":"Baduanjin — complete Eight Brocades","category":"mobility","equipment":"body only","primary":["shoulders","quadriceps","neck","abdominals","hamstrings","lower back","calves"],"secondary":["middle back","glutes","forearms"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Baduanjin","kind":"form","aliases":["Ba Duan Jin","Baduajin","Eight Brocades","Eight section brocade","八段锦","Qigong"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","shoulder","upperBack","lowerBack","neck","thigh","elbow","wrist","foot","calf"],"patterns":["standing","overhead reach","wide stance","arm reach","trunk rotation","neck rotation","trunk bending","forward bend","hip flexion","controlled punch","heel raise","standing balance"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["standing","overhead reach","wide stance","arm reach","trunk rotation","neck rotation","trunk bending","forward bend","hip flexion","controlled punch","heel raise","standing balance"],"sequence":["movement:bad-open","movement:bad-1","movement:bad-2","movement:bad-3","movement:bad-4","movement:bad-5","movement:bad-6","movement:bad-7","movement:bad-8","movement:bad-close"],"source":{"publisher":"China Medical University / Tai Chi Wuji","title":"Standing Baduanjin","url":"https://www.cmu.edu.tw/news_detail.php?id=4536","reference":"https://www.taichiwuji.com/qigong-routines/baduanjin/","section":"Complete sequence","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"sequence reference, not an instructional or individually reviewed clinical program"}},{"id":"movement:tai-01","name":"Tai Chi 24 · Commencing form","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["起势","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"起势","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-02","name":"Tai Chi 24 · Part wild horse's mane","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["左右野马分鬃","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","forward step"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","forward step"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"左右野马分鬃","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-03","name":"Tai Chi 24 · White crane spreads wings","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["白鹤亮翅","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"白鹤亮翅","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-04","name":"Tai Chi 24 · Brush knee and twist step","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["左右搂膝拗步","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","trunk rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","trunk rotation"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"左右搂膝拗步","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-05","name":"Tai Chi 24 · Play the lute","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["手挥琵琶","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"手挥琵琶","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-06","name":"Tai Chi 24 · Repulse monkey","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["左右倒卷肱","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","backward step","trunk rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","backward step","trunk rotation"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"左右倒卷肱","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-07","name":"Tai Chi 24 · Grasp bird's tail — left","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["左揽雀尾","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"左揽雀尾","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-08","name":"Tai Chi 24 · Grasp bird's tail — right","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["右揽雀尾","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"右揽雀尾","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-09","name":"Tai Chi 24 · Single whip","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["单鞭","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"单鞭","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-10","name":"Tai Chi 24 · Cloud hands","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["云手","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","lateral step","trunk rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","lateral step","trunk rotation"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"云手","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-12","name":"Tai Chi 24 · High pat on horse","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["高探马","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"高探马","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-13","name":"Tai Chi 24 · Right heel kick","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["右蹬脚","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","single-leg balance","kick"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","single-leg balance","kick"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"右蹬脚","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-14","name":"Tai Chi 24 · Double peaks","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["双峰贯耳","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","arm reach"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","arm reach"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"双峰贯耳","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-15","name":"Tai Chi 24 · Turn and left heel kick","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["转身左蹬脚","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","single-leg balance","kick","turn"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","single-leg balance","kick","turn"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"转身左蹬脚","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-16","name":"Tai Chi 24 · Left low posture and one-leg stand","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["左下势独立","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","deep stance","single-leg balance"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","deep stance","single-leg balance"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"左下势独立","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-17","name":"Tai Chi 24 · Right low posture and one-leg stand","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["右下势独立","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","deep stance","single-leg balance"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","deep stance","single-leg balance"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"右下势独立","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-18","name":"Tai Chi 24 · Fair lady works shuttles","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["左右穿梭","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","overhead reach","turn"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","overhead reach","turn"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"左右穿梭","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-19","name":"Tai Chi 24 · Needle at sea bottom","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["海底针","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","forward bend"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","forward bend"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"海底针","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-20","name":"Tai Chi 24 · Fan through back","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["闪通臂","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","arm reach"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","arm reach"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"闪通臂","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-21","name":"Tai Chi 24 · Turn, deflect, parry and punch","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["转身搬拦捶","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","turn","controlled punch"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","turn","controlled punch"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"转身搬拦捶","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-22","name":"Tai Chi 24 · Apparent close","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["如封似闭","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"如封似闭","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-23","name":"Tai Chi 24 · Cross hands","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["十字手","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"十字手","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-24","name":"Tai Chi 24 · Closing form","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"movement","aliases":["收势","Tai Chi 24"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"收势","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:tai-form","name":"Tai Chi — simplified 24-form","category":"balance","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Tai Chi","style":"Tai Chi 24","kind":"form","aliases":["Taiji","Taijiquan","Yang style","24 posture","二十四式简化太极拳"],"purposes":["movement practice","coordination","balance"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","forward step","trunk rotation","backward step","lateral step","single-leg balance","kick","arm reach","turn","deep stance","overhead reach","forward bend","controlled punch"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","forward step","trunk rotation","backward step","lateral step","single-leg balance","kick","arm reach","turn","deep stance","overhead reach","forward bend","controlled punch"],"sequence":["movement:tai-01","movement:tai-02","movement:tai-03","movement:tai-04","movement:tai-05","movement:tai-06","movement:tai-07","movement:tai-08","movement:tai-09","movement:tai-10","movement:tai-09","movement:tai-12","movement:tai-13","movement:tai-14","movement:tai-15","movement:tai-16","movement:tai-17","movement:tai-18","movement:tai-19","movement:tai-20","movement:tai-21","movement:tai-22","movement:tai-23","movement:tai-24"],"source":{"publisher":"Tai Chi Wuji / Gu Feng Tai Chi","title":"Simplified 24-form Tai Chi","url":"https://www.taichiwuji.com/forms/24-step-tai-chi/","reference":"https://gufengtaichi.org/class-info/styles-and-forms/standard-forms/","section":"Complete sequence","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"sequence reference, not an instructional or individually reviewed clinical program"}},{"id":"movement:liu-xu","name":"Liu Zi Jue · Xu sound","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Liu Zi Jue","kind":"movement","aliases":["嘘","six sounds","Liu Zi Jue"],"purposes":["movement practice","coordination"],"regions":[],"patterns":["breath and sound coordination"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["breath and sound coordination"],"sequence":[],"source":{"publisher":"Toronto Health Qigong Association","title":"Liu Zi Jue","url":"https://www.thqa.ca/programs/health-qigong-core/liu-zi-jue","section":"嘘","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:liu-he","name":"Liu Zi Jue · He sound","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Liu Zi Jue","kind":"movement","aliases":["呵","six sounds","Liu Zi Jue"],"purposes":["movement practice","coordination"],"regions":[],"patterns":["breath and sound coordination"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["breath and sound coordination"],"sequence":[],"source":{"publisher":"Toronto Health Qigong Association","title":"Liu Zi Jue","url":"https://www.thqa.ca/programs/health-qigong-core/liu-zi-jue","section":"呵","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:liu-hu","name":"Liu Zi Jue · Hu sound","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Liu Zi Jue","kind":"movement","aliases":["呼","six sounds","Liu Zi Jue"],"purposes":["movement practice","coordination"],"regions":[],"patterns":["breath and sound coordination"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["breath and sound coordination"],"sequence":[],"source":{"publisher":"Toronto Health Qigong Association","title":"Liu Zi Jue","url":"https://www.thqa.ca/programs/health-qigong-core/liu-zi-jue","section":"呼","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:liu-si","name":"Liu Zi Jue · Si sound","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Liu Zi Jue","kind":"movement","aliases":["呬","six sounds","Liu Zi Jue"],"purposes":["movement practice","coordination"],"regions":[],"patterns":["breath and sound coordination"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["breath and sound coordination"],"sequence":[],"source":{"publisher":"Toronto Health Qigong Association","title":"Liu Zi Jue","url":"https://www.thqa.ca/programs/health-qigong-core/liu-zi-jue","section":"呬","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:liu-chui","name":"Liu Zi Jue · Chui sound","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Liu Zi Jue","kind":"movement","aliases":["吹","six sounds","Liu Zi Jue"],"purposes":["movement practice","coordination"],"regions":[],"patterns":["breath and sound coordination"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["breath and sound coordination"],"sequence":[],"source":{"publisher":"Toronto Health Qigong Association","title":"Liu Zi Jue","url":"https://www.thqa.ca/programs/health-qigong-core/liu-zi-jue","section":"吹","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:liu-xi","name":"Liu Zi Jue · Xi sound","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Liu Zi Jue","kind":"movement","aliases":["嘻","six sounds","Liu Zi Jue"],"purposes":["movement practice","coordination"],"regions":[],"patterns":["breath and sound coordination"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["breath and sound coordination"],"sequence":[],"source":{"publisher":"Toronto Health Qigong Association","title":"Liu Zi Jue","url":"https://www.thqa.ca/programs/health-qigong-core/liu-zi-jue","section":"嘻","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:liu-form","name":"Liu Zi Jue — Six Sounds practice","category":"mobility","equipment":"body only","primary":[],"secondary":[],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Liu Zi Jue","kind":"form","aliases":["Six Healing Sounds","六字诀","Qigong"],"purposes":["movement practice","coordination"],"regions":[],"patterns":["breath and sound coordination"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["breath and sound coordination"],"sequence":["movement:liu-xu","movement:liu-he","movement:liu-hu","movement:liu-si","movement:liu-chui","movement:liu-xi"],"source":{"publisher":"Toronto Health Qigong Association","title":"Liu Zi Jue","url":"https://www.thqa.ca/programs/health-qigong-core/liu-zi-jue","section":"Complete sequence","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"sequence reference, not an instructional or individually reviewed clinical program"}},{"id":"movement:wu-open","name":"Wu Qin Xi · Opening","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["起势","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"起势","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-tiger-lift","name":"Wu Qin Xi · Tiger lifting","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["虎举","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","overhead reach"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","overhead reach"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"虎举","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-tiger-pounce","name":"Wu Qin Xi · Tiger pouncing","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["虎扑","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","forward bend"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","forward bend"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"虎扑","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-transition","name":"Wu Qin Xi · Side raise transition","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["侧举调息","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"侧举调息","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-deer-turn","name":"Wu Qin Xi · Deer turning","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["鹿抵","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","trunk rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","trunk rotation"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"鹿抵","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-deer-run","name":"Wu Qin Xi · Deer galloping","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["鹿奔","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","trunk flexion"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","trunk flexion"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"鹿奔","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-bear-roll","name":"Wu Qin Xi · Bear circling","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["熊运","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","trunk rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","trunk rotation"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"熊运","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-bear-sway","name":"Wu Qin Xi · Bear swaying","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["熊晃","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","trunk rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","trunk rotation"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"熊晃","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-ape-lift","name":"Wu Qin Xi · Ape lifting","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["猿提","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","neck"],"patterns":["weight shifting","heel raise","neck rotation"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","heel raise","neck rotation"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"猿提","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-ape-reach","name":"Wu Qin Xi · Ape reaching","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["猿摘","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","reach","turn"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","reach","turn"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"猿摘","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-bird-stretch","name":"Wu Qin Xi · Bird stretching","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["鸟伸","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack"],"patterns":["weight shifting","spinal extension","single-leg balance"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","spinal extension","single-leg balance"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"鸟伸","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-bird-fly","name":"Wu Qin Xi · Bird flying","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["鸟飞","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting","single-leg balance","overhead reach"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","single-leg balance","overhead reach"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"鸟飞","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-close","name":"Wu Qin Xi · Gathering and closing","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"movement","aliases":["引气归元","Wu Qin Xi"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder"],"patterns":["weight shifting"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration","reps"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting"],"sequence":[],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"引气归元","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"movement identity and sequence only; preliminary tags, not clinical advice"}},{"id":"movement:wu-form","name":"Wu Qin Xi — Five Animal Frolics","category":"mobility","equipment":"body only","primary":["quadriceps","glutes"],"secondary":["calves","shoulders"],"level":"all levels","movement":{"schemaVersion":1,"discipline":"Qigong","style":"Wu Qin Xi","kind":"form","aliases":["Five Animals","Five Animal Play","五禽戏"],"purposes":["movement practice","coordination"],"regions":["hip","knee","ankle","foot","shoulder","lowerBack","neck"],"patterns":["weight shifting","overhead reach","forward bend","trunk rotation","trunk flexion","heel raise","neck rotation","reach","turn","spinal extension","single-leg balance"],"posture":"standing","intensity":null,"impact":"not assessed","support":"not assessed; instructor guidance recommended","metrics":["duration"],"load":"bodyweight","balance":"varies","range":null,"prerequisites":[],"variants":[],"restrictionTags":["weight shifting","overhead reach","forward bend","trunk rotation","trunk flexion","heel raise","neck rotation","reach","turn","spinal extension","single-leg balance"],"sequence":["movement:wu-open","movement:wu-tiger-lift","movement:wu-tiger-pounce","movement:wu-transition","movement:wu-deer-turn","movement:wu-deer-run","movement:wu-transition","movement:wu-bear-roll","movement:wu-bear-sway","movement:wu-transition","movement:wu-ape-lift","movement:wu-ape-reach","movement:wu-transition","movement:wu-bird-stretch","movement:wu-bird-fly","movement:wu-close"],"source":{"publisher":"Tai Chi Wuji / British Health Qigong Association","title":"Wu Qin Xi","url":"https://www.taichiwuji.com/qigong-routines/wu-qin-xi/","reference":"https://healthqigong.org.uk/info/?page_alias=health_qigong_sets","section":"Complete sequence","accessed":"2026-11-28","license":"reference only; conventional names and original tags, no instructions or media copied"},"review":"source-linked","clinicalReview":"not-reviewed","generatorEligible":false,"evidenceScope":"sequence reference, not an instructional or individually reviewed clinical program"}}]);
// Build 11.3: source-linked expansion; no automatic-generation eligibility.
pilot.push(...[
  {
    "id": "movement:karate-front-stance",
    "name": "Karate · Front stance",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Goju Ryu karate",
      "kind": "movement",
      "aliases": [
        "zenkutsu dachi"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "split stance",
        "weight shifting"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "split stance",
        "weight shifting"
      ],
      "sequence": [],
      "source": {
        "publisher": "IOGKF New Zealand",
        "title": "Goju Ryu stances",
        "url": "https://karate.org.nz/about-iogkfnz/goju-ryu-karate/common-goju-ryu-phrases/karate-terms/stances-dachi-or-tachi/",
        "section": "Karate · Front stance",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:karate-back-stance",
    "name": "Karate · Back stance",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Goju Ryu karate",
      "kind": "movement",
      "aliases": [
        "kokutsu dachi"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "split stance",
        "weight shifting"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "split stance",
        "weight shifting"
      ],
      "sequence": [],
      "source": {
        "publisher": "IOGKF New Zealand",
        "title": "Goju Ryu stances",
        "url": "https://karate.org.nz/about-iogkfnz/goju-ryu-karate/common-goju-ryu-phrases/karate-terms/stances-dachi-or-tachi/",
        "section": "Karate · Back stance",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:karate-cat-stance",
    "name": "Karate · Cat stance",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Goju Ryu karate",
      "kind": "movement",
      "aliases": [
        "neko ashi dachi"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "asymmetric stance",
        "weight shifting"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "asymmetric stance",
        "weight shifting"
      ],
      "sequence": [],
      "source": {
        "publisher": "IOGKF New Zealand",
        "title": "Goju Ryu stances",
        "url": "https://karate.org.nz/about-iogkfnz/goju-ryu-karate/common-goju-ryu-phrases/karate-terms/stances-dachi-or-tachi/",
        "section": "Karate · Cat stance",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:karate-horse-stance",
    "name": "Karate · Horse stance",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Goju Ryu karate",
      "kind": "movement",
      "aliases": [
        "kiba dachi",
        "naifanchi dachi"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "wide stance",
        "isometric hold"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "wide stance",
        "isometric hold"
      ],
      "sequence": [],
      "source": {
        "publisher": "IOGKF New Zealand",
        "title": "Goju Ryu stances",
        "url": "https://karate.org.nz/about-iogkfnz/goju-ryu-karate/common-goju-ryu-phrases/karate-terms/stances-dachi-or-tachi/",
        "section": "Karate · Horse stance",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:karate-straddle-stance",
    "name": "Karate · Straddle stance",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Goju Ryu karate",
      "kind": "movement",
      "aliases": [
        "shiko dachi"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "wide stance",
        "deep stance"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "wide stance",
        "deep stance"
      ],
      "sequence": [],
      "source": {
        "publisher": "IOGKF New Zealand",
        "title": "Goju Ryu stances",
        "url": "https://karate.org.nz/about-iogkfnz/goju-ryu-karate/common-goju-ryu-phrases/karate-terms/stances-dachi-or-tachi/",
        "section": "Karate · Straddle stance",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:karate-crane-stance",
    "name": "Karate · Crane stance",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Goju Ryu karate",
      "kind": "movement",
      "aliases": [
        "sagiashi dachi"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "single-leg balance"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "single-leg balance"
      ],
      "sequence": [],
      "source": {
        "publisher": "IOGKF New Zealand",
        "title": "Goju Ryu stances",
        "url": "https://karate.org.nz/about-iogkfnz/goju-ryu-karate/common-goju-ryu-phrases/karate-terms/stances-dachi-or-tachi/",
        "section": "Karate · Crane stance",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:boxing-shadow-round",
    "name": "Boxing · Non-contact shadowboxing",
    "category": "cardio",
    "equipment": "body only",
    "primary": [
      "shoulders"
    ],
    "secondary": [
      "quadriceps",
      "glutes",
      "abdominals"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Non-contact boxing",
      "kind": "movement",
      "aliases": [
        "shadow boxing",
        "air boxing"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "shoulder",
        "elbow",
        "wrist",
        "hip",
        "knee",
        "ankle",
        "lowerBack"
      ],
      "patterns": [
        "arm movement",
        "footwork",
        "trunk rotation"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "arm movement",
        "footwork",
        "trunk rotation"
      ],
      "sequence": [],
      "source": {
        "publisher": "Quarry School",
        "title": "Shadow rounds and bag work",
        "url": "https://courses.quarry.space/boxing/shadow-rounds-and-bag-work/all/",
        "section": "Boxing · Non-contact shadowboxing",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:boxing-footwork",
    "name": "Boxing · Footwork practice",
    "category": "cardio",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Non-contact boxing",
      "kind": "movement",
      "aliases": [
        "boxing stepping",
        "advance retreat"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "stepping",
        "weight shifting"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "stepping",
        "weight shifting"
      ],
      "sequence": [],
      "source": {
        "publisher": "Quarry School",
        "title": "Shadow rounds and bag work",
        "url": "https://courses.quarry.space/boxing/shadow-rounds-and-bag-work/all/",
        "section": "Boxing · Footwork practice",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:boxing-circling",
    "name": "Boxing · Circling footwork",
    "category": "cardio",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Martial arts",
      "style": "Non-contact boxing",
      "kind": "movement",
      "aliases": [
        "circle left",
        "circle right"
      ],
      "purposes": [
        "coordination",
        "conditioning"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "lateral stepping",
        "turn"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Non-contact practice; instructor guidance for unfamiliar movements"
      ],
      "variants": [],
      "restrictionTags": [
        "lateral stepping",
        "turn"
      ],
      "sequence": [],
      "source": {
        "publisher": "Quarry School",
        "title": "Shadow rounds and bag work",
        "url": "https://courses.quarry.space/boxing/shadow-rounds-and-bag-work/all/",
        "section": "Boxing · Circling footwork",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-mountain",
    "name": "Yoga · Mountain pose",
    "category": "balance",
    "equipment": "body only",
    "primary": [],
    "secondary": [
      "quadriceps",
      "glutes"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Tadasana"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "standing"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "standing"
      ],
      "sequence": [],
      "source": {
        "publisher": "Yoga.org",
        "title": "Pose index",
        "url": "https://yoga.org/poses/",
        "section": "Yoga · Mountain pose",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-tree",
    "name": "Yoga · Tree pose",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Vrksasana",
        "Vrikshasana"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "single-leg balance",
        "hip external rotation"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "single-leg balance",
        "hip external rotation"
      ],
      "sequence": [],
      "source": {
        "publisher": "Yoga.org",
        "title": "Pose index",
        "url": "https://yoga.org/poses/",
        "section": "Yoga · Tree pose",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-triangle",
    "name": "Yoga · Triangle pose",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "abdominals",
      "quadriceps"
    ],
    "secondary": [
      "shoulders"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Trikonasana"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "lowerBack",
        "shoulder",
        "knee"
      ],
      "patterns": [
        "wide stance",
        "lateral flexion",
        "arm reach"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "wide stance",
        "lateral flexion",
        "arm reach"
      ],
      "sequence": [],
      "source": {
        "publisher": "Yoga.org",
        "title": "Pose index",
        "url": "https://yoga.org/poses/",
        "section": "Yoga · Triangle pose",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-chair",
    "name": "Yoga · Chair pose",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Utkatasana"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "shoulder"
      ],
      "patterns": [
        "squat",
        "arm reach"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "squat",
        "arm reach"
      ],
      "sequence": [],
      "source": {
        "publisher": "Jacksonville Orthopaedic Institute",
        "title": "Yoga poses",
        "url": "https://www.joionline.net/library/yoga_poses/",
        "section": "Yoga · Chair pose",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-warrior-one",
    "name": "Yoga · Warrior I",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "shoulders"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Virabhadrasana I"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "shoulder"
      ],
      "patterns": [
        "split stance",
        "overhead reach"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "split stance",
        "overhead reach"
      ],
      "sequence": [],
      "source": {
        "publisher": "Jacksonville Orthopaedic Institute",
        "title": "Yoga poses",
        "url": "https://www.joionline.net/library/yoga_poses/",
        "section": "Yoga · Warrior I",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-warrior-two",
    "name": "Yoga · Warrior II",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "shoulders"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Virabhadrasana II"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "shoulder"
      ],
      "patterns": [
        "wide stance",
        "arm reach"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "wide stance",
        "arm reach"
      ],
      "sequence": [],
      "source": {
        "publisher": "Jacksonville Orthopaedic Institute",
        "title": "Yoga poses",
        "url": "https://www.joionline.net/library/yoga_poses/",
        "section": "Yoga · Warrior II",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-warrior-three",
    "name": "Yoga · Warrior III",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "shoulders"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Virabhadrasana III"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "shoulder",
        "lowerBack"
      ],
      "patterns": [
        "single-leg balance",
        "hip hinge",
        "arm reach"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "single-leg balance",
        "hip hinge",
        "arm reach"
      ],
      "sequence": [],
      "source": {
        "publisher": "Jacksonville Orthopaedic Institute",
        "title": "Yoga poses",
        "url": "https://www.joionline.net/library/yoga_poses/",
        "section": "Yoga · Warrior III",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-cat-cow",
    "name": "Yoga · Cat–cow",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals",
      "lower back"
    ],
    "secondary": [
      "shoulders"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Marjaryasana Bitilasana"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "neck",
        "upperBack",
        "lowerBack",
        "wrist",
        "knee"
      ],
      "patterns": [
        "spinal flexion",
        "spinal extension",
        "wrist loading"
      ],
      "posture": "quadruped",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "spinal flexion",
        "spinal extension",
        "wrist loading"
      ],
      "sequence": [],
      "source": {
        "publisher": "Jacksonville Orthopaedic Institute",
        "title": "Yoga poses",
        "url": "https://www.joionline.net/library/yoga_poses/",
        "section": "Yoga · Cat–cow",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-corpse",
    "name": "Yoga · Corpse pose",
    "category": "flexibility",
    "equipment": "body only",
    "primary": [],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Restorative yoga",
      "kind": "movement",
      "aliases": [
        "Savasana"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "general"
      ],
      "patterns": [
        "supine rest"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "supine rest"
      ],
      "sequence": [],
      "source": {
        "publisher": "Yoga.org",
        "title": "Pose index",
        "url": "https://yoga.org/poses/",
        "section": "Yoga · Corpse pose",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-constructive-rest",
    "name": "Yoga · Constructive rest",
    "category": "flexibility",
    "equipment": "body only",
    "primary": [],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Restorative yoga",
      "kind": "movement",
      "aliases": [
        "knees bent supine rest"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "knee",
        "lowerBack"
      ],
      "patterns": [
        "supine rest",
        "knee flexion"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "supine rest",
        "knee flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "Yoga.org",
        "title": "Pose index",
        "url": "https://yoga.org/poses/",
        "section": "Yoga · Constructive rest",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-reclined-bound-angle",
    "name": "Yoga · Reclined bound angle",
    "category": "flexibility",
    "equipment": "body only",
    "primary": [
      "adductors"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Restorative yoga",
      "kind": "movement",
      "aliases": [
        "Supta Baddha Konasana"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "knee"
      ],
      "patterns": [
        "hip external rotation"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip external rotation"
      ],
      "sequence": [],
      "source": {
        "publisher": "Yoga.org",
        "title": "Pose index",
        "url": "https://yoga.org/poses/",
        "section": "Yoga · Reclined bound angle",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:yoga-child",
    "name": "Yoga · Child's pose",
    "category": "flexibility",
    "equipment": "body only",
    "primary": [
      "lower back"
    ],
    "secondary": [
      "glutes"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Yoga",
      "style": "Hatha yoga",
      "kind": "movement",
      "aliases": [
        "Balasana"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "knee",
        "lowerBack",
        "ankle"
      ],
      "patterns": [
        "deep knee flexion",
        "hip flexion",
        "trunk flexion"
      ],
      "posture": "kneeling",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "deep knee flexion",
        "hip flexion",
        "trunk flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "Yoga.org",
        "title": "Pose index",
        "url": "https://yoga.org/poses/",
        "section": "Yoga · Child's pose",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-hundred",
    "name": "Pilates · Hundred",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "quadriceps"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [
        "the hundred"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "abdomen",
        "neck",
        "hip"
      ],
      "patterns": [
        "trunk flexion",
        "leg hold"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "trunk flexion",
        "leg hold"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Hundred",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-roll-up",
    "name": "Pilates · Roll up",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "lowerBack",
        "upperBack",
        "hip"
      ],
      "patterns": [
        "spinal flexion",
        "hip flexion"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "spinal flexion",
        "hip flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Roll up",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-leg-circle",
    "name": "Pilates · One-leg circle",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals",
      "quadriceps"
    ],
    "secondary": [],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [
        "single leg circle"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "abdomen"
      ],
      "patterns": [
        "hip circumduction"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip circumduction"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · One-leg circle",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-single-leg-stretch",
    "name": "Pilates · Single-leg stretch",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "quadriceps"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [
        "one leg stretch"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "neck",
        "abdomen"
      ],
      "patterns": [
        "hip flexion",
        "trunk flexion"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip flexion",
        "trunk flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Single-leg stretch",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-double-leg-stretch",
    "name": "Pilates · Double-leg stretch",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "quadriceps"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "shoulder",
        "abdomen",
        "neck"
      ],
      "patterns": [
        "hip flexion",
        "overhead reach",
        "trunk flexion"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip flexion",
        "overhead reach",
        "trunk flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Double-leg stretch",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-shoulder-bridge",
    "name": "Pilates · Shoulder bridge",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "glutes",
      "hamstrings"
    ],
    "secondary": [
      "abdominals"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "lowerBack",
        "knee"
      ],
      "patterns": [
        "hip extension"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip extension"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Shoulder bridge",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-spine-stretch",
    "name": "Pilates · Spine stretch",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "hamstrings"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "upperBack",
        "lowerBack",
        "hip"
      ],
      "patterns": [
        "spinal flexion"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "spinal flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Spine stretch",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-spine-twist",
    "name": "Pilates · Spine twist",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "upperBack",
        "lowerBack"
      ],
      "patterns": [
        "trunk rotation"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "trunk rotation"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Spine twist",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-saw",
    "name": "Pilates · Saw",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "hamstrings"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "upperBack",
        "lowerBack",
        "hip"
      ],
      "patterns": [
        "trunk rotation",
        "forward bend"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "trunk rotation",
        "forward bend"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Saw",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pilates-swimming",
    "name": "Pilates · Swimming",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "lower back",
      "glutes"
    ],
    "secondary": [
      "shoulders"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Pilates",
      "style": "Classical mat",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "lowerBack",
        "hip",
        "shoulder"
      ],
      "patterns": [
        "spinal extension",
        "alternating limb lift"
      ],
      "posture": "prone",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "spinal extension",
        "alternating limb lift"
      ],
      "sequence": [],
      "source": {
        "publisher": "BASI Pilates",
        "title": "Classical mat exercise names",
        "url": "https://www.basipilates.com/fitness/the-classical-pilates-mat-exercises-listed/",
        "section": "Pilates · Swimming",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-chair-rise",
    "name": "Sit-to-stand from chair",
    "category": "strength",
    "equipment": "chair",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Supported strength",
      "kind": "movement",
      "aliases": [
        "chair rise",
        "sit to stand"
      ],
      "purposes": [
        "strength",
        "functional movement"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle"
      ],
      "patterns": [
        "sit to stand"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable chair",
      "metrics": [
        "reps",
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "sit to stand"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Strength exercises",
        "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
        "section": "Sit-to-stand from chair",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-supported-mini-squat",
    "name": "Supported mini-squat",
    "category": "strength",
    "equipment": "chair",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Supported strength",
      "kind": "movement",
      "aliases": [
        "shallow chair supported squat"
      ],
      "purposes": [
        "strength",
        "functional movement"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "squat"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable chair",
      "metrics": [
        "reps",
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "squat"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Strength exercises",
        "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
        "section": "Supported mini-squat",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-supported-heel-rise",
    "name": "Supported heel raise",
    "category": "strength",
    "equipment": "chair",
    "primary": [
      "calves"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Supported strength",
      "kind": "movement",
      "aliases": [
        "supported calf raise"
      ],
      "purposes": [
        "strength",
        "functional movement"
      ],
      "regions": [
        "ankle",
        "foot",
        "calf"
      ],
      "patterns": [
        "heel raise"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable chair",
      "metrics": [
        "reps",
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "heel raise"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Strength exercises",
        "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
        "section": "Supported heel raise",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-side-leg-lift",
    "name": "Supported lateral leg lift",
    "category": "strength",
    "equipment": "chair",
    "primary": [
      "abductors",
      "glutes"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Supported strength",
      "kind": "movement",
      "aliases": [
        "standing hip abduction"
      ],
      "purposes": [
        "strength",
        "functional movement"
      ],
      "regions": [
        "hip",
        "pelvis"
      ],
      "patterns": [
        "hip abduction",
        "single-leg support"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable chair",
      "metrics": [
        "reps",
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip abduction",
        "single-leg support"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Strength exercises",
        "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
        "section": "Supported lateral leg lift",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-back-leg-lift",
    "name": "Supported backward leg lift",
    "category": "strength",
    "equipment": "chair",
    "primary": [
      "glutes",
      "hamstrings"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Supported strength",
      "kind": "movement",
      "aliases": [
        "standing hip extension"
      ],
      "purposes": [
        "strength",
        "functional movement"
      ],
      "regions": [
        "hip",
        "pelvis",
        "lowerBack"
      ],
      "patterns": [
        "hip extension",
        "single-leg support"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable chair",
      "metrics": [
        "reps",
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip extension",
        "single-leg support"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Strength exercises",
        "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
        "section": "Supported backward leg lift",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-wall-press",
    "name": "Wall press-up",
    "category": "strength",
    "equipment": "other",
    "primary": [
      "chest",
      "triceps"
    ],
    "secondary": [
      "shoulders"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Supported strength",
      "kind": "movement",
      "aliases": [
        "wall push-up"
      ],
      "purposes": [
        "strength",
        "functional movement"
      ],
      "regions": [
        "shoulder",
        "elbow",
        "wrist",
        "chest"
      ],
      "patterns": [
        "horizontal push",
        "wrist loading"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "wall",
      "metrics": [
        "reps",
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "horizontal push",
        "wrist loading"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Strength exercises",
        "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
        "section": "Wall press-up",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:balance-grapevine",
    "name": "Simple grapevine stepping",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Balance",
      "style": "Supported coordination",
      "kind": "movement",
      "aliases": [
        "cross-step walk"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "lateral stepping",
        "crossover step"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "wall or stable support nearby",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "lateral stepping",
        "crossover step"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Balance exercises",
        "url": "https://www.nhs.uk/live-well/exercise/balance-exercises/",
        "section": "Simple grapevine stepping",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:balance-supported-single-leg",
    "name": "Supported one-leg stand",
    "category": "balance",
    "equipment": "body only",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Balance",
      "style": "Supported coordination",
      "kind": "movement",
      "aliases": [
        "wall assisted single leg balance"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "single-leg balance"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "wall",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "single-leg balance"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Balance exercises",
        "url": "https://www.nhs.uk/live-well/exercise/balance-exercises/",
        "section": "Supported one-leg stand",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:balance-supported-step-up",
    "name": "Supported step-up",
    "category": "balance",
    "equipment": "other",
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Balance",
      "style": "Supported coordination",
      "kind": "movement",
      "aliases": [
        "rail assisted step up"
      ],
      "purposes": [
        "balance",
        "coordination"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle",
        "foot"
      ],
      "patterns": [
        "step up",
        "step down"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable step with rail",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "step up",
        "step down"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Balance exercises",
        "url": "https://www.nhs.uk/live-well/exercise/balance-exercises/",
        "section": "Supported step-up",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:mobility-side-bend",
    "name": "Standing sideways bend",
    "category": "stretching",
    "equipment": "body only",
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Mobility",
      "style": "General flexibility",
      "kind": "movement",
      "aliases": [
        "standing lateral bend"
      ],
      "purposes": [
        "movement practice",
        "flexibility"
      ],
      "regions": [
        "lowerBack",
        "hip"
      ],
      "patterns": [
        "lateral flexion"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "lateral flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Flexibility exercises",
        "url": "https://www.nhs.uk/live-well/exercise/flexibility-exercises/",
        "section": "Standing sideways bend",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:mobility-seated-neck-tilt",
    "name": "Seated lateral neck stretch",
    "category": "stretching",
    "equipment": "body only",
    "primary": [
      "neck"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Mobility",
      "style": "General flexibility",
      "kind": "movement",
      "aliases": [
        "neck side tilt"
      ],
      "purposes": [
        "movement practice",
        "flexibility"
      ],
      "regions": [
        "neck",
        "shoulder"
      ],
      "patterns": [
        "neck lateral flexion"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "neck lateral flexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Flexibility exercises",
        "url": "https://www.nhs.uk/live-well/exercise/flexibility-exercises/",
        "section": "Seated lateral neck stretch",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:mobility-wall-calf",
    "name": "Wall-supported calf stretch",
    "category": "stretching",
    "equipment": "other",
    "primary": [
      "calves"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Mobility",
      "style": "General flexibility",
      "kind": "movement",
      "aliases": [
        "standing calf stretch at wall"
      ],
      "purposes": [
        "movement practice",
        "flexibility"
      ],
      "regions": [
        "calf",
        "ankle"
      ],
      "patterns": [
        "ankle dorsiflexion"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "wall",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "ankle dorsiflexion"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Flexibility exercises",
        "url": "https://www.nhs.uk/live-well/exercise/flexibility-exercises/",
        "section": "Wall-supported calf stretch",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:mobility-ankle-rock",
    "name": "Standing toe-to-heel rocking",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "calves"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Mobility",
      "style": "Functional mobility",
      "kind": "movement",
      "aliases": [
        "plantarflexion dorsiflexion"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "ankle",
        "foot",
        "calf"
      ],
      "patterns": [
        "ankle plantarflexion",
        "ankle dorsiflexion",
        "weight shifting"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "ankle plantarflexion",
        "ankle dorsiflexion",
        "weight shifting"
      ],
      "sequence": [],
      "source": {
        "publisher": "American Council on Exercise",
        "title": "Functional mobility and stability exercises",
        "url": "https://www.acefitness.org/resources/pros/expert-articles/5007/improve-your-stability-and-mobility-with-these-functional-exercises/",
        "section": "Standing toe-to-heel rocking",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:mobility-walking-hip-openers",
    "name": "Walking hip openers",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "glutes",
      "adductors"
    ],
    "secondary": [
      "calves",
      "adductors"
    ],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Mobility",
      "style": "Functional mobility",
      "kind": "movement",
      "aliases": [],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "hip",
        "knee",
        "ankle"
      ],
      "patterns": [
        "hip circumduction",
        "stepping",
        "single-leg balance"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "hip circumduction",
        "stepping",
        "single-leg balance"
      ],
      "sequence": [],
      "source": {
        "publisher": "American Council on Exercise",
        "title": "Functional mobility and stability exercises",
        "url": "https://www.acefitness.org/resources/pros/expert-articles/5007/improve-your-stability-and-mobility-with-these-functional-exercises/",
        "section": "Walking hip openers",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-bird-dog",
    "name": "Bird dog",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "abdominals",
      "glutes",
      "lower back"
    ],
    "secondary": [
      "shoulders"
    ],
    "level": "intermediate",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Core stability",
      "kind": "movement",
      "aliases": [
        "quadruped opposite arm leg lift"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "lowerBack",
        "hip",
        "shoulder",
        "wrist",
        "knee"
      ],
      "patterns": [
        "opposite limb lift",
        "wrist loading",
        "trunk stabilization"
      ],
      "posture": "quadruped",
      "intensity": null,
      "impact": "not assessed",
      "support": "mat",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "opposite limb lift",
        "wrist loading",
        "trunk stabilization"
      ],
      "sequence": [],
      "source": {
        "publisher": "American Council on Exercise",
        "title": "Bird dog",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/14/bird-dog/",
        "section": "Bird dog",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:functional-rotational-reach",
    "name": "Supine rotational reach",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "middle back",
      "abdominals"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Functional movement",
      "style": "Core stability",
      "kind": "movement",
      "aliases": [
        "thoracic rotational reach"
      ],
      "purposes": [
        "movement practice",
        "mobility"
      ],
      "regions": [
        "upperBack",
        "lowerBack",
        "shoulder",
        "hip"
      ],
      "patterns": [
        "trunk rotation",
        "arm reach"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "trunk rotation",
        "arm reach"
      ],
      "sequence": [],
      "source": {
        "publisher": "American Council on Exercise",
        "title": "Functional mobility and stability exercises",
        "url": "https://www.acefitness.org/resources/pros/expert-articles/5007/improve-your-stability-and-mobility-with-these-functional-exercises/",
        "section": "Supine rotational reach",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:pt-wrist-extension",
    "name": "Supported active wrist extension",
    "category": "mobility",
    "equipment": "other",
    "primary": [
      "forearms"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Wrist range of motion",
      "kind": "movement",
      "aliases": [
        "table supported wrist raise"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "wrist",
        "forearm"
      ],
      "patterns": [
        "wrist extension"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "table",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "wrist extension"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Wrist range of movement",
        "url": "https://www.cuh.nhs.uk/patient-information/wrist-range-of-movement-exercises/",
        "section": "Supported active wrist extension",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-wrist-deviation",
    "name": "Active wrist side-to-side movement",
    "category": "mobility",
    "equipment": "other",
    "primary": [
      "forearms"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Wrist range of motion",
      "kind": "movement",
      "aliases": [
        "radial ulnar deviation"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "wrist",
        "forearm"
      ],
      "patterns": [
        "wrist deviation"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "wrist deviation"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Wrist range of movement",
        "url": "https://www.cuh.nhs.uk/patient-information/wrist-range-of-movement-exercises/",
        "section": "Active wrist side-to-side movement",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-wrist-assisted",
    "name": "Assisted wrist flexion and extension",
    "category": "mobility",
    "equipment": "other",
    "primary": [
      "forearms"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Wrist range of motion",
      "kind": "movement",
      "aliases": [
        "clasped hands wrist movement"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "wrist",
        "forearm"
      ],
      "patterns": [
        "wrist flexion",
        "wrist extension"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "table",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "wrist flexion",
        "wrist extension"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Wrist range of movement",
        "url": "https://www.cuh.nhs.uk/patient-information/wrist-range-of-movement-exercises/",
        "section": "Assisted wrist flexion and extension",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-quad-set",
    "name": "Static quadriceps contraction",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "quadriceps"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Knee movement",
      "kind": "movement",
      "aliases": [
        "quad set",
        "static quads"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "knee",
        "thigh"
      ],
      "patterns": [
        "isometric knee extension"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "isometric knee extension"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Early knee exercises",
        "url": "https://www.cuh.nhs.uk/patient-information/early-knee-exercises/",
        "section": "Static quadriceps contraction",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-short-arc-quad",
    "name": "Short-arc quadriceps extension",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "quadriceps"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Knee movement",
      "kind": "movement",
      "aliases": [
        "inner range quads"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "knee",
        "thigh"
      ],
      "patterns": [
        "knee extension"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "rolled towel",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "knee extension"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Early knee exercises",
        "url": "https://www.cuh.nhs.uk/patient-information/early-knee-exercises/",
        "section": "Short-arc quadriceps extension",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-supine-leg-raise",
    "name": "Supine straight-leg raise",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "quadriceps"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Knee movement",
      "kind": "movement",
      "aliases": [
        "straight leg raise"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "hip",
        "knee",
        "thigh"
      ],
      "patterns": [
        "hip flexion",
        "knee extension hold"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "hip flexion",
        "knee extension hold"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Early knee exercises",
        "url": "https://www.cuh.nhs.uk/patient-information/early-knee-exercises/",
        "section": "Supine straight-leg raise",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-seated-knee-extension",
    "name": "Unloaded seated knee extension",
    "category": "mobility",
    "equipment": "chair",
    "primary": [
      "quadriceps"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Knee movement",
      "kind": "movement",
      "aliases": [
        "long arc quad"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "knee",
        "thigh"
      ],
      "patterns": [
        "knee extension"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable chair",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "knee extension"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Early knee exercises",
        "url": "https://www.cuh.nhs.uk/patient-information/early-knee-exercises/",
        "section": "Unloaded seated knee extension",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-shoulder-wall-walk",
    "name": "Shoulder wall finger walk",
    "category": "mobility",
    "equipment": "other",
    "primary": [
      "shoulders"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Shoulder range of motion",
      "kind": "movement",
      "aliases": [
        "wall walk abduction"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "shoulder",
        "upperArm"
      ],
      "patterns": [
        "shoulder abduction",
        "overhead reach"
      ],
      "posture": "standing",
      "intensity": null,
      "impact": "not assessed",
      "support": "wall",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "shoulder abduction",
        "overhead reach"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Active shoulder movement",
        "url": "https://www.cuh.nhs.uk/patient-information/shoulder-range-of-movement-exercises-active/",
        "section": "Shoulder wall finger walk",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:pt-shoulder-external-rotation",
    "name": "Unloaded seated shoulder external rotation",
    "category": "mobility",
    "equipment": "body only",
    "primary": [
      "shoulders"
    ],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Physiotherapy",
      "style": "Shoulder range of motion",
      "kind": "movement",
      "aliases": [
        "active external rotation"
      ],
      "purposes": [
        "range of motion",
        "movement practice"
      ],
      "regions": [
        "shoulder",
        "upperArm"
      ],
      "patterns": [
        "shoulder external rotation"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "not assessed",
      "metrics": [
        "duration",
        "reps"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [
        "Use only when appropriate and advised by a qualified clinician"
      ],
      "variants": [],
      "restrictionTags": [
        "shoulder external rotation"
      ],
      "sequence": [],
      "source": {
        "publisher": "Cambridge University Hospitals NHS Foundation Trust",
        "title": "Active shoulder movement",
        "url": "https://www.cuh.nhs.uk/patient-information/shoulder-range-of-movement-exercises-active/",
        "section": "Unloaded seated shoulder external rotation",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated; clinician-directed reference, not a prescription"
    }
  },
  {
    "id": "movement:recovery-seated-breath",
    "name": "Seated comfortable breathing practice",
    "category": "mobility",
    "equipment": "chair",
    "primary": [],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Recovery",
      "style": "Breathing practice",
      "kind": "movement",
      "aliases": [
        "calm breathing",
        "relaxation breathing"
      ],
      "purposes": [
        "relaxation",
        "breathing practice"
      ],
      "regions": [
        "general"
      ],
      "patterns": [
        "breathing"
      ],
      "posture": "seated",
      "intensity": null,
      "impact": "not assessed",
      "support": "stable chair",
      "metrics": [
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "breathing"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Breathing exercises for stress",
        "url": "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
        "section": "Seated comfortable breathing practice",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  },
  {
    "id": "movement:recovery-supine-breath",
    "name": "Lying comfortable breathing practice",
    "category": "mobility",
    "equipment": "body only",
    "primary": [],
    "secondary": [],
    "level": "all levels",
    "movement": {
      "schemaVersion": 1,
      "discipline": "Recovery",
      "style": "Breathing practice",
      "kind": "movement",
      "aliases": [
        "supine breathing",
        "relaxation breathing"
      ],
      "purposes": [
        "relaxation",
        "breathing practice"
      ],
      "regions": [
        "general"
      ],
      "patterns": [
        "breathing"
      ],
      "posture": "supine",
      "intensity": null,
      "impact": "not assessed",
      "support": "comfortable surface",
      "metrics": [
        "duration"
      ],
      "load": "not assessed",
      "balance": "not assessed",
      "range": null,
      "prerequisites": [],
      "variants": [],
      "restrictionTags": [
        "breathing"
      ],
      "sequence": [],
      "source": {
        "publisher": "NHS",
        "title": "Breathing exercises for stress",
        "url": "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
        "section": "Lying comfortable breathing practice",
        "accessed": "2026-11-28",
        "license": "reference only; conventional names and original metadata; no instructions or media copied"
      },
      "review": "source-linked",
      "clinicalReview": "not-reviewed",
      "generatorEligible": false,
      "evidenceScope": "movement identity only; editorial demand tags not medically validated"
    }
  }
]);
function validate(records,base=[]){
 if(!Array.isArray(records))throw Error("Movement catalog must be an array");
 const ids=new Set(base.map(x=>x.id)),names=new Set(base.map(x=>x.name.trim().toLowerCase())),known=new Map(records.map(x=>[x?.id,x]));
 const list=v=>Array.isArray(v)&&v.every(x=>typeof x==="string"&&x.trim()),str=v=>typeof v==="string"&&!!v.trim();
 for(const x of records){
 const m=x?.movement,s=m?.source;
 if(!x||!str(x.id)||!/^movement:[a-z0-9-]+$/.test(x.id)||ids.has(x.id)||!str(x.name)||names.has(x.name.trim().toLowerCase())||!str(x.category)||!str(x.equipment)||!str(x.level)||!list(x.primary)||!list(x.secondary))throw Error("Invalid or duplicate movement: "+(x?.id||"?"));
 if(!m||m.schemaVersion!==schemaVersion||!str(m.discipline)||!["movement","form"].includes(m.kind)||!["source-linked","unreviewed"].includes(m.review)||m.clinicalReview!=="not-reviewed"||m.generatorEligible!==false||!["posture","impact","support","load","balance","evidenceScope"].every(k=>str(m[k]))||!["aliases","purposes","regions","patterns","metrics","prerequisites","variants","restrictionTags","sequence"].every(k=>list(m[k]))||!m.metrics.length||!s||!["publisher","title","section","license","accessed"].every(k=>str(s[k]))||!/^https:\/\//.test(s.url))throw Error("Incomplete movement metadata: "+x.id);
 if(m.kind==="movement"&&m.sequence.length||m.kind==="form"&&(!m.sequence.length||m.sequence.some(id=>id===x.id||!known.has(id)||known.get(id)?.movement?.kind!=='movement')))throw Error("Invalid sequence: "+x.id);
 ids.add(x.id);names.add(x.name.trim().toLowerCase());
 }return records;
}
function merge(base,custom=[],records=pilot){
 const ids=new Set([...base,...custom].map(x=>x.id));
 return [...base,...validate(records,base).filter(x=>!ids.has(x.id)),...custom];
}
root.LIFEOS_MOVEMENT_CATALOG=Object.freeze({schemaVersion,pilot,validate,merge});
})(globalThis);

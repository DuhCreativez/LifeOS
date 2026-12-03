/* LifeOS original schematic exercise anatomy, v1. No clinical assessment. */
(function(root){
"use strict";
const muscleKeys=["abdominals","abductors","adductors","biceps","calves","chest","forearms","glutes","hamstrings","lats","lower back","middle back","neck","quadriceps","shoulders","traps","triceps"];
const regionKeys=["abdomen","ankle","calf","chest","elbow","foot","forearm","general","hip","knee","lowerBack","neck","pelvis","shoulder","thigh","upperArm","upperBack","wrist"];
const normalize=v=>String(v).trim().toLowerCase(),uniq=a=>[...new Set(a)];
function map(ex){
 const form=ex?.movement?.kind==="form",p=uniq((ex?.primary||[]).map(normalize)),s=uniq((ex?.secondary||[]).map(normalize)).filter(k=>!p.includes(k)),r=uniq(ex?.movement?.regions||[]);
 return {form,primary:form?[]:p.filter(k=>muscleKeys.includes(k)),secondary:form?[]:s.filter(k=>muscleKeys.includes(k)),regions:r.filter(k=>regionKeys.includes(k)&&k!=="general"),unknownMuscles:uniq([...p,...s]).filter(k=>!muscleKeys.includes(k)),unknownRegions:r.filter(k=>!regionKeys.includes(k)),general:r.includes("general")};
}
// Original front/back vector geometry; paired shapes use symmetry, not inferred laterality.
const outline="M90 41 Q81 43 78 52 L63 56 Q49 57 44 73 L32 114 L22 151 L18 165 Q17 172 22 174 L30 173 L45 143 L57 111 L62 96 Q62 119 65 131 L60 154 Q57 175 64 206 L61 235 L57 266 L54 279 Q52 286 59 288 L73 288 Q78 285 77 278 L80 248 L86 220 L94 177 L100 165 L106 177 L114 220 L120 248 L123 278 Q122 285 127 288 L141 288 Q148 286 146 279 L143 266 L139 235 L136 206 Q143 175 140 154 L135 131 Q138 119 138 96 L143 111 L155 143 L170 173 L178 174 Q183 172 182 165 L178 151 L168 114 L156 73 Q151 57 137 56 L122 52 Q119 43 110 41Z";
const front=[
 ["neck","M90 41 L89 51 L100 60 L100 44Z"],
 ["shoulders","M78 55 Q59 55 51 68 L51 83 Q62 91 72 77Z"],
 ["chest","M79 57 Q89 56 98 65 L98 85 Q83 94 69 83 L73 70Z"],
 ["biceps","M50 84 Q57 90 62 91 L54 113 Q48 121 44 113Z"],
 ["forearms","M43 119 L54 121 L43 143 L32 158 L27 155 L34 135Z"],
 ["abdominals","M98 88 L84 93 Q78 102 81 116 L86 137 L98 144Z"],
 ["abductors","M73 120 L81 130 L78 156 L65 160 L64 143Z"],
 ["adductors","M96 149 L85 145 L83 176 L89 200 L95 171Z"],
 ["quadriceps","M65 158 Q75 151 84 158 L82 184 L76 206 L66 204 Q60 182 65 158Z"],
 ["calves","M66 219 L76 222 L72 250 L67 269 L62 264Z"]
];
const back=[
 ["neck","M90 41 L88 52 L100 59 L100 44Z"],
 ["traps","M88 51 L99 58 L99 96 L83 78 L72 61Z"],
 ["shoulders","M72 59 Q58 56 50 68 L51 83 L64 88 L77 73Z"],
 ["triceps","M51 86 L62 92 L54 114 Q46 120 43 112Z"],
 ["forearms","M43 119 L54 121 L43 143 L32 158 L27 155 L34 135Z"],
 ["middle back","M82 79 L99 97 L99 115 L87 106 L76 94Z"],
 ["lats","M72 84 L85 108 L98 117 L86 130 L73 116 L66 97Z"],
 ["lower back","M98 120 L88 124 L82 140 L98 145Z"],
 ["glutes","M67 137 Q83 134 98 147 L96 166 Q82 177 66 162Z"],
 ["abductors","M65 138 L72 133 L77 137 L66 153Z"],
 ["adductors","M96 168 L86 173 L85 187 L89 201 L94 177Z"],
 ["hamstrings","M66 169 L84 176 L84 193 L76 210 L67 207 Q61 187 66 169Z"],
 ["calves","M67 218 Q76 215 78 230 L72 253 L65 262 L62 250Z"]
];
const regions={
 neck:[90,40,20,17],shoulder:[49,57,27,30],upperArm:[41,85,21,31],elbow:[39,112,17,13],forearm:[28,125,24,29],wrist:[23,151,13,13],
 chest:[70,60,60,29],abdomen:[80,91,40,45],upperBack:[69,58,62,55],lowerBack:[80,115,40,28],pelvis:[63,132,74,30],hip:[63,134,19,29],thigh:[64,165,26,41],knee:[64,205,20,18],calf:[62,223,18,40],ankle:[59,264,18,13],foot:[53,277,24,13]
};
const central=new Set(["neck","chest","abdomen","upperBack","lowerBack","pelvis"]);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function svg(side,data){
 const isFront=side==="front",shapes=isFront?front:back;
 const color=k=>data.primary.includes(k)?"#45E8FF":data.secondary.includes(k)?"#23788d":"#26343f";
 const paths=shapes.map(([k,d])=>'<path data-muscle="'+esc(k)+'" d="'+d+'" fill="'+color(k)+'" stroke="#526674" stroke-width=".8"/>').join("");
 const outlines=data.regions.filter(k=>isFront?k!=="upperBack"&&k!=="lowerBack":k!=="chest"&&k!=="abdomen").map(k=>{const [x,y,w,h]=regions[k];const rect=xx=>'<rect data-region="'+k+'" x="'+xx+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="none" stroke="#D6F6FF" stroke-width="1.4" stroke-dasharray="3 2"/>';return rect(x)+(central.has(k)?"":rect(200-x-w))}).join("");
 return '<svg class="ex-anatomy-svg" viewBox="0 0 200 300" role="img" aria-label="'+side+' view schematic exercise anatomy"><ellipse cx="100" cy="23" rx="14" ry="18" fill="#25343f" stroke="#607683"/><path d="'+outline+'" fill="#15222c" stroke="#607683" stroke-width="1.4"/><g>'+paths+'</g><g transform="translate(200 0) scale(-1 1)">'+paths+'</g>'+outlines+'</svg>';
}
function render(ex){
 if(!ex)return "";
 const d=map(ex),has=d.primary.length||d.secondary.length||d.regions.length;
 const label=arr=>arr.length?esc(arr.join(", ")):"Not specified";
 return '<details class="ex-more ex-anatomy"><summary>Body areas worked</summary><p class="ex-small">'+(d.form?"Whole-form overview: reported involved regions, not individual muscle activation.":ex.movement?"Catalog-linked movement metadata; preliminary, not clinically reviewed.":"Catalog muscle tags; schematic mapping, not individually verified.")+'</p><div class="ex-anatomy-views"><figure>'+svg("front",d)+'<figcaption>FRONT</figcaption></figure><figure>'+svg("back",d)+'<figcaption>BACK</figcaption></figure></div><div class="ex-anatomy-legend">'+(!d.form?'<p><i class="ex-anatomy-primary"></i><strong>Primary:</strong> '+label(d.primary)+'</p><p><i class="ex-anatomy-secondary"></i><strong>Secondary:</strong> '+label(d.secondary)+'</p>':'')+'<p><i class="ex-anatomy-involved"></i><strong>Involved regions:</strong> '+label(d.regions)+'</p></div>'+(!has?'<p class="ex-small">No specific areas mapped; neutral diagram does not imply no muscles are used.</p>':'')+(d.general?'<p class="ex-small">General whole-body activity reported.</p>':'')+(d.unknownMuscles.length||d.unknownRegions.length?'<p class="ex-small">Unmapped labels: '+esc([...d.unknownMuscles,...d.unknownRegions].join(", "))+'</p>':'')+'<p class="ex-small">Both sides are shown unless laterality is known. Highlights identify catalog targets or involved areas, not intensity, pain, injury treatment or medical suitability.</p></details>';
}
function preview(ex){if(!ex)return '';const d=map(ex);return svg('front',d)+svg('back',d);}
root.LIFEOS_EXERCISE_ANATOMY=Object.freeze({version:1,map,render,preview,muscleKeys:Object.freeze(muscleKeys),regionKeys:Object.freeze(regionKeys)});
})(globalThis);

/* LifeOS video reference interface; no network or reviewed catalog bundled. */
(function videoModule(root){
"use strict";
const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clean=s=>typeof s==="string"?s.trim():"";
function canonical(value){
 if(typeof value!=="string"||value.length>2048||/[\s\\]/.test(value))return null;
 const short=value.match(/^https:\/\/youtu\.be\/([A-Za-z0-9_-]{11})(?:\?[A-Za-z0-9_~%=&.+-]+)?$/i);
 if(short)return "https://www.youtube.com/watch?v="+short[1];
 const long=value.match(/^https:\/\/(?:www\.|m\.)?youtube\.com\/watch\?([A-Za-z0-9_~%=&.+-]+)$/i);
 if(!long)return null;
 const ids=long[1].split("&").filter(p=>p.startsWith("v=")).map(p=>p.slice(2));
 return ids.length===1&&/^[A-Za-z0-9_-]{11}$/.test(ids[0])?"https://www.youtube.com/watch?v="+ids[0]:null;
}
function search(ex){
 const name=clean(ex?.name);if(!name)return null;
 const words=[name,clean(ex?.movement?.discipline),clean(ex?.movement?.style),clean(ex?.equipment),"exercise demonstration"].filter(Boolean);
 // Repair malformed UTF-16 in custom labels before encoding.
 const query=[...new Set(words)].join(" ").replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g,"\uFFFD");
 return "https://www.youtube.com/results?search_query="+encodeURIComponent(query);
}
function reviewed(v){
 if(!v||v.matchStatus!=="verified"||!clean(v.title)||!clean(v.channel)||!/^\d{4}-\d{2}-\d{2}$/.test(clean(v.verifiedOn)))return null;
 const url=canonical(v.url);if(!url)return null;
 const d=new Date(v.verifiedOn+"T00:00:00Z");if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==v.verifiedOn)return null;
 return {url,title:clean(v.title),channel:clean(v.channel),variant:clean(v.variant),verifiedOn:v.verifiedOn};
}
function render(ex,videos=[]){
 const find=search(ex);if(!find)return "";
 const seen=new Set(),refs=(Array.isArray(videos)?videos:[]).map(reviewed).filter(v=>v&&!seen.has(v.url)&&seen.add(v.url));
 const link=(url,label)=>'<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
 return '<details class="ex-more ex-video-reference"><summary>Video demonstration</summary>'+
 (refs.length?'<p class="ex-small">Editorially matched reference; not a medical assessment or guarantee of suitability.</p>'+refs.slice(0,2).map((v,i)=>'<p><strong>'+(i?'Alternative demonstration':'Matched demonstration')+'</strong><br>'+link(v.url,v.title)+'<br><small>'+escape(v.channel+(v.variant?' · '+v.variant:'')+' · Checked '+v.verifiedOn)+'</small></p>').join(""):'<p class="ex-small">No verified demonstration linked yet. Search results are not reviewed or exercise-specific recommendations.</p>')+
 '<p>'+link(find,"Find demonstration on YouTube (search)")+'</p><p class="ex-small">Opens YouTube in a separate tab; internet required. Check the exact variation and equipment before following any demonstration.</p></details>';
}
root.LIFEOS_EXERCISE_VIDEO=Object.freeze({canonical,search,reviewed,render});
})(globalThis);

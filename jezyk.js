// Język aplikacji. Ekrany powstają po polsku, a po przełączeniu na angielski napisy są podmieniane ze słownika teksty/en.json (źródła: zrodla/en/*.txt).
let J='pl',D=new Map,W=[],pam=new Map;
export const jezyk=()=>J;
export function ustaw(j,s){J=j;if(s){D=new Map(Object.entries(s.d));W=s.w.map(([r,t])=>[new RegExp(r),t])}pam.clear()}
const szukaj=s=>{if(D.has(s))return D.get(s);for(const[r,t]of W){const m=s.match(r);if(m)return t.replace(/\$(\d)|\{(\d)\}|\[(\d)\]/g,(_,a,b,c)=>a?tl(m[a],1):b?tl(m[b]):m[c].replace(/ lub /g,' or ').replace(/ i /g,' and '))}return null};
// zwraca angielski tekst albo to, co dostała, gdy słownik go nie zna (na przykład nazwę własną)
export function tl(t,tylkoPkt){if(J=='pl'||!/\p{L}/u.test(t))return t;const s=t.trim().replace(/\s+/g,' ');let x=null;if(!tylkoPkt){x=pam.get(s);if(x===undefined)pam.set(s,x=szukaj(s))}
 return x==null?t.replace(/(\d) pkt(?!\p{L})/gu,'$1 pts'):t.match(/^\s*/)[0]+x+t.match(/\s*$/)[0]}
export function tlumacz(e){if(J=='pl')return;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),z=[];while(w.nextNode())z.push(w.currentNode);
 for(const n of z)if(n.parentNode.nodeName!='TEXTAREA'){const x=tl(n.data);if(x!==n.data)n.data=x}
 for(const a of['aria-label','placeholder','label'])for(const n of e.querySelectorAll(`[${a}]`)){const v=n.getAttribute(a),x=tl(v);if(x!==v)n.setAttribute(a,x)}}
// napisy w danych (Ściąga, scenariusze, lista zmian): cel to obiekt używany przez ekrany, zr to polski oryginał
export function podmien(cel,zr){for(const k in zr)if(typeof zr[k]=='string')cel[k]=J=='pl'?zr[k]:D.get(zr[k])??zr[k];else if(zr[k]&&typeof zr[k]=='object')podmien(cel[k],zr[k])}

// Bitwa połączona z listami: „Zagraj tą listą”, straty zaznaczane w widoku bitewnym, zapis wyniku i historia bitew.
// Trwająca bitwa: pow.bitwa. Zakończone: pow.bitwy, tablica takich samych obiektów z id, datą i kopią nazw, więc usunięcie listy nie psuje historii.
import {wynik,oddzialy,zaOddzial,nazwaB,nowa} from './bitwa.js';
import {jezyk} from './jezyk.js';
// kto wygrał: 0 Ty, 1 przeciwnik, 2 remis. W Battle March wystarczy więcej punktów, w innych bitwach trzeba 100 VP przewagi
export const kto3=(b,sc)=>{const r=wynik(b,sc,0)-wynik(b,sc,1);return(b.bez=='bm'?!r:Math.abs(r)<100)?2:r>0?0:1};
export const WYN=['Wygrana','Porażka','Remis'];
export const historiaZ=(t,sc)=>{try{const h=JSON.parse(t);return Array.isArray(h)?h.filter(b=>b&&b.id&&b.p?.length==2&&sc.sc.some(s=>s.id==b.s)):[]}catch{return[]}};
export function historia({M,SC,P,E,ek,zamien,idz,rys,wroc,tost,dlg,at,esc,gora,ik,herb,krokDl,podsum,listy,moje}){
 const wcz=()=>{try{const b=JSON.parse(P.get('pow.bitwa'));return b?.trwa&&SC.sc.some(s=>s.id==b.s)?b:null}catch{return null}},zap=b=>P.set('pow.bitwa',JSON.stringify(b));
 const his=()=>historiaZ(P.get('pow.bitwy'),SC),zapH=h=>P.set('pow.bitwy',JSON.stringify(h));
 const przec=b=>b.o||'Przeciwnik',nArmii=a=>a&&M.gra.armies.some(x=>x.id==a)?M.armia(a).name_en:'',data=t=>new Date(t).toLocaleDateString(jezyk()=='en'?'en-GB':'pl-PL',{day:'numeric',month:'long',year:'numeric'});
 const imiona=()=>[...new Set(his().map(b=>b.o).filter(Boolean))].slice(0,6);
 const poleO=(b,akcja)=>{const im=imiona().filter(x=>x!=b.o);return`<label for="po">Przeciwnik</label><input type="text" id="po" data-po="${akcja}" maxlength="24" value="${esc(b.o||'')}" placeholder="Imię albo nazwa" autocomplete="off">${im.length?`<div class="tg" style="padding:8px 0 0" role="group" aria-label="Poprzedni przeciwnicy">${im.map(x=>`<button ${at('hImie',akcja,x)}>${esc(x)}</button>`).join('')}</div>`:''}`};
 // przypisuje listę graczowi: g=1 moja armia (jej straty dają punkty przeciwnikowi), g=0 armia przeciwnika
 const przypisz=(b,g,id)=>{b.w||=[{},{}];const w=b.w[g];w.f||={};if((w.l||null)==(id||null))return;w.l=id||null;w.f=Object.fromEntries((w.r||[]).filter(x=>w.f[x.id]).map(x=>[x.id,w.f[x.id]]));delete b.p[g].krol;delete b.p[g].bsb;b.p[g].zab=(w.r||[]).reduce((s,x)=>s+zaOddzial(x.k,w.f[x.id]),0)};
 const straty=(b,g)=>{const w=b.w?.[g]||{},l=listy().find(x=>x.id==w.l);return[...(l?oddzialy(M,l):[]),...(w.r||[])].filter(x=>w.f?.[x.id]).map(x=>({n:x.n,k:x.k,f:w.f[x.id]}))};
 const FN={z:'zginął',u:'uciekał na koniec',r:'zostało 25% lub mniej'};
 // karta bitwy na liście
 const karta=b=>{const k=kto3(b,SC),a=[0,1].map(g=>wynik(b,SC,g));return`<div class="k w"><button ${at('hPokaz',b.id)}><span><b>${esc(przec(b))}</b><small>${esc(nazwaB(b,SC))}</small>${b.ma||b.of?`<small>${[b.ma,b.of].map(x=>esc(nArmii(x)||'?')).join(' – ')}</small>`:''}<small>${data(b.kiedy)}</small></span><span class="wh"><b>${a[0]} : ${a[1]}</b><em class="wy${k}">${WYN[k]}</em></span></button><button class="ib" ${at('hMenu',b.id)} aria-label="Opcje bitwy">${ik('wiecej')}</button></div>`};
 const bilans=h=>`<div class="bil">${['wygrane','porażki','remisy'].map((n,i)=>`<div class="k"><strong>${h.filter(b=>kto3(b,SC)==i).length}</strong>${n}</div>`).join('')}</div>`;
 const API={wcz,his,przypisz,straty,poleO,bilans,
 // czy ta lista gra w trwającej bitwie: g jak w przypisz
 stan(id){const b=wcz(),g=b?.w?[1,0].find(g=>b.w[g]?.l==id):undefined;return g===undefined?null:{b,g,o:oddzialy(M,listy().find(l=>l.id==id))}},
 znak({b,g,o},u){return o.filter(x=>x.id==u.id||x.id.startsWith(u.id+'#')).map(x=>{const f=b.w[g].f?.[x.id]||'';return`<div class="str">${x.id==u.id?'':`<span>${esc(x.n)}</span>`}<div class="sg" role="group" aria-label="Straty: ${esc(x.n)}">${[['','Został'],['r','25% lub mniej'],['u','Ucieka'],['z','Zginął']].map(([q,t])=>`<button ${at('lLos',g,x.id,q)} aria-pressed="${f==q}">${t}</button>`).join('')}</div></div>`}).join('')},
 pasek({b}){return`<div class="kam sto"><span>Ty <strong>${wynik(b,SC,0)}</strong></span><button class="go" ${at('hPunkty')}>Punkty bitwy</button><span><strong>${wynik(b,SC,1)}</strong> ${esc(b.o||'Wróg')}</span></div>`}};
 API.EK={
 zagraj(){const e=E(),b=e.b,ml=moje(),pl=listy().filter(l=>l.wrog),s=SC.sc.find(x=>x.id==b.s),opt=(v,t,on)=>`<option value="${esc(v)}" ${on?'selected':''}>${esc(t)}</option>`,le=listy().find(l=>l.id==e.ja),oe=pl.find(l=>l.id==e.on);
  return gora(e.tr?'Armie i bitwa':'Nowa bitwa',{h:le?herb(le.army):''})+`<main><div class="pad"><label for="zj" style="margin-top:0">Twoja armia</label><select id="zj" data-zg="ja">${opt('','Bez listy',!le)}${ml.map(l=>opt(l.id,`${l.name}, ${M.suma(l)} pkt`,l==le)).join('')}</select>
  ${poleO(b,'zg')}
  <label for="zo">Armia przeciwnika</label><select id="zo" data-zg="on">${pl.length?`<optgroup label="Listy przeciwników">${pl.map(l=>opt('l:'+l.id,l.name,l==oe)).join('')}</optgroup>`:''}<optgroup label="Tylko armia, bez listy">${opt('','Nie wiem',!oe&&!b.of)}${M.gra.armies.map(a=>opt('a:'+a.id,a.name_en,!oe&&b.of==a.id)).join('')}</optgroup></select>
  ${oe?'<p class="nt" style="margin:8px 0 0">Ta armia ma listę, więc straty zaznaczysz przy oddziałach.</p>':`<button class="pus" style="margin-top:8px;text-align:center" ${at('odbierz')}>Dodaj listę przeciwnika kodem QR</button>`}
  <label for="zs">Jaka bitwa</label><select id="zs" data-zg="s">${opt('zwykla','Zwykła bitwa',b.bez=='zwykla')}<optgroup label="Scenariusze">${SC.sc.map(x=>opt(x.id,x.n,!b.bez&&b.s==x.id)).join('')}</optgroup>${opt('bm','Battle March',b.bez=='bm')}</select>
  <button class="pus" style="margin-top:8px;text-align:center" ${at('zgLos')}>Losuj scenariusz</button>
  ${b.bez?'':krokDl(b,s)}
  <button class="go" style="margin-top:20px" ${at('zgOk')}>${e.tr?'Zapisz':'Zaczynamy'}</button></div></main>`},
 historia(){const h=his();return gora('Historia bitew')+`<main><div class="pad">${h.length?bilans(h)+h.map(karta).join(''):'<p class="nt">Nie masz jeszcze zapisanych bitew. Bitwę zaczniesz przyciskiem „Zagraj tą listą” na swojej liście, a wynik zapiszesz po policzeniu punktów.</p>'}</div></main>`},
 koniec(){const b=his().find(x=>x.id==E().id);if(!b)return gora('Koniec bitwy')+'<main><div class="pad"><p>Tej bitwy już nie ma.</p></div></main>';
  const st=g=>b.st?.[g]?.length?`<h2>${g?'Twoje straty':'Straty przeciwnika'}</h2><div class="k gr"><ul class="li">${b.st[g].map(x=>`<li class="roz"><span>${esc(x.n)}<small>${FN[x.f]||''}</small></span><b>${zaOddzial(x.k,x.f)}</b></li>`).join('')}</ul></div>`:'';
  return gora('Koniec bitwy',{w:`<button class="ib" ${at('hMenu',b.id)} aria-label="Opcje bitwy">${ik('wiecej')}</button>`})+`<main><div class="pad"><p class="nt" style="margin:0">${data(b.kiedy)}, ${esc(nazwaB(b,SC))}</p><h2 class="kt" style="margin-top:0">${WYN[kto3(b,SC)]}</h2><div class="k gr"><ul class="li"><li><b>Ty</b>${[b.mn&&esc(b.mn),nArmii(b.ma)].filter(Boolean).join(', ')||'bez listy'}</li><li><b>${esc(przec(b))}</b>${[b.on&&b.on!=b.o&&esc(b.on),nArmii(b.of)].filter(Boolean).join(', ')||'bez listy'}</li></ul></div>${podsum(b,0)}${st(0)}${st(1)}<button class="pus" style="margin-top:16px;text-align:center" ${at('hPopraw',b.id)}>Popraw punkty</button></div></main>`}};
 const scen=(b,id)=>{if(id=='zwykla'||id=='bm')b.bez=id,b.s='glory',b.dl='staly',b.cele=[];else{delete b.bez;const s=SC.sc.find(s=>s.id==id);b.s=id;b.dl=s.dl[0];b.cele=[];b.zn=s.ile||0}};
 API.A={
 // nowa bitwa z wybraną listą albo poprawa trwającej, gdy nie podano listy i bitwa trwa
 zagraj(id){const d=document.querySelector('#dlg');if(d.open)d.close();const x=listy().find(l=>l.wrog&&Date.now()-l.kiedy<864e5),b={...nowa(SC,'glory'),dl:'staly',cele:[],bez:'zwykla'};idz({e:'zagraj',b,ja:id||(moje().length==1?moje()[0].id:''),on:x?.id||''})},
 zgZmien(){const b=wcz();if(b)idz({e:'zagraj',tr:1,b,ja:b.w?.[1]?.l||'',on:b.w?.[0]?.l||''})},
 zg(k,v){const e=E(),b=e.b;if(k=='ja')e.ja=v;else if(k=='s')scen(b,v);else{e.on=v.startsWith('l:')?v.slice(2):'';b.of=v.startsWith('a:')?v.slice(2):''}rys()},
 zgLos(){const e=E(),{o,of}=e.b,n=nowa(SC);for(const k of['s','dl','cele','zn'])e.b[k]=n[k];delete e.b.bez;rys()},
 zgOk(){const e=E(),s=wcz(),dalej=e.tr&&s,{o,of,s:sc,bez,dl,cele,zn}=e.b,b=dalej?s:{...e.b,p:[{},{}],r:1,trwa:true};Object.assign(b,{o:(o||'').trim(),of,s:sc,dl,cele,zn});if(bez)b.bez=bez;else delete b.bez;
  przypisz(b,1,e.ja);przypisz(b,0,e.on);const x=listy().find(l=>l.id==e.on);if(x)b.of=x.army;if(e.ja)P.set('pow.turaL',e.ja);zap(b);if(e.tr){wroc();return}zamien({e:'punkty'});if(s)tost('Zastąpiono poprzednią bitwę',()=>{zap(s);rys()})},
 hImie(k,x){if(k=='zg')E().b.o=x;else{const b=wcz();b.o=x;zap(b)}rys()},
 hWpis(k,x){if(k=='zg')E().b.o=x;else{const b=wcz();if(b){b.o=x;zap(b)}}},
 hPunkty(){if(ek().at(-2)?.e=='punkty')wroc();else idz({e:'punkty'})},
 historia(){idz({e:'historia'})},hPokaz(id){document.querySelector('#dlg').open&&document.querySelector('#dlg').close();idz({e:'koniec',id})},
 hZapisz(){const b=wcz();if(!b)return;const L=listy(),[on,ja]=[0,1].map(g=>L.find(l=>l.id==b.w?.[g]?.l)),r={...b,o:(b.o||'').trim(),trwa:false,id:b.id||'b'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),kiedy:b.kiedy||Date.now(),pk:b.pk||ja?.points||2000,st:[0,1].map(g=>straty(b,g))};
  if(ja)r.mn=ja.name,r.ma=ja.army;if(on)r.on=on.name,r.of=on.army;delete r.kl;
  if(!zapH([r,...his().filter(x=>x.id!=r.id)].sort((x,y)=>y.kiedy-x.kiedy)))tost('Nie udało się zapisać. Pamięć przeglądarki jest pełna albo wyłączona.');else tost('Zapisano wynik bitwy');
  P.set('pow.bitwa','null');ek([{e:'bitwy'},{e:'historia'},{e:'koniec',id:r.id}])},
 hMenu(id){const b=his().find(x=>x.id==id);dlg(`<h2 id="dt">${esc(przec(b))}, ${data(b.kiedy)}</h2><button class="mi" ${at('hPopraw',id)}>Popraw punkty</button><button class="mi zn" ${at('hUsun',id)}>Usuń bitwę</button>`)},
 hPopraw(id){const d=document.querySelector('#dlg');if(d.open)d.close();const b=his().find(x=>x.id==id);if(!b)return;const t=wcz();if(t&&t.id!=id){tost('Najpierw zapisz albo usuń trwającą bitwę');return}zap({...b,trwa:true,kl:1});ek([{e:'bitwy'},{e:'historia'},{e:'licz'}])},
 hUsun(id){document.querySelector('#dlg').close();const h=his(),x=h.find(b=>b.id==id);zapH(h.filter(b=>b.id!=id));if(E().e=='koniec')wroc();else rys();tost('Usunięto bitwę',()=>{zapH([...his(),x].sort((a,b)=>b.kiedy-a.kiedy));rys()})}};
 return API}

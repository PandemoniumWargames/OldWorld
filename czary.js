// Czary przed bitwą: losowanie według zasad gry (Rulebook, str. 106) razem z wyjątkami od przedmiotów i armii.
// Wynik jest zapisany przy oddziale: u.czary={p:odcisk zasad,l:[szkoły],n:ile z pierwszej szkoły,r:[{l,s,k,z?:{l,s}}],d:[dodatkowe]}
import * as S from './silnik.js';
export const kosc=()=>{const b=new Uint8Array(1);do crypto.getRandomValues(b);while(b[0]>251);return b[0]%6+1};
const CECHY=['Arcane Familiar','Lore Familiar','Grimoire of Ogvold','Wandering Deliberations','Cloak of Po Mei','Infernal Familiar','Tome of the Dark Gods','Seal of Xing Po*','Annulian Crystal','Wizarding Hat','Loremaster'];
const SYGN=['battle-magic','daemonology','dark-magic','elementalism','high-magic','illusion','necromancy'];
const DEMON={'plague wind':'nurgle','cacophonic hymn':'slaanesh','pink fire':'tzeentch','gift of mutation':'tzeentch'};
export function stworzCzary(M,OP,SPELLS){
 const sygn=l=>Object.keys(SPELLS[l]).find(s=>SPELLS[l][s].index=='signature');
 const pelna=l=>Object.values(SPELLS[l]||{}).some(x=>x.index=='1');
 const C={
 nazwa:s=>{const t=s=='the storm dragons fury'?"The Storm Dragon's Fury":/\s/.test(s)?s:s.replace(/-/g,' ');return t.replace(/^(flock of doom) .*/,'$1').replace(/(^|[\s-])(?!(?:of|the|and|to|in|from|with|a)\b)\p{L}/gu,m=>m.toUpperCase()).replace(/^'?\p{L}/u,m=>m.toUpperCase())},
 opis(s){const r=M.regula(/\s/.test(s)?s:s.replace(/-/g,' ')),o=r&&OP()[r.k];return{t:o?.o||'',c:o?.c||[],r}},
 // zasady dla konkretnego oddziału albo null, gdy nie ma on czarów do wybrania
 zasady(l,u){
  const op=(u.options||[]).filter(o=>o.active),sentinel=op.some(o=>o.name_en=='Jade Sentinel'),spec=M.zasady(l,u).join(', ');
    const ma=n=>S.unitHasItem(u,n)||(u.equipment||[]).some(e=>(e.active||e.alwaysActive||u.equipment.length==1)&&e.name_en.split(', ').includes(n.replace(/^The /,''))||e.name_en.split(', ').includes(n)&&(e.active||u.equipment.length==1));
  if(!S.isWizard(u)&&!sentinel&&!u.spellCount&&!ma('Wizarding Hat')&&!ma('Loremaster'))return null;
  const c=CECHY.filter(ma),m=n=>c.includes(n),rs=l=>Object.keys(SPELLS[l]||{}).map(s=>({l,s}));
  const Z={cechy:c,ile:S.getUnitGeneratedSpellCount(u),poziom:m('Wizarding Hat')?Math.max(1,S.getUnitWizardryLevel(u)):S.getUnitWizardryLevel(u),tryb:'los',szkoly:[],ileSzkol:1,wym:1,zamiany:[],wolne:[],dod:[],uw:[]};
  if(sentinel)return{...Z,ile:1,poziom:0,tryb:'wybor',szkoly:['battle-magic','elementalism'],wym:0,uw:['Jade Sentinel zna jeden wybrany czar i rzuca go jako Bound spell z Power Level 3.']};
  const E=S.getUnitLoresWithSpells({...u,specialRules:M.zasadyObj(l,u)},M.sklad(l,u)),klucze=Object.keys(E).filter(k=>E[k]);
  const wsz=S.isWizard(u)?M.lores(l,u):u.armyComposition?.[M.sklad(l,u)]?.lores||u.lores||[];
  Z.szkoly=m('Arcane Familiar')||u.arcaneFamiliar||u.spellCount?wsz:klucze.filter(pelna);
  if(!Z.szkoly.length)Z.szkoly=wsz;
  // szkoły „Lore of X”: jeden wylosowany czar można zamienić na czar z tej listy
  for(const k of klucze.filter(k=>!pelna(k)))for(const s of Object.keys(E[k])){
   if(k=='lore-of-daemons'){const bog=(spec+' '+u.name_en+' '+op.map(o=>o.name_en).join(' ')).toLowerCase(),b=['nurgle','slaanesh','tzeentch'].filter(x=>bog.includes(x));if(b.length&&!b.includes(DEMON[s]))continue}
   Z.zamiany.push({l:k,s})}
  if(m('Arcane Familiar')||u.arcaneFamiliar){Z.ileSzkol=Math.min(2,Z.szkoly.length);Z.uw.push('Arcane Familiar: czary z dwóch szkół. Wybierz, ile rzutów robisz w każdej.')}
  if(u.spellCount){Z.poziom=0;if(/Cursed Coven/.test(spec)||u.id.startsWith('doomfire')){Z.tryb='wybor';Z.wym=0;Z.uw.push('Cursed Coven: oddział zna jeden wybrany czar i rzuca go jako Bound spell.')}else Z.uw.push('Oddział zna jeden losowy czar i rzuca go jako Bound spell.')}
  if(m('Seal of Xing Po*')){Z.wym=2;Z.uw.push('Seal of Xing Po: możesz wymienić dwa czary zamiast jednego, na signature spells z Lore of Yang albo Lore of Yin.')}
  if(ma('The Staff of the Elements')){Z.wym=2;if(!Z.szkoly.includes('elementalism')||Z.szkoly.length>1)Z.zamiany.push({l:'elementalism',s:sygn('elementalism')});Z.uw.push('The Staff of the Elements: możesz wymienić dwa czary zamiast jednego.')}
  if(u.id.includes('miao-ying')){Z.wym=2;Z.uw.push('Mastery of the Storm Winds: możesz wymienić dwa czary zamiast jednego.')}
  if(m('Tome of the Dark Gods')){Z.wolne=rs('lore-of-chaos');Z.uw.push('Tome of the Dark Gods: na czary z Lore of Chaos możesz wymienić dowolną liczbę czarów.')}
  if(m('Lore Familiar')){Z.tryb='wybor';Z.wym=0;Z.sygn=true;Z.uw.push('Lore Familiar: nie losujesz, tylko wybierasz czary, także signature spell.')}
  if(m('Grimoire of Ogvold')){Z.tryb='wszystko';Z.wym=0;Z.uw.push('Grimoire of Ogvold: znasz wszystkie siedem czarów szkoły.')}
  if(m('Wandering Deliberations')){Z.tryb='sygn';Z.ile=4;Z.szkoly=SYGN;Z.zamiany=rs('lore-of-lustria');Z.uw.push('Wandering Deliberations: wybierasz cztery signature spells, a jeden możesz zamienić na czar z Lore of Lustria.')}
  if(m('Cloak of Po Mei'))Z.dod.push({n:'Cloak of Po Mei',o:[{n:'Lore of Yin',c:rs('lore-of-yin')},{n:'Lore of Yang',c:rs('lore-of-yang')}]});
  if(m('Infernal Familiar'))Z.dod.push({n:'Infernal Familiar',o:[{n:'Doombolt',c:[{l:'dark-magic',s:'doombolt'}]},{n:'Winds of Chaos',c:[{l:'lore-of-chaos',s:'winds of chaos'}]}]});
  if(m('Annulian Crystal')){Z.krysztal=true;Z.uw.push('Annulian Crystal: raz na turę, po udanym rzuceniu czaru, możesz go zapomnieć i od razu wylosować nowy.')}
  return Z.szkoly.length?Z:null},
 // wybrane szkoły: zapis gracza, potem szkoła zaznaczona przy oddziale
 szkoly(l,u,Z=C.zasady(l,u)){const a=(u.czary?.l||[]).filter((x,i,t)=>Z.szkoly.includes(x)&&t.indexOf(x)==i),w=[...a,...[u.activeLore,...Z.szkoly].filter(x=>Z.szkoly.includes(x)&&!a.includes(x))];return Z.tryb=='sygn'?Z.szkoly:w.slice(0,Z.ileSzkol)},
 odcisk:(Z,sz)=>JSON.stringify([Z.tryb,Z.ile,sz,Z.cechy,Z.zamiany.map(x=>x.s)]),
 stan(l,u){const Z=C.zasady(l,u);if(!Z)return null;const sz=C.szkoly(l,u,Z),p=C.odcisk(Z,sz),c=u.czary,ok=c?.p==p&&c.r;
  const ile1=sz.length>1?Math.max(0,Math.min(Z.ile,c?.n??Math.ceil(Z.ile/2))):Z.ile;
  let r=ok?c.r:[];if(Z.tryb=='wszystko')r=Object.keys(SPELLS[sz[0]]).map(s=>({l:sz[0],s}));
  const d=Z.dod.map((x,i)=>x.o[c?.d?.[i]??-1]?.c||[]);
  return{Z,sz,p,ile1,r,d:d.flat(),wybD:Z.dod.map((_,i)=>c?.d?.[i]??-1),stary:!!c?.r?.length&&!ok&&Z.tryb!='wszystko',znane:[...r.map(x=>x.z||x),...d.flat()],pelne:r.length>=Z.ile}},
 zapis(l,u,x){const s=C.stan(l,u);u.czary={l:s.sz,n:s.ile1,d:s.wybD,...x,p:s.p,r:x.r||s.r}},
 zNumeru:(l,k)=>Object.keys(SPELLS[l]).find(s=>SPELLS[l][s].index==k),
 ktorejSzkoly:(s,i)=>s.sz.length>1&&i>=s.ile1?s.sz[1]:s.sz[0],
 losuj(l,u,rzut=kosc){const s=C.stan(l,u);if(!s||s.Z.tryb!='los')return[];const r=[],rzuty=[];
  for(let i=0;i<s.Z.ile;i++){const sz=C.ktorejSzkoly(s,i);if(r.filter(x=>x.l==sz).length>=6)break;let k;do{k=rzut();rzuty.push(k)}while(r.some(x=>x.l==sz&&x.k==k));r.push({l:sz,s:C.zNumeru(sz,k),k})}
  C.zapis(l,u,{r});return rzuty},
 // ręcznie: wynik z kości przy stole albo wybór, gdy przedmiot na to pozwala
 doWyboru(s){return s.Z.tryb=='sygn'?s.sz.map(l=>({l,s:sygn(l)})):s.sz.flatMap(l=>Object.keys(SPELLS[l]).filter(x=>s.Z.tryb=='wybor'||SPELLS[l][x].index!='signature').map(x=>({l,s:x,k:+SPELLS[l][x].index||0})))},
 przelacz(l,u,sz,id){const s=C.stan(l,u),x=C.doWyboru(s).find(x=>x.l==sz&&x.s==id),r=s.r.some(y=>y.l==sz&&y.s==id)?s.r.filter(y=>!(y.l==sz&&y.s==id)):s.r.length>=s.Z.ile||s.sz.length>1&&s.r.filter(y=>y.l==sz).length>=(sz==s.sz[0]?s.ile1:s.Z.ile-s.ile1)?null:[...s.r,x];if(!r||!x)return false;C.zapis(l,u,{r});return true},
 // na co można wymienić i-ty czar
 wymiany(s,i){const x=s.r[i];if(!x||x.z||s.Z.tryb=='wybor'||s.Z.tryb=='wszystko')return[];const uz=s.r.filter(y=>y.z&&!y.z.w).length,zna=y=>s.znane.some(z=>z.s==y.s),a=uz<s.Z.wym?[...(s.Z.tryb=='sygn'?[]:[{l:x.l,s:sygn(x.l)}]),...s.Z.zamiany]:[],b=s.Z.wolne.map(y=>({...y,w:1}));
  return[...b,...a].filter((y,j,t)=>!zna(y)&&t.findIndex(q=>q.s==y.s)==j)},
 wymien(l,u,i,j){const s=C.stan(l,u),z=C.wymiany(s,i)[j];if(z)C.zapis(l,u,{r:s.r.map((x,n)=>n==i?{...x,z}:x)})},
 cofnij(l,u,i){const s=C.stan(l,u);C.zapis(l,u,{r:s.r.map((x,n)=>n==i?{l:x.l,s:x.s,k:x.k}:x)})},
 zapomnij(l,u,i,rzut=kosc){const s=C.stan(l,u),x=s.r[i],reszta=s.r.filter((_,n)=>n!=i);if(reszta.filter(y=>y.l==x.l).length>=6)return;let k;do k=rzut();while(reszta.some(y=>(y.z||y).s==C.zNumeru(x.l,k)));const r=[...s.r];r[i]={l:x.l,s:C.zNumeru(x.l,k),k};C.zapis(l,u,{r})},
 magowie:l=>['characters','core','special','rare','mercenaries','allies'].flatMap(k=>(l[k]||[]).map(u=>({k,u,s:C.stan(l,u)}))).filter(x=>x.s)};
 return C}
/* ---------- ekran ---------- */
export function ekranCzarow({at,esc,gora,ik,E,P,krok,M,KI,C,naz,listy,moje,tost,rys,idz,zapisz,zm,dlg,H}){
 const nl=l=>M.nazwaId(l),kiedy=t=>{const n=Object.keys(KI()).find(n=>t?.startsWith(n)),c=KI()[n];return c?`<b>${n}</b> (${esc(c.f)}, ${esc(c.s)})`:esc(t||'')};
 const karta=(x,dod='')=>{const o=C.opis(x.s),[t,cv,z]=o.c;return`<div class="cza"><button ${at('regula',/\s/.test(x.s)?x.s:x.s.replace(/-/g,' '),'')}><b class="cn">${esc(C.nazwa(x.s))}</b><span class="ck">${kiedy(t)}</span><small>${[cv&&'rzut na '+cv,z&&'zasięg '+z,x.w].filter(Boolean).map(esc).join(', ')}</small><span class="co">${esc(o.t)}</span></button>${dod}</div>`};
 const panel=(l,k,u)=>{const s=C.stan(l,u);if(!s)return'';const Z=s.Z,recz=P.get('pow.czaryRecz')=='1',a=(n,...x)=>at(n,l.id,u.id,...x),wyb=Z.tryb=='wybor'||Z.tryb=='sygn'||Z.tryb=='los'&&recz;
  const szk=Z.tryb!='sygn'&&Z.szkoly.length>Z.ileSzkol||s.sz.length>1;
  return`${Z.uw.map(t=>`<div class="k uw">${esc(t)}</div>`).join('')}
  ${szk?`<div class="k ok">${s.sz.map((x,i)=>`<label for="sz${i}-${u.id}" style="margin-top:4px">${s.sz.length>1?(i?'Druga szkoła':'Pierwsza szkoła'):'Szkoła magii'}</label><select id="sz${i}-${u.id}" data-czs='${esc(JSON.stringify([l.id,u.id,i]))}'>${Z.szkoly.filter(y=>y==x||!s.sz.includes(y)).map(y=>`<option value="${y}" ${y==x?'selected':''}>${esc(nl(y))}</option>`).join('')}</select>`).join('')}${s.sz.length>1?`<div class="ilo" style="margin-top:8px"><span>Rzuty w: ${esc(nl(s.sz[0]))}</span>${krok(s.ile1,0,Z.ile,'czIle',l.id,u.id)}</div>`:''}</div>`:`${Z.tryb=='sygn'?'':`<p class="nt" style="margin:0 0 8px">${esc(nl(s.sz[0]))}. ${Z.poziom?`Poziom ${Z.poziom}: najwyżej ${Z.poziom} ${Z.poziom==1?'czar':'czary'} na turę.`:''}</p>`}`}
  ${s.stary?'<div class="k uw">Czarodziej się zmienił, więc wylosuj czary jeszcze raz.</div>':''}
  ${Z.tryb=='los'?`<div class="rz" style="margin-bottom:8px"><button class="${s.r.length?'dr drc':'go'}" ${a('czLos')}>${s.r.length?'Losuj od nowa':`Losuj czary (${Z.ile})`}</button><button class="dr drc" ${a('czRecz')} aria-pressed="${recz}">${recz?'Schowaj wpisywanie':'Wpiszę rzut ze stołu'}</button></div>`:''}
  ${wyb?`<div class="k ok"><b>${Z.tryb=='los'?'Zaznacz, co wypadło':'Wybierz czary'}: ${s.r.length} z ${Z.ile}</b>${(Z.tryb=='sygn'?[null]:s.sz).map(x=>`${s.sz.length>1&&x?`<p class="nt" style="margin:6px 0 0;color:var(--blady)">${esc(nl(x))}</p>`:''}<div class="tg wyb" style="padding:8px 0 4px">${C.doWyboru(s).filter(y=>!x||y.l==x).map(y=>{const on=s.r.some(z=>z.l==y.l&&z.s==y.s);return`<button ${a('czTak',y.l,y.s)} aria-pressed="${on}">${y.k?`<b>${y.k}</b> `:''}${esc(C.nazwa(y.s))}</button>`}).join('')}</div>`).join('')}</div>`:''}
  ${Z.dod.map((d,i)=>`<div class="k ok"><b>${esc(d.n)}: wybierz</b><div class="sg" style="margin-top:8px">${d.o.map((o,j)=>`<button class="ram" ${a('czDod',i,j)} aria-pressed="${s.wybD[i]==j}">${esc(o.n)}</button>`).join('')}</div></div>`).join('')}
  ${s.r.length||s.d.length?`<div class="k gr">${s.r.map((x,i)=>{const w=C.wymiany(s,i),y=x.z||x;return karta({...y,w:x.z?`zamiast ${C.nazwa(x.s)}`:x.k&&Z.tryb=='los'?`na kości ${x.k}`:''},w.length||x.z||Z.krysztal?`<div class="cw">${x.z?`<button ${a('czCof',i)}>Cofnij wymianę</button>`:w.length?`<button ${a('czWym',i)}>Wymień</button>`:''}${Z.krysztal?`<button ${a('czZap',i)}>Zapomnij i wylosuj nowy</button>`:''}</div>`:'')}).join('')}${s.d.map(x=>karta(x)).join('')}</div>`:''}
  ${Z.tryb=='los'&&s.r.length&&!s.r.some(x=>x.z)?`<p class="nt">${Z.wym>1?'Dwa czary możesz':'Jeden czar możesz'} wymienić na signature spell${Z.zamiany.length?' albo na czar swojej armii':''}.</p>`:''}`};
 const znajdz=(id,uid)=>{const l=listy().find(l=>l.id==id);return[l,['characters','core','special','rare','mercenaries','allies'].flatMap(k=>l[k]||[]).find(u=>u.id==uid)]};
 const cof=(l,f,t)=>{const przed=JSON.stringify(C.magowie(l).map(({u})=>[u.id,u.czary]));zm(f);tost(t,()=>zm(()=>JSON.parse(przed).forEach(([id,c])=>{const u=znajdz(l.id,id)[1];if(u)if(c)u.czary=c;else delete u.czary})))};
 return{panel,karta,kiedy,
 ekran(){const l=listy().find(x=>x.id==E().l),m=l?C.magowie(l):[];return gora('Czary')+`<main><div class="pad"><p class="nt">${esc(l?.name||'')}. Czary losuje się przed każdą bitwą, zanim wystawicie armie.</p>${m.some(x=>x.s.Z.tryb=='los')?`<button class="go" ${at('czWsz',l.id)}>${m.some(x=>x.s.Z.tryb=='los'&&x.s.r.length)?'Losuj wszystkim od nowa':'Losuj wszystkim'}</button>`:''}${m.map(({k,u})=>`<h2>${esc(naz(u))}</h2>${panel(l,k,u)}`).join('')||'<p class="nt">Na tej liście nie ma czarodzieja.</p>'}</div></main>`},
 akcje:{czaryL(id){if(document.querySelector('#dlg').open)document.querySelector('#dlg').close();idz({e:'czary',l:id})},
  czaryB(){const m=moje().filter(l=>C.magowie(l).length),g=m.find(l=>l.id==H().wcz()?.w?.[1]?.l);if(g)idz({e:'czary',l:g.id});else if(!m.length)tost('Żadna lista nie ma czarodzieja');else if(m.length==1)idz({e:'czary',l:m[0].id});else dlg(`<h2 id="dt">Która lista?</h2>${m.map(l=>`<button class="mi" ${at('czaryL',l.id)}>${esc(l.name)}</button>`).join('')}`)},
  czLos(id,uid){const[l,u]=znajdz(id,uid),byl=C.stan(l,u).r.length;let r;const f=()=>{r=C.losuj(l,u)};if(byl)cof(l,f,'Wylosowano nowe czary');else{zm(f);tost('Kości: '+r.join(', '))}},
  czWsz(id){const l=listy().find(l=>l.id==id);cof(l,()=>C.magowie(l).forEach(({u})=>C.losuj(l,u)),'Wylosowano czary')},
  czRecz(){P.set('pow.czaryRecz',P.get('pow.czaryRecz')=='1'?'0':'1');rys()},
  czTak(id,uid,sz,s){const[l,u]=znajdz(id,uid);if(C.przelacz(l,u,sz,s)){zapisz();rys()}else tost('Masz już komplet. Odznacz najpierw inny czar.')},
  czIle(id,uid,d){const[l,u]=znajdz(id,uid),s=C.stan(l,u);zm(()=>C.zapis(l,u,{n:Math.max(0,Math.min(s.Z.ile,s.ile1+d)),r:[]}))},
  czDod(id,uid,i,j){const[l,u]=znajdz(id,uid),d=[...C.stan(l,u).wybD];d[i]=j;zm(()=>C.zapis(l,u,{d}))},
  czSzk(id,uid,i,v){const[l,u]=znajdz(id,uid),s=C.stan(l,u),t=[...s.sz];t[i]=v;zm(()=>{u.czary={l:t,n:s.ile1,d:s.wybD}})},
  czWym(id,uid,i){const[l,u]=znajdz(id,uid),s=C.stan(l,u);dlg(`<h2 id="dt">Wymień: ${esc(C.nazwa(s.r[i].s))}</h2>${C.wymiany(s,i).map((x,j)=>{const o=C.opis(x.s);return`<button class="mi wmi" ${at('czNa',id,uid,i,j)}><span><b>${esc(C.nazwa(x.s))}</b><small>${kiedy(o.c[0])}, ${esc(nl(x.l))}</small><small>${esc(o.t)}</small></span></button>`}).join('')}<button class="go" style="margin-top:14px" ${at('zamknij')}>Zostaw</button>`)},
  czNa(id,uid,i,j){const[l,u]=znajdz(id,uid);document.querySelector('#dlg').close();zm(()=>C.wymien(l,u,i,j))},czCof(id,uid,i){const[l,u]=znajdz(id,uid);zm(()=>C.cofnij(l,u,i))},
  czZap(id,uid,i){const[l,u]=znajdz(id,uid);cof(l,()=>C.zapomnij(l,u,i),'Wylosowano nowy czar')}}}}

// Model listy: czyste funkcje bez ekranu. Kształt listy jest zgodny z zapisem Old World Buildera, więc pliki da się przenosić w obie strony.
import * as S from './silnik.js';
export const KAT=['characters','core','special','rare','mercenaries','allies'];
export const KN={characters:'Characters',core:'Core',special:'Special',rare:'Rare',mercenaries:'Mercenaries',allies:'Allies'};
export const TRYBY={
 'open-war':['Open War','Podstawowe zasady z podręcznika, najwięcej swobody.'],
 'grand-melee':['Grand Melee','Jeden oddział lub bohater to najwyżej 25% punktów. Limity czarodziejów 3. i 4. poziomu.'],
 'combined-arms':['Combined Arms','Limit powtórzeń tej samej jednostki.'],
 'grand-melee-combined-arms':['Grand Melee + Combined Arms','Oba zestawy ograniczeń naraz.'],
 'battle-march':['Battle March','Małe bitwy, zwykle 500–750 pkt.']};
export const bez=n=>String(n||'').replace(/ *\{[^}]*\}/g,'').replace(/\*/g,'').trim();
export const naz=u=>u.name||bez(u.name_en);
// opisy reguł z danych bywają obiektem albo tablicą
export const uwagi=n=>(Array.isArray(n)?n:n?[n]:[]).map(x=>x.name_en).filter(Boolean);
export const podziel=t=>String(t||'').split(/,\s*(?![^(]*\))/).map(s=>s.trim()).filter(Boolean);
export const kopia=x=>structuredClone(x);

export function stworz(pobierz){ // pobierz(nazwaPliku) -> Promise<obiekt>
 const pam={},plik=n=>pam[n]??=pobierz(n).catch(e=>{delete pam[n];throw e});
 let G,MI;
 const M={
 async start(){[G,MI]=await Promise.all([plik('armie.json'),plik('magic-items.json')]);return G},
 get gra(){return G},
 armia:id=>G.armies.find(a=>a.id==id),
 // armia, do której należy skład (np. city-state-of-nuln -> empire-of-man)
 zeSkladu:s=>G.armies.find(a=>a.id==s)||G.armies.find(a=>a.armyComposition.includes(s)),
 skladNazwa:(a,s)=>s==a?'Grand Army':bez(S.nameMap[s]?.name_en||s),
 nazwaId:id=>bez(G.nazwy[id]||S.nameMap[id]?.name_en||id.replace(/-(renegade|core|special|rare|merc)$/,'').replace(/-/g,' ').replace(/^./,c=>c.toUpperCase())),
 dynastie:l=>S.getDynasties(M.armia(l.army),l.armyComposition),
 nowa(o){return{name:o.name||M.armia(o.army).name_en,description:'',game:'the-old-world',points:2000,characters:[],core:[],special:[],rare:[],mercenaries:[],allies:[],id:S.getRandomId()+Date.now().toString(36),armyComposition:o.army,compositionRule:'open-war',...o}},
 async wybor(l){const d=S.getArmyData({data:await plik(l.army+'.json'),armyComposition:l.armyComposition,dynasty:l.dynasty});return d},
 async najemnicy(l){const z=M.armia(l.army).mercenaries?.[l.armyComposition]||[];
  return(await Promise.all(z.map(async m=>{const d=S.getArmyData({data:await plik(m.army+'.json'),armyComposition:m.army});
   return['characters','core','special','rare','mercenaries'].flatMap(k=>(d[k]||[]).filter(u=>m.units.includes(u.id)).map(u=>({u,skad:m.army,typ:k})))}))).flat()},
 async sojusznicy(l){return Promise.all((M.armia(l.army).allies||[]).map(async a=>{const s=a.armyComposition||a.army,d=S.getArmyData({data:await plik(a.army+'.json'),armyComposition:s}),byl=new Set;
   return{army:a.army,sklad:s,mia:a.magicItemsArmy,j:['characters','core','special','rare'].flatMap(k=>d[k].filter(u=>!byl.has(u.name_en)&&byl.add(u.name_en)).map(u=>({u,skad:s,typ:k,mia:a.magicItemsArmy})))}}))},
 dodaj(l,kat,{u,skad,typ,mia}){const n={...kopia(u),id:u.id+'.'+S.getRandomId()+Date.now().toString(36)};
  if(skad)Object.assign(n,{army:skad,unitType:typ,magicItemsArmy:u.magicItemsArmy||mia});
  n.strength=n.strength||n.minimum;l[kat].push(S.deselectDynastyOptions(n,l.dynasty));return n.id},
 sklad:(l,u)=>u.army||l.armyComposition||l.army,
 postac:(u,kat)=>kat=='characters'||u.unitType=='characters',
 pkt:(l,u,kat)=>S.getUnitPoints({...u,type:kat},{armyComposition:M.sklad(l,u)}),
 pktKat:(l,k)=>l[k].reduce((s,u)=>s+M.pkt(l,u,k),0),
 suma:l=>KAT.reduce((s,k)=>s+M.pktKat(l,k),0),
 dost(l,u,o){return S.optionIsAvailable(o,M.sklad(l,u),l.compositionRule,u.army?undefined:l.dynasty)&&(!o.requiredMagicItem||S.unitHasItem(u,o.requiredMagicItem))},
 szyk:u=>!!u.options?.some(o=>o.name_en=='Detachment'&&o.active),
 rozmiar(l,u){return{min:M.szyk(u)&&u.minDetachmentSize||u.minimum||0,max:u.armyComposition?.[M.sklad(l,u)]?.maximum??(u.maximum||0)}},
 // zablokowane: opcja, której nie da się teraz zaznaczyć
 blok(l,u,kat,k,o,p){if(o.alwaysActive)return true;const on=x=>x.active||x.alwaysActive;
  if(p){const w=p.options;return!on(o)&&!!o.exclusive&&!M.radio(k,w,p)&&w.some(x=>x!=o&&x.exclusive&&on(x)&&M.dost(l,u,x))||(k!='options'&&M.szyk(u))}
  if(k=='command')return M.szyk(u)||M.postac(u,kat)&&o.exclusive!==false&&!o.active&&u.command.some(x=>x!=o&&x.active&&x.exclusive!==false);
  if(k=='options')return!!o.exclusive&&!o.active&&u.options.some(x=>x!=o&&x.exclusive&&x.active);
  return false},
 radio:(k,w,p)=>k=='options'&&!!p&&!p.useCheckboxes&&w.every(x=>x.exclusive),
 jedenZ:(k,u,o)=>k=='mounts'||k=='equipment'&&!o.group||k=='armor'&&(u.armor.length>1||!!o.activeDefault),
 przelacz(l,u,kat,k,id,i){const o=u[k].find(x=>x.id==id);if(!o)return;
  if(i!=null){const x=o.options[i];if(M.blok(l,u,kat,k,x,o))return;const n=!x.active;if(n&&M.radio(k,o.options,o))o.options.forEach(y=>y.active=false);x.active=n;return}
  if(M.blok(l,u,kat,k,o))return;
  if(k=='mounts')u.mounts.forEach(x=>x.active=x==o);
  else if(k=='equipment'){const n=o.group?!o.active:true;u.equipment.forEach(x=>{if(x.group===o.group)x.active=x==o&&n})}
  else if(k=='armor'){if(M.jedenZ(k,u,o))u.armor.forEach(x=>x.active=x==o);else o.active=!o.active}
  else{const n=!o.active;if(k=='options'&&o.group!==undefined)u.options.forEach(x=>{if(x.group===o.group)x.active=false});o.active=n}
  M.przytnij(l,u)},
 przytnij(l,u){if(!u.minimum)return;const r=M.rozmiar(l,u);u.strength=Math.max(r.min,r.max?Math.min(r.max,u.strength||0):u.strength||0);
  u.detachments?.forEach(d=>{const z=M.rozmiarOdd(u,d);d.strength=Math.max(z.min,Math.min(z.max,d.strength))})},
 // oddziały towarzyszące (detachments)
 async wyborOdd(l,u){if(!u.regimentalUnit)return[];const s=M.sklad(l,u),a=u.army?M.zeSkladu(s).id:l.army,d=S.getArmyData({data:await plik(a+'.json'),armyComposition:u.army?s:l.armyComposition,dynasty:u.army?undefined:l.dynasty}),w=[...d.core,...d.special,...d.rare];
  return u.allowedDetachments?.length?u.allowedDetachments.map(id=>w.find(x=>x.id==id)).filter(Boolean):w.filter(x=>x.detachment)},
 rozmiarOdd(u,d){const n=d.scaleWithUnit?u.strength:1,min=(d.minDetachmentSize||0)*n||5;return{min,max:Math.max(min,(d.maxDetachmentSize||0)*n||Math.floor(u.strength/2))}},
 dodajOdd(u,d){if(u.detachments?.length>=(u.maxDetachments||1/0))return;(u.detachments||=[]).push({id:d.id+'.'+S.getRandomId(),name_en:d.name_en,points:d.points,strength:d.minDetachmentSize||5,minDetachmentSize:d.minDetachmentSize||5,maxDetachmentSize:d.maxDetachmentSize,scaleWithUnit:d.scaleWithUnit,...kopia({equipment:d.equipment,armor:d.armor,options:d.options,specialRules:d.specialRules,armyComposition:d.armyComposition})});},
 przelaczOdd(d,k,id){const o=d[k].find(x=>x.id==id);if(k=='equipment'||k=='armor'&&o.activeDefault)d[k].forEach(x=>{if(!x.stackable)x.active=x==o});
  else{if(!o.active&&o.exclusive&&d[k].some(x=>x.exclusive&&x.active))return;o.active=!o.active}},
 // przedmioty magiczne: m = {g: indeks grupy} albo {c: id opcji dowodzenia}
 zrodlo:(u,m)=>m.c!=null?u.command.find(x=>x.id==m.c).magic:u.items[m.g],
 pula(l,u,kat,m){const z=M.zrodlo(u,m),wg=z.armyComposition?.[M.sklad(l,u)];
  const max=(m.g!=null&&!u.army&&z.dynasty?.[l.dynasty]?.maxPoints)||wg?.maxPoints||z.maxPoints||0;
  let naKat=wg?.maxItemsPerCategory||z.maxItemsPerCategory||0;if(l.army=='dwarfen-mountain-holds'&&naKat<1&&!u.army)naKat=3;
  const uz=m.c!=null?S.getUnitCommandMagicPoints({selected:z.selected,strength:u.strength}):S.getUnitMagicPoints({unit:{...u,type:kat},item:z});
  return{max,naKat,uz,wybrane:z.selected||[],typy:z.types||[]}},
 grupyMagii:(l,u)=>(u.items||[]).map((z,g)=>({z,m:{g}})).filter(({z})=>z.types?.length&&S.optionIsAvailable({armyComposition:z.armyComposition},M.sklad(l,u))),
 klucz:i=>i.name||S.normalizeRuleName(i.name_en),
 przedmioty(l,u,kat,m){const z=M.zrodlo(u,m),p=M.pula(l,u,kat,m),a=(z.magicItemsArmy&&M.armia(z.magicItemsArmy))||(u.army&&M.zeSkladu(u.army))||M.armia(l.army);
  let kt=[...a.items];if(u.magicItemsArmy){kt=kt.filter(k=>k!=a.id);if(MI[u.magicItemsArmy]&&!kt.includes(u.magicItemsArmy))kt.push(u.magicItemsArmy)}
  const s=M.sklad(l,u),zost=p.max-p.uz,tarcza=[u.equipment,u.options,u.armor,...(u.detachments||[]).flatMap(d=>[d.options,d.equipment,d.armor])].some(w=>w?.some(o=>/shield/i.test(o.name_en)||s.includes('renegade')&&/ironfist/i.test(o.name_en)));
  return kt.map(k=>({k,n:bez(S.nameMap[k]?.name_en||k),p:(MI[k]||[]).filter(i=>p.typy.includes(i.type)&&(!p.max||i.points<=p.max)&&(!i.compositionRule||i.compositionRule==l.compositionRule)&&(!i.armyComposition||S.equalsOrIncludes(i.armyComposition,s))).map(i=>{
    const w=p.wybrane.find(x=>M.klucz(x)==M.klucz(i)),kom=S.comboExclusiveCategories.includes(i.type),n=p.wybrane.reduce((q,x)=>q+(x.type==i.type?x.amount||1:0),0),mistrz=p.wybrane.some(x=>x.type==i.type&&/Master/.test(x.name_en));
    const pelno=i.nonExclusive&&i.type!='chaotic-trait'?false:p.wybrane.some(x=>!i.stackable&&!x.stackable&&x.type==i.type&&!kom&&!p.naKat||!kom&&p.naKat>0&&n>=p.naKat||kom&&n>=p.naKat||kom&&mistrz&&/Master/.test(i.name_en)||kom&&i.type==x.type&&(i.nonExclusive===false||x.nonExclusive===false));
    const drogo=!!p.max&&i.points>zost,bezT=i.type=='armor'&&/shield/i.test(i.name_en)&&!tarcza;
    const ile=w?.amount||1,maxIle=S.isMultipleAllowedItem(i)?pelno?ile:p.max?S.maxAllowedOfItem(i,ile,zost):i.maximum||99:1;
    return{i,w:!!w,ile,maxIle,blok:!w&&(drogo?'za mało punktów':pelno?'limit tej kategorii':bezT?'model bez tarczy':'')}})})).filter(g=>g.p.length)},
 wezPrzedmiot(l,u,kat,m,klucz){const z=M.zrodlo(u,m),w=(z.selected||[]);
  if(w.some(x=>M.klucz(x)==klucz)){z.selected=w.filter(x=>M.klucz(x)!=klucz);return}
  const x=M.przedmioty(l,u,kat,m).flatMap(g=>g.p).find(x=>M.klucz(x.i)==klucz);if(x&&!x.blok)z.selected=[...w,kopia(x.i)]},
 ilePrzedmiot(l,u,kat,m,klucz,d){const x=M.przedmioty(l,u,kat,m).flatMap(g=>g.p).find(x=>M.klucz(x.i)==klucz);if(!x?.w)return;const n=x.ile+d;if(n<1||n>x.maxIle&&d>0)return;M.zrodlo(u,m).selected.find(i=>M.klucz(i)==klucz).amount=n},
 lores(l,u){if(!S.isWizard(u))return[];const s=M.sklad(l,u),w=u.armyComposition?.[s]?.lores||u.lores||[],ma=n=>S.unitHasItem(u,n);
  return w.filter((x,i)=>!i||!(x=='troll-magic'&&s!='troll-horde'&&!ma("Da Hag's Brew")||x=='lore-of-the-wilds'&&s!='host-of-talsyn'&&!u.id.startsWith('gargantuan-treeman')&&!ma('Heartwood Pendant*')))},
 czary(l,u){return S.isWizard(u)?{ile:S.getUnitGeneratedSpellCount(u),z:Object.entries(S.getUnitLoresWithSpells({...u,specialRules:M.zasadyObj(l,u)},M.sklad(l,u))).filter(([,c])=>c).map(([k,c])=>({n:bez(S.nameMap[k]?.name_en||k),c:Object.keys(c).map(x=>(/\s/.test(x)?bez(x):bez(x).replace(/-/g,' ')).replace(/(^|[\s-])(?!(?:of|the|and|to|in|from|with|a)\b)\p{L}/gu,m=>m.toUpperCase()).replace(/^'?\p{L}/u,m=>m.toUpperCase()))}))}:null},
 zasadyObj:(l,u)=>S.getUnitSpecialRules({unit:u,armyComposition:u.army||l.armyComposition,dynasty:l.dynasty}),
 zasady:(l,u)=>podziel(M.zasadyObj(l,u)?.name_en),
 uwagiJ:(l,u)=>S.getUnitNotes({unit:u,armyComposition:M.sklad(l,u),compositionRule:l.compositionRule,dynasty:u.army?undefined:l.dynasty,language:'en'}),
 staty:(l,u)=>S.getStats(u,M.sklad(l,u)),
 opis:(l,u,bezMagii)=>bez(S.getAllOptions(u,{language:'en',armyComposition:M.sklad(l,u),compositionRule:l.compositionRule,dynasty:l.dynasty,noMagic:bezMagii})||''),
 // nazwy, których silnik nie zna, bo dane mają literówkę albo wariant
 zapas(n){const b=bez(n),a={'Blessing of Chaos':'Blessings of Chaos','Level 1 (or 2) Wizard':'Wizard','Chaos Armour (6+)':'Chaos Armour {warriors of chaos}'}[b];const w=b.match(/\((.+)\)$/)?.[1];if(!a&&w&&!/ only/.test(w)&&(/^champion$/i.test(w)||S.getRuleData(w)))return M.regula(/^champion$/i.test(w)?'Champions':w);if(a)return M.regula(a);if(/\[.*\]/.test(b))return M.regula(b.replace(/ *\[.*\]/,''));if(/^the storm dragon'?s fury$/i.test(b))return{str:'',url:'https://tow.whfb.app/special-rules/mastery-of-the-storm-winds',k:'spell/the-storm-dragons-fury'};if(b=='Parry')return{str:'RB, p. 190',url:'https://tow.whfb.app/troop-types-in-detail/parry',k:'troop-types-in-detail/parry'};
  return/\{renegade\}/.test(n)?{str:'',url:'https://renegade-rules.old-world-builder.com',k:'',ren:true}:null},
 regula(n,s){const r=[n,n.replace(/\*/g,''),bez(n)].reduce((r,x)=>r||S.getRuleData(x,s),null);if(!r)return M.zapas(n);const url=r.url?.split('?')[0]||'';const k=url.replace(/^https?:\/\/[^/]+\//,'');return{str:r.page||'',url,k:url.includes('renegade-rules')?k.replace(/-renegade$/,''):k,ren:url.includes('renegade-rules'),staty:r.stats,typ:r.troopType}},
 limit(l,k){const pkt=M.pktKat(l,k),r=(S.rules[l.armyComposition]||S.rules['grand-army'])[k];if(!r)return{pkt,brak:true};
  if(r.minPercent){const min=Math.floor(l.points/100*r.minPercent);return{pkt,min,proc:r.minPercent,ok:pkt>=min}}
  const max=r.maxPercent!=null?Math.floor(l.points/100*r.maxPercent):null;return{pkt,max,proc:r.maxPercent,ok:max==null||pkt<=max}},
 kategorie(l){const a=M.armia(l.army),r=S.rules[l.armyComposition]||S.rules['grand-army'];return KAT.filter(k=>l[k].length||(k=='mercenaries'?r[k]&&a.mercenaries?.[l.armyComposition]?.length:k=='allies'?r[k]&&a.allies?.length:true))},
 bledy(l){const e=[],dod=(t,kat,id)=>e.some(x=>x.t==t&&x.id==id)||e.push({t,kat,id}),suma=M.suma(l);
  if(suma>l.points)dod(`Lista przekracza limit o ${suma-l.points} pkt`);
  for(const k of KAT){const q=M.limit(l,k);if(q.brak){if(l[k].length)dod(`${KN[k]}: ten skład armii na to nie pozwala`,k)}
   else if(!q.ok)dod(q.min!=null?`${KN[k]}: brakuje ${q.min-q.pkt} pkt do wymaganych ${q.proc}%`:`${KN[k]}: o ${q.pkt-q.max} pkt ponad limit ${q.proc}%`,k)}
  const intl={formatMessage:({id})=>M.nazwaId(id)};
  let v=[];try{v=S.validateList({list:l,language:'en',intl})}catch(x){dod('Nie udało się sprawdzić zasad składu: '+x.message)}
  for(const x of v){const n=Array.isArray(x.name)?x.name.map(M.nazwaId).join(' lub '):bez(x.name).replace(/ or /g,' lub ').replace(/ and /g,' i ');
   const T=TX[x.message.replace('misc.error.','')];dod(T?T({...x,name:n,option:bez(x.option),command:bez(x.command)}):x.message,KAT.includes(x.section)?x.section:undefined)}
  const imienni={};
  for(const k of KAT)for(const u of l[k]){const n=naz(u);
   if(u.named)(imienni[u.name_en]||=[]).push([k,u]);
   if(u.minimum){const r=M.rozmiar(l,u);if(u.strength<r.min)dod(`${n}: minimum ${r.min} modeli`,k,u.id);if(r.max&&u.strength>r.max)dod(`${n}: maksimum ${r.max} modeli`,k,u.id)}
   for(const m of M.magie(l,u)){const p=M.pula(l,u,k,m);if(p.max&&p.uz>p.max)dod(`${n}: przedmioty magiczne o ${p.uz-p.max} pkt ponad limit`,k,u.id);
    if(p.wybrane.length){for(const w of S.itemsUsedElsewhere(p.wybrane,l,u.id))dod(`${bez(w.itemName)} może wystąpić w armii tylko raz`,k,u.id);
     if(p.typy.some(t=>S.comboExclusiveCategories.includes(t)))for(const w of S.combosUsedElsewhere(p.wybrane.filter(i=>S.comboExclusiveCategories.includes(i.type)),l,u.id))dod(`${n}: taki sam zestaw run lub zwojów ma już ${naz(w.unit)}`,k,u.id)}}
   (u.detachments||[]).forEach(d=>{const r=M.rozmiarOdd(u,d);if(d.strength<r.min||d.strength>r.max)dod(`${n}: ${naz(d)} musi mieć ${r.min}–${r.max} modeli`,k,u.id)})}
  for(const w of Object.values(imienni))if(w.length>1)dod(`${naz(w[0][1])} to postać imienna, może być tylko jedna`,w[1][0],w[1][1].id);
  return e},
 magie:(l,u)=>[...M.grupyMagii(l,u).map(x=>x.m),...(u.command||[]).filter(c=>c.active&&c.magic?.types?.length&&M.dost(l,u,c)).map(c=>({c:c.id}))],
 tekst(l){const w=[`${l.name} [${M.suma(l)} / ${l.points} pkt]`,[M.armia(l.army).name_en,M.skladNazwa(l.army,l.armyComposition),TRYBY[l.compositionRule]?.[0]].filter(Boolean).join(', ')];
  for(const k of KAT)if(l[k].length){w.push('',`== ${KN[k]} [${M.pktKat(l,k)} pkt] ==`);for(const u of l[k]){w.push(`${u.strength>1||u.minimum?u.strength+' ':''}${naz(u)} [${M.pkt(l,u,k)} pkt]`);const o=M.opis(l,u);if(o)w.push('  '+o);if(u.customNote)w.push('  '+u.customNote)}}
  return w.join('\n')},
 wczytaj(t){let d=JSON.parse(t);const w=(Array.isArray(d)?d:d.listy||[d]).filter(l=>l?.type!='folder');if(!w.length)throw Error('Brak list w pliku');
  return w.map(l=>{if(!M.armia(l?.army))throw Error('To nie jest lista The Old World');const n=M.nowa({army:l.army});
   if(!KAT.every(k=>!l[k]||Array.isArray(l[k])&&l[k].every(u=>u&&typeof u.id=='string'&&typeof u.name_en=='string'&&typeof u.points=='number')))throw Error('Uszkodzony plik listy');
   const r={...n,...l,id:n.id,points:+l.points||2000,armyComposition:M.armia(l.army).armyComposition.includes(l.armyComposition)?l.armyComposition:l.army,compositionRule:TRYBY[l.compositionRule]?l.compositionRule:'open-war'};KAT.forEach(k=>r[k]=l[k]||[]);return r})}
 };return M}
const TX={
 generalLeadership:()=>'Generał musi mieć najwyższe Leadership spośród bohaterów',
 notEnoughNonCharacters:()=>'Potrzebne są co najmniej 3 oddziały niebędące postaciami (bez machin, rojów i bestii wojennych)',
 notEnoughNonCharactersBattleMarch:()=>'Potrzebne są co najmniej 2 oddziały niebędące postaciami (bez rojów i bestii wojennych)',
 noGeneral:()=>'Wybierz generała',multipleGenerals:()=>'Generał może być tylko jeden',multipleBSBs:()=>'Battle Standard Bearer może być tylko jeden',
 maxUnits:x=>`${x.name}: o ${x.diff} za dużo`,minUnits:x=>`Wymagane minimum ${x.min}: ${x.name}`,requiresUnits:x=>`Potrzeba jeszcze ${x.diff}: ${x.name}`,
 requiresGeneral:x=>`Generałem musi być: ${x.name}`,requiresMagicItem:x=>`Generał musi mieć: ${x.name}`,requiresMounted:x=>`Musi mieć wierzchowca: ${x.name}`,
 requiresOption:x=>`${x.name} musi mieć opcję ${x.option}`,requiresCommand:x=>`${x.name} musi mieć opcję ${x.command}`,
 dynastyUnit:x=>`${x.name}: niedostępne dla wybranej dynastii`,dynastyMonsters:x=>`O ${x.diff} za dużo potworów, potwornej piechoty lub kawalerii (1 na 1000 pkt)`,
 dynastyGeneralMount:x=>`Generał musi mieć wierzchowca: ${x.name}`,dynastyCharacterMounts:x=>`Co najmniej ${x.min} postaci poza generałem musi mieć: ${x.name}`,dynastyLargestUnit:x=>`${x.name} nie może być największym oddziałem ${x.option}`,
 grandMelee25:()=>'Grand Melee: jeden oddział lub bohater to najwyżej 25% punktów',grandMelee50Models:()=>'Grand Melee: jeden oddział nie może mieć ponad połowy modeli armii',
 grandMeleeLevel3:()=>'Grand Melee: najwyżej 1 czarodziej 3. poziomu na 1000 pkt',grandMeleeLevel4:()=>'Grand Melee: najwyżej 1 czarodziej 4. poziomu na 2000 pkt',
 battleMarch25PercentPerCharacter:()=>'Battle March: jedna postać to najwyżej 25% punktów',battleMarch35PercentPerCore:()=>'Battle March: jeden oddział Core to najwyżej 35% punktów',battleMarch30PercentPerSpecial:()=>'Battle March: jeden oddział Special to najwyżej 30% punktów',battleMarch25PercentPerRare:()=>'Battle March: jeden oddział Rare to najwyżej 25% punktów',battleMarch25PercentPerMercenary:()=>'Battle March: jeden oddział Mercenaries to najwyżej 25% punktów',battleMarchMultiple0XUnits:()=>'Battle March: tylko jeden oddział z limitem „0-X na 1000 pkt”',
 noHierophant:()=>'Wybierz Hierophanta',multipleHierophants:()=>'Hierophant może być tylko jeden',hierophantLevel:()=>'Hierophant musi mieć najwyższy poziom magii spośród kapłanów',hierophantGeneral:()=>'Generał musi być też Hierophantem',wizardGeneral:()=>'Generał musi być czarodziejem',
 shadowGrows:x=>`${x.name}: liczba postaci (${x.min}) musi być równa liczbie oddziałów (${x.max})`};

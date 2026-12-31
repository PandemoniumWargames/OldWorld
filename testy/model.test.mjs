import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
import * as S from '../silnik.js';import {stworz,KAT} from '../model.js';
const M=stworz(async n=>JSON.parse(await readFile(new URL('../dane/'+n,import.meta.url),'utf8')));await M.start();
const wszystkie=async f=>{for(const a of M.gra.armies)for(const s of a.armyComposition){const l=M.nowa({army:a.id,armyComposition:s});await f(l,await M.wybor(l))}};
test('każda jednostka każdej armii daje się dodać, a punkty zgadzają się z Old World Builderem',async()=>{let n=0;
 await wszystkie(async(l,d)=>{for(const k of['characters','core','special','rare'])for(const u of d[k]){const x={...l,[k]:[]};M.dodaj(x,k,{u});const j=x[k][0];
  assert.equal(M.suma(x),S.getAllPoints(x),u.id);assert.ok(Number.isFinite(M.suma(x)),u.id);M.opis(x,j);M.staty(x,j);M.zasady(x,j);M.czary(x,j);M.uwagiJ(x,j);M.bledy(x);
  for(const m of M.magie(x,j))M.przedmioty(x,j,k,m);await M.wyborOdd(x,j);n++}});assert.ok(n>1000,'sprawdzono '+n);console.log('jednostek w składach:',n)});
test('każdą opcję da się przełączyć bez NaN, a wybór jednokrotny zostaje jednokrotny',async()=>{
 await wszystkie(async(l,d)=>{for(const k of['characters','core','special','rare'])for(const u of d[k]){const x={...l,[k]:[]};M.dodaj(x,k,{u});const j=x[k][0];
  for(const t of['command','equipment','armor','options','mounts'])for(const o of j[t]||[]){M.przelacz(x,j,k,t,o.id);(o.options||[]).forEach((_,i)=>M.przelacz(x,j,k,t,o.id,i));assert.ok(Number.isFinite(M.pkt(x,j,k)),u.id+' '+o.name_en)}
  if(j.mounts?.length)assert.equal(j.mounts.filter(o=>o.active).length,1,u.id)}})});
test('sojusznicy i najemnicy wczytują się dla każdego składu',async()=>{await wszystkie(async l=>{for(const g of await M.sojusznicy(l))assert.ok(g.j.length,g.sklad);for(const x of await M.najemnicy(l))assert.ok(x.u.name_en)})});
const daj=(d,k,id)=>({u:d[k].find(u=>u.id==id)});
test('ręcznie policzone punkty: 20 State Troops',async()=>{const l=M.nowa({army:'empire-of-man'}),d=await M.wybor(l),u=daj(d,'core','state-troops');M.dodaj(l,'core',u);const j=l.core[0];j.strength=20;
 let p=20*u.u.points;assert.equal(M.suma(l),p);const c=j.command[0];M.przelacz(l,j,'core','command',c.id);assert.equal(M.suma(l),p+c.points)});
test('walidacja: pusta lista wymaga generała, Core i trzech oddziałów',()=>{const t=M.bledy(M.nowa({army:'empire-of-man'})).map(e=>e.t).join('|');for(const w of['Wybierz generała','Core: brakuje 500 pkt','co najmniej 3 oddziały'])assert.ok(t.includes(w),w+' w '+t)});
test('walidacja: procenty i limit punktów',async()=>{const l=M.nowa({army:'empire-of-man',points:500}),d=await M.wybor(l);for(let i=0;i<4;i++)M.dodaj(l,'characters',{u:d.characters.find(u=>u.points>90)});
 const t=M.bledy(l).map(e=>e.t).join('|');assert.match(t,/Characters: o \d+ pkt ponad limit 50%/)});
test('przedmiot jednorazowy w dwóch oddziałach daje błąd, a pula nie przepuszcza za drogich',async()=>{const l=M.nowa({army:'empire-of-man'}),d=await M.wybor(l),u={u:d.characters.find(u=>u.items?.some(z=>z.maxPoints>=75))};
 M.dodaj(l,'characters',u);M.dodaj(l,'characters',u);for(const j of l.characters)M.wezPrzedmiot(l,j,'characters',M.grupyMagii(l,j)[0].m,'ogre blade');
 assert.ok(M.bledy(l).some(e=>/Ogre Blade może wystąpić/.test(e.t)));
 const j=l.characters[0],m=M.grupyMagii(l,j)[0].m;for(const g of M.przedmioty(l,j,'characters',m))for(const p of g.p)if(!p.w)M.wezPrzedmiot(l,j,'characters',m,M.klucz(p.i));const p=M.pula(l,j,'characters',m);assert.ok(p.uz<=p.max,`${p.uz}/${p.max}`)});
test('zapis i odczyt listy zachowuje punkty',async()=>{const l=M.nowa({army:'dwarfen-mountain-holds'}),d=await M.wybor(l);d.core.slice(0,3).forEach(u=>M.dodaj(l,'core',{u}));const [r]=M.wczytaj(JSON.stringify(l));assert.equal(M.suma(r),M.suma(l));assert.throws(()=>M.wczytaj('{"army":"x"}'));assert.throws(()=>M.wczytaj('nic'))});
test('czarodziej ma nazwy czarów',async()=>{const l=M.nowa({army:'empire-of-man'}),d=await M.wybor(l);M.dodaj(l,'characters',daj(d,'characters','master-mage'));const c=M.czary(l,l.characters[0]);assert.ok(c.ile>0);assert.ok(c.z[0].c.includes('The Summoning'),c.z[0].c.join());});

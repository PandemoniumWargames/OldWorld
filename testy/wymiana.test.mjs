import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
import {stworz,KAT} from '../model.js';import {stworzWymiane,link,ZlyKod} from '../wymiana.js';import {rysujQR,czytajQR} from '../qr.js';
globalThis.location={hostname:'x'};
const M=stworz(async n=>JSON.parse(await readFile(new URL('../dane/'+n,import.meta.url),'utf8')));await M.start();const W=stworzWymiane(M);
let z=7;const los=n=>(z=(z*1103515245+12345)%2147483648,Math.floor(z/65536)%n); // powtarzalna losowość
const widok=l=>[l.army,l.armyComposition,l.compositionRule,l.dynasty,l.points,M.suma(l),...KAT.flatMap(k=>l[k].map(u=>[u.name_en,u.strength,M.pkt(l,u,k),M.opis(l,u),JSON.stringify(M.staty(l,u)),M.zasady(l,u).join(),u.activeLore]))];
async function losowa(l,ile){const d=await M.wybor(l),naj=await M.najemnicy(l),soj=(await M.sojusznicy(l)).flatMap(g=>g.j);
 for(let i=0;i<ile;i++){const k=KAT[los(12)]||KAT[los(4)],W=k=='mercenaries'?naj:k=='allies'?soj:d[k].map(u=>({u}));if(!W.length)continue;const id=M.dodaj(l,k,W[los(W.length)]),u=l[k].find(u=>u.id==id);
  if(u.minimum)u.strength+=los(20);
  for(const t of['command','equipment','armor','options','mounts'])for(const o of u[t]||[]){if(los(3)==0)M.przelacz(l,u,k,t,o.id);if(o.stackable&&los(2))o.stackableCount=los(5);if(o.active)(o.options||[]).forEach((_,i)=>los(2)&&M.przelacz(l,u,k,t,o.id,i))}
  if(u.regimentalUnit&&los(2)){const w=await M.wyborOdd(l,u);if(w.length){M.dodajOdd(u,w[los(w.length)]);const x=u.detachments[0];x.strength+=los(5);for(const t of['equipment','options'])for(const o of x[t]||[])if(los(2))M.przelaczOdd(x,t,o.id)}}
  for(const m of M.magie(l,u))for(let j=0;j<3;j++){const p=M.przedmioty(l,u,k,m).flatMap(g=>g.p).filter(x=>!x.blok&&!x.w);if(p.length&&los(2)){const y=M.klucz(p[los(p.length)].i);M.wezPrzedmiot(l,u,k,m,y);if(los(2))M.ilePrzedmiot(l,u,k,m,y,1)}}
  const lo=M.lores(l,u);if(lo.length>1&&los(2))u.activeLore=lo[los(lo.length)]}
 return l}
test('każdy skład każdej armii: lista po wysłaniu jest taka sama',async()=>{const dl=[];
 for(const a of M.gra.armies)for(const s of a.armyComposition)for(const ile of[4,13]){const l=M.nowa({army:a.id,armyComposition:s,points:[1000,2000,1999][los(3)]}),dy=M.dynastie(l);if(dy.length&&los(2))l.dynasty=dy[los(dy.length)].id;await losowa(l,ile);
  const k=await W.spakuj(l);for(const x of k){assert.match(x,/^[0-9A-Za-z]{1,128}$/);}const r=await W.zloz(W.znajdz(k.map(link).join('\n')));assert.deepEqual(widok(r.l),widok(l),a.id+' '+s);if(ile==13)dl.push(k.join('').length)}
 dl.sort((a,b)=>a-b);console.log('list po 13 losowych oddziałów:',dl.length,'znaki: mediana',dl[dl.length>>1],'najwięcej',dl.at(-1),'w jednym kodzie:',dl.filter(x=>x<=115).length)});
test('kod QR da się odczytać, a długa lista składa się z części w dowolnej kolejności',async()=>{const l=await losowa(M.nowa({army:'empire-of-man'}),40),k=await W.spakuj(l);assert.ok(k.length>1);const zeb={};let r;
 for(const x of k.slice().reverse()){const q=rysujQR(0,'M');q.addData(link(x),'Byte');q.make();const n=q.getModuleCount(),s=4,w=(n+8)*s,b=new Uint8ClampedArray(w*w*4).fill(255);for(let y=0;y<w;y++)for(let i=0;i<w;i++){const a=(y/s|0)-4,c=(i/s|0)-4;if(a>=0&&c>=0&&a<n&&c<n&&q.isDark(a,c)){const o=(y*w+i)*4;b[o]=b[o+1]=b[o+2]=0}}
  const t=czytajQR(b,w,w)?.data;assert.equal(t,link(x));r=await W.zloz(W.znajdz(t),zeb);if(r.brak)assert.equal(r.brak.length,k.length-r.ma)}
 assert.deepEqual(widok(r.l),widok(l))});
test('link prowadzi na własną stronę, a dawny link do artefaktu dalej się wczytuje',async()=>{const l=await losowa(M.nowa({army:'skaven'}),5),[k]=await W.spakuj(l);assert.ok(link(k).startsWith('https://pandemoniumwargames.github.io/OldWorld/#w'));for(const t of[link(k),'https://claude.ai/artifact/ShvcUmV3JSjwyYAcPpi2cJ#'+k,k])assert.deepEqual(widok((await W.zloz(W.znajdz(t))).l),widok(l))});
test('zepsuty, ucięty i obcy tekst jest odrzucany',async()=>{const l=await losowa(M.nowa({army:'skaven'}),6),[k]=await W.spakuj(l);
 for(const t of['','cześć','https://claude.ai/artifact/x','#scen-2',k.slice(0,-3),k.slice(0,20)+'zz'+k.slice(22),'w11zz'+'z'.repeat(110)])await assert.rejects(async()=>W.zloz(W.znajdz(t)),ZlyKod,t);
 for(let i=0;i<300;i++){const t=Array.from({length:60},()=>'0123456789ABCDEFGHabcdefgh'[los(26)]).join('');await assert.rejects(async()=>W.zloz([{i:1,n:1,z:'AA',t}]),ZlyKod)}});

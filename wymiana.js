// Wymiana list: cała rozpiska jako krótki kod w linku. Ten sam link jest w kodzie QR, w wiadomości i na zdjęciu.
// Kod trzyma pozycje w danych gry, więc obie strony muszą mieć tę samą wersję danych. Pilnuje tego suma kontrolna.
import {KAT,bez} from './model.js';
// Linki zawsze prowadzą na własną stronę. Kody z dawnych linków do artefaktu na claude.ai mają ten sam format i dalej się wczytują.
export const ADRES='https://pandemoniumwargames.github.io/OldWorld/';
const WER=1,ZN='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',CZ=110; // miejsce, w którym działa aplikacja, przepuszcza po # najwyżej 128 znaków: litery, cyfry i myślniki
export class ZlyKod extends Error{}
/* liczby o znanym zakresie spakowane w jedną dużą liczbę */
const pisarz=()=>{const w=[];return{pisz:true,n(v,n){if(!(v>=0&&v<n))throw new ZlyKod('zakres');w.push([v,n]);return v},koniec(){let x=0n;for(const[v,n]of w.reverse())x=x*BigInt(n)+BigInt(v);let s='';while(x){s=ZN[Number(x%62n)]+s;x/=62n}return s||'0'}}};
const czytelnik=s=>{let x=0n;for(const c of s){const i=ZN.indexOf(c);if(i<0)throw new ZlyKod('znak');x=x*62n+BigInt(i)}return{n(_,n){const v=Number(x%BigInt(n));x/=BigInt(n);return v},koniec(){if(x)throw new ZlyKod('reszta')}}};
const skrot=(t,m)=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.codePointAt(0),16777619)>>>0;h^=h>>>15;return(h>>>0)%m};
const slad=(M,l)=>[l.army,l.armyComposition,l.compositionRule,l.dynasty||'',l.points,...KAT.flatMap(k=>l[k].map(u=>[k,bez(u.name_en),u.minimum?u.strength:'',M.pkt(l,u,k),M.opis(l,u),M.lores(l,u).includes(u.activeLore)?u.activeLore:''].join('|')))].join('\n');
export function stworzWymiane(M){
 // jedna wędrówka po liście w obie strony: z=źródło przy zapisie, przy odczycie go nie ma i wartości daje kod
 async function przejdz(c,z){
  const t=f=>!!c.n(z&&f()?1:0,2),duza=f=>{let v=z?Math.max(0,Math.round(+f()||0)):0,s=0,m=1;for(let i=0;i<8;i++){s+=c.n(v%8,8)*m;v=Math.floor(v/8);m*=8;if(!c.n(v?1:0,2))return s}throw new ZlyKod('liczba')};
  const zTab=(w,f)=>{const i=z?w.indexOf(f()):0;if(i<0)throw new ZlyKod('brak');return w[c.n(i,w.length)]};
  if(c.n(WER,8)!=WER)throw new ZlyKod('wersja');
  const a=zTab(M.gra.armies,()=>M.armia(z.army)),sklad=zTab(a.armyComposition,()=>z.armyComposition),tryb=zTab(['open-war','grand-melee','combined-arms','grand-melee-combined-arms','battle-march'],()=>z.compositionRule),l=M.nowa({army:a.id,armyComposition:sklad,compositionRule:tryb}),dy=M.dynastie(l);
  if(dy.length){const d=zTab([null,...dy.map(x=>x.id)],()=>dy.some(x=>x.id==z.dynasty)?z.dynasty:null);if(d)l.dynasty=d}
  l.points=t(()=>z.points%50)?duza(()=>z.points):duza(()=>z.points/50)*50;
  const pasuje=(o,s,i)=>s?.[i]?.name_en==o.name_en?s[i]:s?.find(x=>x.name_en==o.name_en);
  const opcje=(T,S)=>{if(!T?.length)return;const s=T.map((o,i)=>z?pasuje(o,S,i)||{}:null),ile=o=>o.stackableCount??o.minimum??0;
   if(!t(()=>T.some((o,i)=>!!o.active!=!!s[i].active||o.stackable&&ile(o)!=ile(s[i])||s[i].active&&o.options?.some((p,j)=>!!p.active!=!!pasuje(p,s[i].options,j)?.active))))return;
   if(t(()=>s.filter(o=>o.active).length==1)){const w=c.n(z?s.findIndex(o=>o.active):0,T.length);T.forEach((o,i)=>o.active=i==w)}else T.forEach((o,i)=>o.active=t(()=>s[i].active));
   T.forEach((o,i)=>{if(o.stackable){const n=duza(()=>ile(s[i]));if(n!=ile(o))o.stackableCount=n}
    if(o.active&&o.options?.length&&t(()=>o.options.some((p,j)=>!!p.active!=!!pasuje(p,s[i].options,j)?.active)))o.options.forEach((p,j)=>p.active=t(()=>pasuje(p,s[i].options,j)?.active))})};
  const d=await M.wybor(l);let naj,soj;
  for(const k of KAT){const ile=duza(()=>z[k].length);if(ile>150)throw new ZlyKod('za dużo');if(!ile)continue;
   const W=k=='mercenaries'?naj??=await M.najemnicy(l):k=='allies'?soj??=(await M.sojusznicy(l)).flatMap(g=>g.j):(d[k]||[]).map(u=>({u}));
   for(let i=0;i<ile;i++){const s=z?.[k][i],gdzie=()=>{const p=x=>!x.skad||x.skad==s.army;let j=W.findIndex(x=>p(x)&&s.id.startsWith(x.u.id+'.')&&x.u.name_en==s.name_en);if(j<0)j=W.findIndex(x=>p(x)&&x.u.name_en==s.name_en);if(j<0)throw new ZlyKod('jednostka: '+bez(s.name_en));return j};
    if(!W.length)throw new ZlyKod('jednostka');
    const x=W[c.n(z?gdzie():0,W.length)],id=M.dodaj(l,k,x),u=l[k].find(q=>q.id==id);
    if(u.minimum)u.strength=duza(()=>s.strength);
    for(const kk of['command','equipment','armor','options','mounts'])opcje(u[kk],s?.[kk]);
    if(u.regimentalUnit&&t(()=>s.detachments?.length)){const w=await M.wyborOdd(l,u),n=duza(()=>s.detachments.length);if(n>20||!w.length)throw new ZlyKod('oddziały');
     for(let j=0;j<n;j++){const q=s?.detachments[j],o=w[c.n(z?Math.max(0,w.findIndex(y=>y.name_en==q.name_en)):0,w.length)],m=u.detachments?.length||0;M.dodajOdd(u,o);const e=u.detachments[m];if(!e)throw new ZlyKod('oddziały');e.strength=duza(()=>q.strength);for(const kk of['equipment','armor','options'])opcje(e[kk],q?.[kk])}}
    for(const m of M.magie(l,u)){const zr=M.zrodlo(u,m),sw=()=>(m.c!=null?s.command[u.command.findIndex(y=>y.id==m.c)]?.magic:s.items?.[m.g])?.selected||[];
     if(!t(()=>sw().length))continue;const w=M.przedmioty(l,u,k,m).flatMap(g=>g.p).map(p=>p.i),n=duza(()=>sw().length);if(n>30||!w.length)throw new ZlyKod('przedmioty');zr.selected=[];
     for(let j=0;j<n;j++){const q=z&&sw()[j],y=z?w.findIndex(p=>M.klucz(p)==M.klucz(q)&&p.type==q.type):0;if(y<0)throw new ZlyKod('przedmiot: '+bez(q.name_en));const p=structuredClone(w[c.n(y,w.length)]);if(t(()=>q.amount>1))p.amount=duza(()=>q.amount);zr.selected.push(p)}}
    const lo=M.lores(l,u);if(lo.length>1){const v=zTab([undefined,...lo],()=>lo.includes(s.activeLore)?s.activeLore:undefined);if(v)u.activeLore=v}
   }}
  const h=skrot(slad(M,l),8192);if(c.n(h,8192)!=h)throw new ZlyKod('suma');
  return l}
 return{
 async spakuj(l){const c=pisarz(),w=await przejdz(c,l);if(slad(M,w)!=slad(M,l))throw new ZlyKod('różnica');const t=c.koniec(),n=Math.ceil(t.length/CZ);if(n>9)throw new ZlyKod('za długa');
  const z=ZN[skrot(t,62)]+ZN[skrot(t+'x',62)];return Array.from({length:n},(_,i)=>`w${i+1}${n}${z}${t.slice(i*CZ,(i+1)*CZ)}`)},
 // wszystkie części kodu znalezione w dowolnym tekście: linku, wiadomości albo samym kodzie
 znajdz:t=>[...String(t).matchAll(/(?:^|[#\s])w([1-9])([1-9])([0-9A-Za-z]{2})([0-9A-Za-z]{1,110})(?![0-9A-Za-z])/g)].map(m=>({i:+m[1],n:+m[2],z:m[3],t:m[4]})).filter(x=>x.i<=x.n),
 // dokłada części do zebranych; pełny komplet zwraca jako gotową listę
 async zloz(cz,zeb={}){let o;for(const x of cz){const k=x.z+x.n;(zeb[k]||={})[x.i]=x.t;o=k}
  if(!o)throw new ZlyKod('pusto');const n=+o[2],q=zeb[o],ma=Object.keys(q).length;if(ma<n)return{ma,n,brak:Array.from({length:n},(_,i)=>i+1).filter(i=>!q[i])};
  delete zeb[o];const t=Array.from({length:n},(_,i)=>q[i+1]).join('');if(ZN[skrot(t,62)]+ZN[skrot(t+'x',62)]!=o.slice(0,2))throw new ZlyKod('niepełny');const c=czytelnik(t),l=await przejdz(c,null);c.koniec();l.kod=o+skrot(t,1e6);return{l}}
 }}
/* ---------- ekrany ---------- */
let qr;const modul=()=>qr??=import('./qr.js').catch(e=>{qr=null;throw e});
export const link=k=>(location.hostname=='localhost'?location.origin+location.pathname:ADRES)+'#'+k;
export function rysunek({rysujQR},t){const q=rysujQR(0,'M');q.addData(t,'Byte');q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+4} ${y+4}h1v1h-1z`;return`<svg class="qr" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges" role="img" aria-label="Kod QR z listą"><path fill="#fff" d="M0 0h${n+8}v${n+8}H0z"/><path fill="#000" d="${d}"/></svg>`}
async function zeZdjecia(f){const{czytajQR}=await modul(),b=await createImageBitmap(f,{imageOrientation:'from-image'});
 if('BarcodeDetector'in self)try{const w=await new BarcodeDetector({formats:['qr_code']}).detect(b);if(w.length)return w.map(x=>x.rawValue).join('\n')}catch{}
 const m=Math.max(b.width,b.height),k=document.createElement('canvas'),x=k.getContext('2d',{willReadFrequently:true});
 for(const r of[1000,1600,600,2400]){const s=Math.min(1,r/m);k.width=Math.max(1,Math.round(b.width*s));k.height=Math.max(1,Math.round(b.height*s));x.drawImage(b,0,0,k.width,k.height);const w=czytajQR(x.getImageData(0,0,k.width,k.height).data,k.width,k.height);if(w?.data)return w.data;if(s==1)break}
 return''}
export function wymiana({M,at,esc,gora,herb,ik,E,idz,rys,tost,listy,zapisz,ek,skopiuj,dlg,H,P}){
 const W=stworzWymiane(M),zeb={};
 const opis=e=>/^(jednostka|przedmiot): /.test(e.message)?`Na liście jest coś, czego nie ma w danych tej aplikacji (${e.message}). Usuń to albo wyślij listę jako tekst.`:'Tej listy nie da się zapisać w kodzie. Wyślij ją jako tekst.';
 const blad=(e,skad)=>{console.info(e);const t=e.message;return t=='pusto'?skad=='foto'?'Na zdjęciu nie widać kodu listy. Zrób je z bliska, prosto i bez odblasków.':'W tym tekście nie ma kodu listy. Wklej cały link od przeciwnika.':t=='niepełny'?'Kod jest niepełny. Skopiuj cały link jeszcze raz.':'Nie udało się odczytać listy. Najczęściej ktoś ma starszą wersję aplikacji. Odświeżcie ją na obu telefonach i wyślijcie listę ponownie.'};
 async function wez(cz){const r=await W.zloz(cz,zeb);if(!r.l)return r;
  const L=listy(),jest=L.find(x=>x.wrog&&x.kod==r.l.kod);if(jest){jest.kiedy=Date.now();zapisz();return{l:jest,byla:true}}
  r.l.wrog=1;r.l.kiedy=Date.now();L.push(r.l);zapisz();return r}
 // lista przyjęta w trakcie zakładania bitwy albo liczenia punktów od razu trafia na swoje miejsce
 const pokaz=r=>{if(r.l){const s=ek(),i=s.findLastIndex(x=>x.e=='zagraj'||x.e=='licz');if(i>=0){const x=s[i],b=H().wcz();if(x.e=='zagraj')x.on=r.l.id;else if(b){H().przypisz(b,0,r.l.id);P.set('pow.bitwa',JSON.stringify(b))}ek(s.slice(0,i+1))}else ek([{e:'listy'},{e:'bitwa',l:r.l.id}]);tost(r.byla?'Tę listę już masz':'Zapisano listę przeciwnika')}else tost(`Mam część ${r.ma} z ${r.n}. Teraz kod ${r.brak.join(' i ')}.`)};
 const sprobuj=async(t,skad)=>{try{const r=await wez(W.znajdz(t));if(document.querySelector('#dlg').open)document.querySelector('#dlg').close();pokaz(r)}catch(e){dlg(`<h2 id="dt">Nie mam tej listy</h2><p class="opis">${esc(blad(e,skad))}</p><button class="go" ${at('zamknij')}>Rozumiem</button>`)}};
 return{
 async zHasza(){const h=location.hash;if(!W.znajdz(h).length)return;try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}await sprobuj(h,'link')},
 EK:{
 wyslij(){const e=E(),l=listy().find(x=>x.id==e.l);
  if(!e.q&&!e.zle)Promise.all([W.spakuj(l),modul()]).then(([k,q])=>{e.k=k;e.q=k.map(x=>rysunek(q,link(x)));e.i=0},x=>{e.zle=opis(x)}).then(()=>E()==e&&rys());
  const n=e.k?.length;return gora('Wyślij listę',{h:herb(l.army)})+`<main><div class="pad">${e.zle?`<div class="k ok zle">${esc(e.zle)}</div>`:!e.q?'<p>Przygotowuję kod…</p>':`
  <h2 class="kt" style="margin-top:0">Pokaż ten kod przeciwnikowi</h2><p class="pl1">Niech nakieruje na niego aparat w swoim telefonie i dotknie linku. Otworzy się aplikacja z Twoją listą.</p>
  ${n>1?`<p class="nt">Lista jest długa, więc ma ${n} kody. Przeciwnik skanuje je po kolei.</p><div class="sg" style="margin-bottom:8px">${e.k.map((_,i)=>`<button ${at('qrCz',i)} aria-pressed="${i==e.i}">Kod ${i+1} z ${n}</button>`).join('')}</div>`:''}${e.q[e.i]}
  <p class="nt" style="margin:10px 0 0;text-align:center">${esc(l.name)}, ${M.suma(l)} pkt</p>
  <h2>Nie siedzicie obok siebie?</h2><button class="go" ${at('qrLink')}>${n>1?'Kopiuj linki':'Kopiuj link'}</button><p class="nt" style="margin-top:8px">Wklej ${n>1?'je':'go'} przeciwnikowi w wiadomości.</p>`}
  <button class="pus" style="margin-top:8px;text-align:center" ${at('tekst',l.id)}>Kopiuj jako zwykły tekst</button>
  <p class="nt" style="margin-top:14px">Przeciwnik zobaczy jednostki, wyposażenie, przedmioty i punkty. Nie zobaczy notatek, własnych nazw ani wylosowanych czarów.</p></div></main>`},
 odbierz(){return gora('Lista przeciwnika')+`<main><div class="pad">
  <h2 class="kt" style="margin-top:0">Najprościej: zwykły aparat</h2><p class="pl1">Przeciwnik otwiera swoją listę i dotyka „Wyślij przeciwnikowi”. Nakieruj aparat telefonu na jego kod i dotknij linku.</p>
  <h2>Albo zdjęcie kodu</h2><p class="nt">Pomaga, gdy link otwiera aplikację bez listy.</p><div class="rz"><label class="kam dr plk"><input type="file" accept="image/*" capture="environment" data-qrf>Zrób zdjęcie</label><label class="kam dr plk"><input type="file" accept="image/*" data-qrf>Wybierz obraz</label></div>
  <h2>Albo link z wiadomości</h2><label for="wl" class="nt">Wklej tu cały link od przeciwnika</label><textarea id="wl" rows="3" autocomplete="off" spellcheck="false"></textarea><button class="go" style="margin-top:10px" ${at('qrWklej')}>Wczytaj listę</button></div></main>`}},
 A:{wyslij(id){const d=document.querySelector('#dlg');if(d.open)d.close();idz({e:'wyslij',l:id})},odbierz(){idz({e:'odbierz'})},qrCz(i){E().i=i;rys()},qrLink(){skopiuj(E().k.map(link).join('\n'),E().k.length>1?'Skopiowano linki':'Skopiowano link')},
  qrWklej(){return sprobuj(document.querySelector('#wl').value,'tekst')},
  async qrPlik(f){tost('Czytam kod…');let t='';try{t=await zeZdjecia(f)}catch(e){console.info(e)}return sprobuj(t,'foto')}}}}

// Buduje silnik.js, dane/*.json, czcionki.css i sw.js. Uruchom: npm run buduj
import {readFileSync as rd,writeFileSync as wr,readdirSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import esbuild from 'esbuild';
const Z=fileURLToPath(new URL('.',import.meta.url)),A=join(Z,'..'),O=join(Z,'owb');
// 1. silnik zasad z kodu Old World Buildera
await esbuild.build({entryPoints:[join(Z,'silnik-wejscie.js')],outfile:join(A,'silnik.js'),bundle:true,format:'esm',charset:'utf8',jsx:'transform',
 minifySyntax:false,treeShaking:true,banner:{js:'/* Silnik zasad i danych: Old World Builder, © nthiebes i współautorzy, CC BY 4.0, https://github.com/nthiebes/old-world-builder\n   Zmiany: wybrane moduły złączone w jeden plik. Plik tworzy zrodla/buduj.mjs, nie edytuj ręcznie. */'},
 plugins:[{name:'owb',setup(b){
  b.onResolve({filter:/^classnames$/},()=>({path:'cn',namespace:'pusty'}));
  b.onLoad({filter:/.*/,namespace:'pusty'},()=>({contents:'export default ()=>""'}));
  b.onResolve({filter:/pages\/magic$/},()=>({path:join(O,'src/pages/magic/name-map.js')}));
  b.onResolve({filter:/components\/rules-index$/},()=>({path:join(O,'src/components/rules-index/rules-map.js')}));
 }}]});
// 1b. kody QR: rysowanie (qrcode-generator, MIT) i odczyt ze zdjęcia (jsQR, Apache-2.0)
await esbuild.build({entryPoints:[join(Z,'qr-wejscie.js')],outfile:join(A,'qr.js'),bundle:true,format:'esm',charset:'utf8',legalComments:'inline',banner:{js:'/* qrcode-generator 2.0.4, © Kazuhiko Arase, MIT, https://github.com/kazuhikoarase/qrcode-generator\n   jsQR 1.4.0, © Cosmo Wolfe, Apache-2.0, https://github.com/cozmo/jsQR\n   Plik tworzy zrodla/buduj.mjs, nie edytuj ręcznie. */'}});
// 2. dane bez tłumaczeń, których nie pokazujemy
const JEZ=/^name_(?!en$)/,czysc=x=>Array.isArray(x)?x.map(czysc):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!JEZ.test(k)).map(([k,v])=>[k,czysc(v)])):x;
mkdirSync(join(A,'dane'),{recursive:true});
const js=p=>JSON.parse(rd(join(O,p),'utf8')),G='public/games/the-old-world/',nazwy={};
const en=js('src/i18n-en.json'),zap=(n,d)=>wr(join(A,'dane',n),JSON.stringify(d));
for(const f of readdirSync(join(O,G))){const d=czysc(js(G+f));
 if(f!='magic-items.json'){for(const l of Object.values(d))for(const u of l){nazwy[u.id]??=u.name_en;
   for(const k of['options','command'])(u[k]||[]).forEach(o=>o.id&&(nazwy[o.id]??=o.name_en))}}
 else for(const l of Object.values(d))for(const i of l)nazwy[i.name_en.replace(/ /g,'-').toLowerCase()]??=i.name_en;
 zap(f,d)}
const uzyte=new Set(rd(join(O,'src/utils/rules.js'),'utf8').match(/"[^"\n]+"/g).map(s=>s.slice(1,-1)));
for(const id of uzyte)if(!nazwy[id]&&en[id])nazwy[id]=en[id];
zap('armie.json',{...czysc(js('src/assets/the-old-world.json')),nazwy:Object.fromEntries(Object.entries(nazwy).filter(([k])=>uzyte.has(k)))});
// 3. czcionki w jednym arkuszu
const b=f=>rd(join(A,'czcionki',f)).toString('base64'),R={latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','latin-ext':'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'};
let css='';for(const z in R){css+=`@font-face{font-family:Grenze Gotisch;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${b(`grenze-gotisch-${z}-wght-normal.woff2`)}) format("woff2");unicode-range:${R[z]}}\n`;
 for(const w of[400,500,700])css+=`@font-face{font-family:Alegreya Sans;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b(`alegreya-sans-${z}-${w}-normal.woff2`)}) format("woff2");unicode-range:${R[z]}}\n`}
wr(join(A,'czcionki.css'),css);
// 4. opisy: zrodla/opisy/*.txt (po jednym w linii: #klucz tekst) i liczby z zrodla/profile.json
const OP={},PF=JSON.parse(rd(join(Z,'profile.json'),'utf8')),PRE={zasady:'special-rules',czary:'spell',bron:'weapons-of-war',machiny:'war-machines',przedmioty:'magic-item'};
for(const f of readdirSync(join(Z,'opisy')).sort()){const pre=PRE[f.split(/[-.]/)[0]];
 for(const w of rd(join(Z,'opisy',f),'utf8').split('\n')){const m=w.match(/^#(\S+)\s+(.+)$/);if(m){const k=m[1].includes('/')?m[1]:pre+'/'+m[1];if(OP[k])console.warn('Powtórzony opis:',k);OP[k]={o:m[2].trim()}}else if(w.trim())console.warn('Zła linia w',f+':',w.slice(0,60))}}
for(const[k,p]of Object.entries(PF.profile))(OP[k]||={o:''}).p=p;
for(const[k,c]of Object.entries(PF.czary))(OP[k]||={o:''}).c=c;
for(const k of PF.powtarzalne)if(OP[k])OP[k].w=1;
const LO=js('src/assets/lores-of-magic-with-spells.json'),WL=n=>n.replace(/-/g,n.includes(' ')?'-':' ').replace(/^\p{L}|(?<=[\s-])(?!(?:of|the|and|to|in|from|with|a)\b)\p{L}/gu,m=>m.toUpperCase());
for(const[k,c]of Object.entries(LO)){const o=['','lore-of-','lore-of-the-'].map(p=>OP['the-lores-of-magic/'+p+k]).find(Boolean);if(o)o.z=Object.entries(c).map(([n,x])=>[n,WL(n),x.index||'']);else if(!/miao|renegade/.test(k))console.warn('Szkoła bez opisu:',k)}
wr(join(A,'teksty/szkoly.json'),JSON.stringify(LO));
// typy oddziałów i ich zasady
const TT='troop-types-in-detail/',TYP={RI:'press-of-battle massed-infantry parry',HI:'steady-in-the-ranks press-of-battle massed-infantry parry',MI:'clumsy',Sw:'insignificant no-one-cares undisciplined',LCa:'split-profile-cavalry cavalry-support',HCa:'split-profile-cavalry cavalry-support',MCa:'split-profile-cavalry clumsy',WB:'undisciplined',LCh:'split-profile-chariots iron-shod-wheels churning-wheels firing-platform',HCh:'split-profile-chariots scythed-wheels lumbering iron-shod-wheels firing-platform',MCr:'ridden-monster lumbering',Be:'ridden-monster lumbering thunderstomp',WM:'split-profile-war-machine were-not-paid-to-fight weapon-of-war'};
for(const[t,r]of Object.entries(TYP))OP['typ/'+t].r=r.split(' ').map(x=>{const k=x=='ridden-monster'?'characters/characters-and-ridden-monsters':TT+x;if(!OP[k])console.warn('Zasada typu bez opisu:',k);return[x.startsWith('split')?'Split Profile':x=='were-not-paid-to-fight'?"We're Not Paid to Fight":WL(x).replace(/ In The /,' in the '),k]});
wr(join(A,'teksty/opisy.json'),JSON.stringify(OP));
// 4b. angielski: opisy pod tymi samymi kluczami i słownik napisów
const OE={},SL={d:{},w:[]};
for(const f of readdirSync(join(Z,'opisy-en')).sort()){const pre=PRE[f.split(/[-.]/)[0]];for(const w of rd(join(Z,'opisy-en',f),'utf8').split('\n')){const m=w.match(/^#(\S+)\s+(.+)$/);if(m)OE[m[1].includes('/')?m[1]:pre+'/'+m[1]]=m[2].trim()}}
for(const k in OP)if(OP[k].o&&!OE[k])console.warn('Brak angielskiego opisu:',k);for(const k in OE)if(!OP[k]?.o)console.warn('Angielski opis bez polskiego:',k);
for(const f of readdirSync(join(Z,'en')).sort())for(const w of rd(join(Z,'en',f),'utf8').split('\n')){if(!w.trim()||w[0]=='#')continue;const[a,b]=w.split(' ⇒ ');if(!b)console.warn('Zła linia słownika:',w);else if(a[0]=='~')SL.w.push([a.slice(1),b]);else{if(SL.d[a]&&SL.d[a]!=b)console.warn('Dwa tłumaczenia:',a);SL.d[a]=b}}
wr(join(A,'teksty/opisy-en.json'),JSON.stringify(OE));wr(join(A,'teksty/en.json'),JSON.stringify(SL));
// 4d. spis do wyszukiwarki: nazwy opisów (z apostrofami z danych gry) i jednostki każdej armii z pierwszym składem, w którym występują
{const M=(await import('../model.js')).stworz(async n=>JSON.parse(rd(join(A,'dane',n),'utf8')));await M.start();const slug=n=>n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’*]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),NZ={},zb=x=>{if(Array.isArray(x))x.forEach(zb);else if(x&&typeof x=='object')Object.values(x).forEach(zb);else if(typeof x=='string'&&x.length<200)for(const n of x.replace(/ *\{[^}]*\}/g,'').split(', '))NZ[slug(n)]??=n.replace(/\*/g,'').trim()};
 for(const f of readdirSync(join(A,'dane')))zb(JSON.parse(rd(join(A,'dane',f),'utf8')));
 const z={};for(const k in OP){if(k.startsWith('typ/')||!OP[k].o&&!OP[k].p)continue;const g=k.split('/').pop(),n=NZ[g];z[k]=n&&/[A-Z]/.test(n)?n:WL(g)}
 const j=[];for(const a of M.gra.armies){const byly=new Set;for(const sk of[a.id,...a.armyComposition.filter(x=>x!=a.id)]){const d=await M.wybor(M.nowa({army:a.id,armyComposition:sk}));for(const k of['characters','core','special','rare'])for(const u of d[k]||[])if(!byly.has(u.name_en)){byly.add(u.name_en);j.push([u.name_en.replace(/ *\{[^}]*\}/g,'').replace(/\*/g,''),a.id,k,u.id,sk])}}}
 wr(join(A,'teksty/spis.json'),JSON.stringify({z,j}));console.log('Spis:',Object.keys(z).length,'opisów,',j.length,'jednostek')}
// 4c. grafiki armii: spis tych, które już są
mkdirSync(join(A,'grafiki'),{recursive:true});const GR=readdirSync(join(A,'grafiki')).filter(f=>f.endsWith('.webp')).sort();
for(const f of GR)if(!readdirSync(join(A,'dane')).includes(f.replace('.webp','.json')))console.warn('Grafika nieznanej armii:',f);
wr(join(A,'grafiki/spis.js'),'// Plik tworzy zrodla/buduj.mjs\nexport default '+JSON.stringify(GR.map(f=>f.slice(0,-5)))+';\n');
// 5. pliki do pracy bez internetu; skrót treści daje nową wersję pamięci
const PLIKI=['index.html','styl.css','czcionki.css','app.js','model.js','herby.js','bitwa.js','czary.js','wymiana.js','historia.js','jezyk.js','qr.js','teksty/szkoly.json','teksty/opisy.json','teksty/scenariusze.json','teksty/sciaga.json','teksty/zmiany.json','teksty/spis.json','teksty/en.json','teksty/opisy-en.json','silnik.js','manifest.webmanifest','manifest-duzy.webmanifest','ikony/ikona.svg','ikony/ikona-192.png','ikony/ikona-512.png','ikony/apple-180.png','grafiki/spis.js',...GR.map(f=>'grafiki/'+f),...readdirSync(join(A,'dane')).map(f=>'dane/'+f)];
const h=createHash('sha256');for(const f of PLIKI)h.update(rd(join(A,f)));
wr(join(A,'sw.js'),`// Plik tworzy zrodla/buduj.mjs
const W='pow-${h.digest('hex').slice(0,12)}',P=${JSON.stringify(PLIKI)};
self.addEventListener('install',e=>e.waitUntil(caches.open(W).then(c=>c.addAll(P.map(p=>new Request(p,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pow-')&&n!=W).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method=='GET'&&new URL(e.request.url).origin==location.origin)e.respondWith(caches.open(W).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'&&await c.match('index.html'))||fetch(e.request)))});
`);
console.log('Gotowe:',PLIKI.length,'plików');

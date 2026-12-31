const{chromium}=require(process.env.PW||'playwright');const U='http://localhost:8130/';const ok=(n,x,...i)=>console.log(x?'OK  ':'ZLE ',n,...(x?[]:i));
// Sprawdza poprawki z 0.11.0. Najpierw: python3 -m http.server 8130
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();p.on('pageerror',e=>console.log('WYJ',e));const K=(s,q=p)=>q.locator(s).first().click({timeout:5000}).then(()=>q.waitForTimeout(150));
await p.goto(U);await p.waitForSelector('nav');
// dwie karty
const q=await c.newPage();await q.goto(U);await q.waitForSelector('nav');await K('[data-a=menuL]',q);await K('[data-a=dupL]',q);await p.waitForTimeout(300);
ok('druga karta widzi kopię',await p.locator('[data-a=lista]').count()==2);await K('[data-a=menuL]');await K('[data-a=dupL]');ok('nic nie ginie',await p.evaluate(()=>JSON.parse(localStorage['pow.listy']).length)==3);await q.close();
// ta sama bitwa
await K('nav [data-x*=bitwy]');await K('[data-a=bScen]');await K('[data-a=bStart]');await K('[data-a=bPkt][data-x*=krol]');const w=()=>p.evaluate(()=>JSON.parse(localStorage['pow.bitwa']).p[0].krol||0);ok('punkt',await w()==1);
await K('.pad [data-a=bScen]');ok('napis',await p.locator('[data-a=bStart]').innerText()=='Wróć do bitwy'&&!await p.locator('[data-a=bLosTu]').count());await K('[data-a=bDl]:nth-child(2)');await K('[data-a=bStart]');ok('zasady nie kasują',await w()==1);ok('zmiana długości',await p.evaluate(()=>JSON.parse(localStorage['pow.bitwa']).dl)!='staly');
await p.goBack();await p.waitForTimeout(100);await p.goBack();await p.waitForTimeout(100);await p.goBack();await p.waitForTimeout(100);await p.goBack();await p.waitForTimeout(150);
await K('[data-a=bScen]');await K('[data-a=bStart]');ok('nowa bitwa od zera',await w()==0);await K('#tost button');ok('cofnij oddaje punkty',await w()==1);
// margines okna
await K('header .ib');await K('header .ib');await K('nav [data-x*=listy]');await K('[data-a=menuL]');const r=await p.locator('#dlg').boundingBox();await p.mouse.click(r.x+5,r.y+60);ok('margines nie zamyka',await p.evaluate(()=>document.querySelector('#dlg').open));await p.mouse.click(100,50);ok('tło zamyka',!await p.evaluate(()=>document.querySelector('#dlg').open));
// enter
await K('[data-a=lista]');await K('[data-a=menuU]');await p.fill('#uz','Bob');await p.press('#uz','Enter');await p.waitForTimeout(100);ok('enter zapisuje',(await p.locator('main').innerText()).includes('Bob'));
// zakończenie bitwy z głębi: wstecz wraca, a nie stoi
ok('nawigacja boczna ukryta na telefonie',!await p.locator('.szer').isVisible());
// brak zapisu
const d=await b.newContext({viewport:{width:390,height:844}});await d.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('x')};Storage.prototype.getItem=()=>{throw Error('x')}});const s=await d.newPage();s.on('pageerror',e=>console.log('WYJ',e));await s.goto(U);await s.waitForSelector('nav');await K('nav [data-x*=bitwy]',s);await K('[data-a=bLos]',s);await K('[data-a=bStart]',s);ok('bitwa bez pamięci',await s.locator('.wyn').count()==1);
// uszkodzone listy
const f=await b.newContext();await f.addInitScript(()=>localStorage.setItem('pow.listy','{zle'));const g=await f.newPage();await g.goto(U);await g.waitForSelector('nav');await g.waitForTimeout(100);ok('komunikat o uszkodzeniu',(await g.locator('#tost').innerText()).includes('Nie udało się odczytać'));await b.close()})().catch(e=>{console.log(String(e).slice(0,500));process.exit(1)})

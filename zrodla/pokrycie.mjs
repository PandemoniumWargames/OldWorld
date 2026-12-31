// Pokazuje, których opisów brakuje. Uruchom: node zrodla/pokrycie.mjs
import {readFileSync as rd} from 'node:fs';
const S=await import('../silnik.js'),OP=JSON.parse(rd(new URL('../teksty/opisy.json',import.meta.url)));
const kl=u=>u.replace(/^https?:\/\/[^/]+\//,'').split('?')[0],mapa=S.rulesMap||S.default?.rulesMap;
if(!mapa){console.log(Object.keys(S).join(' '));process.exit()}
const br={};for(const[n,r]of Object.entries(mapa)){const k=kl(S.getRuleData(n)?.url||r.url||'');if(!OP[k]?.o&&!OP[k]?.p&&!OP[k]?.c)(br[k.split('/')[0]]||=new Set).add(k)}
for(const g in br)console.log(g,br[g].size,[...br[g]].slice(0,+process.argv[2]||60).join(' '));

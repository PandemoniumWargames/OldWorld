// Własne, uproszczone herby armii. [podział tarczy, kolor 1, kolor 2, kolor godła, godło]
const D={pal:'<path d="M50 0h50v120H50z"/>',pas:'<path d="M0 44h100v34H0z"/>',skos:'<path d="M0 0h34L100 78v42H92L0 12z"/>',szew:'<path d="M50 34 100 84v36H92L50 70 8 120H0V84z"/>',cw:'<path d="M50 0h50v58H50zM0 58h50v62H0z"/>',glo:'<path d="M0 0h100v34H0z"/>',slup:'<path d="M33 0h34v120H33z"/>',pole:''};
const G={
 slonce:'<circle cx="50" cy="54" r="13"/><path d="M50 24l5 13H45zM50 84l5-13H45zM20 54l13-5v10zM80 54l-13-5v10zM29 33l13 6-7 7zM71 33l-6 13-7-7zM29 75l6-13 7 7zM71 75l-13-6 7-7z"/>',
 korona:'<path d="M24 72V40l13 13 13-21 13 21 13-13v32zM24 76h52v8H24z"/>',
 topor:'<path d="M46 24h8v66h-8zM54 30c16-6 24 4 24 14S70 64 54 58zM46 30c-16-6-24 4-24 14s8 20 24 14z"/>',
 mlot:'<path d="M46 46h8v44h-8zM26 26h48l4 6v12l-4 6H26l-4-6V32z"/>',
 gwiazda:'<path d="M46 22h8v64h-8zM18 50h64v8H18zM50 10l9 15H41zM50 98l9-15H41zM6 54l15-9v18zM94 54l-15-9v18zM27 27l46 46-5 6-46-46zM73 27 27 73l5 6 46-46z"/>',
 lilia:'<path d="M50 20c10 12 12 22 6 36h-12c-6-14-4-24 6-36zM42 58c-4-16-22-18-24-4 0 8 6 12 12 8 0 0 2-4-2-6 8-2 10 6 8 10zM58 58c4-16 22-18 24-4 0 8-6 12-12 8 0 0-2-4 2-6-8-2-10 6-8 10zM34 62h32v7H34zM45 71h10l5 19H40z"/>',
 rogi:'<path d="M38 50C20 50 14 36 18 20c6 12 14 14 24 16h16c10-2 18-4 24-16 4 16-2 30-20 30l-4 26-8 14-8-14z"/>',
 lisc:'<path d="M50 18c26 16 30 42 4 62v12h-8V80C20 60 24 34 50 18z"/>',
 ankh:'<path fill-rule="evenodd" d="M50 20c14 0 18 12 14 22l-8 12h20v10H56v28H44V64H24V54h20l-8-12c-4-10 0-22 14-22zm0 9c-6 0-8 5-6 10l6 9 6-9c2-5 0-10-6-10z"/>',
 orzel:'<path d="M50 24l7 8-4 6 5 8 24-14-6 20-18 12 8 24H34l8-24-18-12-6-20 24 14 5-8-4-6z"/>',
 sztylet:'<path d="M50 96 42 54h16zM28 44h44v8H28zM45 24h10v20H45zM50 14l7 7-7 7-7-7z"/>',
 trojkat:'<path fill-rule="evenodd" d="M50 22 84 80H16zm0 20L32 71h36zM46 16h8v76h-8z"/>',
 nietoperz:'<path d="M50 40l5-10 3 12c10-8 22-10 32-4-8 4-10 12-10 20-8-4-14-2-18 6l-12 20-12-20c-4-8-10-10-18-6 0-8-2-16-10-20 10-6 22-4 32 4l3-12z"/>',
 plomien:'<path fill-rule="evenodd" d="M52 16c2 18 26 28 24 50-2 16-14 24-26 24S24 82 24 66c0-12 8-18 12-30 6 6 8 10 8 16 8-8 10-22 8-36zM50 60c-6 8-10 12-8 18s14 6 16 0-4-10-8-18z"/>',
 kiel:'<path d="M26 22c24 2 30 26 24 66C32 74 20 50 26 22zM74 22C58 26 54 40 56 62c12-8 20-22 18-40z"/>',
 waz:'<path d="M62 24c14 4 14 20 2 24l-20 6c-6 2-4 8 2 8l20 2c16 4 14 24-2 26H30v-9h32c6 0 6-7 0-8l-20-2c-18-2-18-22-2-27l18-6c4-2 2-5-2-5l-6 5-6-9z"/>',
 wieza:'<path d="M28 24h10v8h7v-8h10v8h7v-8h10v20l-6 6v40H56V72a6 6 0 0 0-12 0v18H34V50l-6-6z"/>',
 smok:'<path d="M22 32c14-14 38-12 50 2l10-2-6 10c8 18-4 36-22 38-14 2-22-8-18-18 4-8 16-8 18 0-6-2-9 2-6 6 8 4 16-6 14-16-4-14-22-18-34-10l4 8-12-4z"/>'};
const H={'renegade-crowns':['cw','#6d5a45','#a28a63','#f1e2bd','korona'],'empire-of-man':['pal','#8e1f1f','#d8b04a','#f8f0da','orzel'],'orc-and-goblin-tribes':['skos','#3f6b2e','#22301b','#e4c04b','kiel'],'dwarfen-mountain-holds':['glo','#274a78','#c59a3f','#f0e6cf','mlot'],'warriors-of-chaos':['pole','#33201f','','#b9342a','gwiazda'],'kingdom-of-bretonnia':['cw','#28509a','#b8262a','#f2cc52','lilia'],'beastmen-brayherds':['szew','#6a3b22','#3f2415','#e2c79a','rogi'],'wood-elf-realms':['pole','#2f5a34','','#d7c265','lisc'],'tomb-kings-of-khemri':['pas','#d0a951','#1f6d78','#2a1c10','ankh'],'high-elf-realms':['pole','#e9eaf0','','#2b57a5','slonce'],'dark-elves':['pal','#4a2a66','#241733','#d3cfe0','sztylet'],skaven:['skos','#5b5f35','#2f3320','#9be04a','trojkat'],'vampire-counts':['pole','#1f1c22','','#b32134','nietoperz'],'daemons-of-chaos':['szew','#7d2360','#3c1440','#f0a13a','plomien'],'ogre-kingdoms':['pas','#8a5a2c','#4d2f18','#efe0bd','topor'],lizardmen:['glo','#1f7f7a','#cfa13a','#f3edd2','waz'],'chaos-dwarfs':['slup','#6e1f17','#231a18','#e3a33a','wieza'],'grand-cathay':['pole','#12665a','','#ecc95e','smok']};
export const barwa=id=>H[id]?.[1]=='#e9eaf0'?'#2b57a5':H[id]?.[1]||'#555';
let nr=0;
export const herb=(id,kl='')=>{const h=H[id]||H['renegade-crowns'],k='t'+nr++;return`<svg class="herb ${kl}" viewBox="-5 -5 110 130" aria-hidden="true"><defs><clipPath id="${k}"><path d="M0 0h100v62c0 30-24 48-50 58C24 110 0 92 0 62z"/></clipPath></defs><g clip-path="url(#${k})"><path fill="${h[1]}" d="M0 0h100v120H0z"/><g fill="${h[2]}">${D[h[0]]}</g><path fill="#fff" opacity=".1" d="M0 0h50v120H0z"/><g fill="${h[3]}" stroke="#0006" stroke-width="1.4">${G[h[4]]}</g></g><path fill="none" stroke="#6e6251" stroke-width="7" d="M0 0h100v62c0 30-24 48-50 58C24 110 0 92 0 62z"/><path fill="none" stroke="#d9cbae" stroke-width="2.5" d="M-2-2h104v64c0 31-25 50-52 60C23 112-2 93-2 62z"/></svg>`};
// szeroki obraz armii: grafika z katalogu grafiki/, a gdy jej jeszcze nie ma, godło armii na jej barwach
import GR from './grafiki/spis.js';
const znak=(h,k)=>`<svg class="${k}" viewBox="10 8 80 94"><g fill="${h[1]=='#e9eaf0'?h[1]:h[3]}">${G[h[4]]}</g></svg>`;
export const baner=(id,kl='')=>{const h=H[id]||H['renegade-crowns'];return`<div class="bw ${kl}" aria-hidden="true">${GR.includes(id)?`<img class="ban" src="grafiki/${id}.webp" alt="" width="1080" height="576" decoding="async">`:`<div class="ban bez" style="--b:${barwa(id)}">${znak(h,'bz')}${znak(h,'bz sr')}${znak(h,'bz')}</div>`}</div>`};

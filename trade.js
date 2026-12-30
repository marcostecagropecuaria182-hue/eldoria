'use strict';
// ===== trade between players: each one puts items and gold, both lock, both confirm =====
// it travels in the presence of each player; the items offered wait apart (escrow) once confirmed
const TRMAX=6,TRSL=['elmo','peito','braco','luvas','calca','botas','amuleto','anel1','arma'];
const trNo=()=>{const S=G.S;return!S||S.adm||S.admOn};
// a copy of an item that only carries known fields with sane values
function trClean(i){if(!i||typeof i!=='object')return null;const s=TRSL.includes(i.s)?i.s:null;if(!s)return null;const n=(v,a,b)=>Math.round(nm(v,a,b,a));const o={s,r:n(i.r,0,5),lv:n(i.lv,1,MAXLV),ic:String(i.ic||'chest').slice(0,20),n:String(i.n||'Item').slice(0,60),up:n(i.up,0,RMAX)};
if(s==='arma'){o.c=CLS[i.c]?i.c:'guerreiro';if(Array.isArray(i.d))o.d=[n(i.d[0],0,1e6),n(i.d[1],0,1e6)]}if(i.df)o.df=n(i.df,0,1e6);if(i.cr)o.cr=n(i.cr,0,100);if(i.m2)o.m2=1;if(i.fj)o.fj=nm(i.fj,0,1,0);
if(i.at&&typeof i.at==='object'){o.at={};for(const k of['for','agi','vig','int'])if(i.at[k])o.at[k]=n(i.at[k],0,5000)}return o}
const trMine=()=>{const T=G.tr;if(!T)return[];return(T.fin?T.fin.items:T.esc?T.esc.items:T.of.map(u=>G.S.inv.find(i=>i.u===u)).filter(Boolean))};
const trSig=(L,au)=>JSON.stringify([L.map(i=>[i.s,i.r,i.lv,i.n,i.up]),au|0]);
const trName=()=>{const d=G.tr&&prs(G.tr.w);return d?pnm(d):'Jogador'};
function trReset(msg){const T=G.tr;if(!T)return;if(T.esc)trBack(T.esc);G.tr=null;G.trO=null;if(msg)toast('people',msg);if(G.panel==='troca')UI.close()}
// gives back what was put apart
function trBack(e){const S=G.S;for(const i of e.items)if(S.inv.length<BAGMAX)S.inv.push(i);S.au+=e.au;delete S.trEsc;save()}
// ---- asking
function trAsk(id){if(trNo()){toast('people','O ADM não pode negociar');return}const d=prs(id);if(!d||!NET.me){toast('people','Este jogador saiu');return}if(G.tr){toast('people','Termine a negociação aberta primeiro');return}G.tr={id:rid(),w:id,st:'ask',of:[],au:0,lk:0,ok:0,t:G.now()};toast('people','Pedido de troca enviado para '+pnm(d))}
// ---- what goes into my presence
{const o=ptPres;ptPres=()=>{const r=o();const T=G.tr;if(T){const L=trMine().map(trClean).filter(Boolean),au=T.fin?T.fin.au:T.esc?T.esc.au:T.au;r.tr=[T.id,T.w,T.st,T.st==='open'||T.st==='done'?L:[],au,T.lk,T.ok,trSig(L,au)]}else if(G.trNo)r.tr=G.trNo;return r}}
// ---- what comes from the other player
{const o=ptNet;ptNet=function(q,d){o.apply(this,arguments);const id=q.peer;if(!id||id===NET.me||!G.S)return;const R=d.tr;if(!Array.isArray(R)||R[1]!==NET.me)return;const tid=String(R[0]||'').slice(0,12),st=R[2];
if(st==='ask'&&!G.tr){if(G.trSeen===tid||G.mode!=='play'||trNo())return;G.trSeen=tid;ask(pnm(d)+' quer negociar',`Abrir uma troca de itens e ouro com ${pnm(d)} (${(CLS[d.c]||CLS.guerreiro).n}, nível ${nm(d.l,1,100,1)|0})?`,()=>{if(G.tr)return;G.tr={id:tid,w:id,st:'open',of:[],au:0,lk:0,ok:0,t:G.now()};UI.open('troca')},()=>{G.trNo=[tid,id,'x',[],0,0,0,''];later(4,()=>{G.trNo=null})});return}
const T=G.tr;if(!T||T.id!==tid||T.w!==id)return;T.seenT=G.now();
if(st==='x'&&T.st!=='done'){trReset(pnm(d)+' cancelou a troca');return}
if(T.st==='ask'&&st==='open'){T.st='open';UI.open('troca');SFX.click()}
const L=(Array.isArray(R[3])?R[3]:[]).slice(0,TRMAX).map(trClean).filter(Boolean),au=Math.round(nm(R[4],0,1e12,0)),sig=trSig(L,au);
const old=G.trO;G.trO={L,au,lk:R[5]?1:0,ok:R[6]?1:0,sig};
// the other side changed its offer: look again before confirming
if(old&&old.sig!==sig&&!T.esc&&T.st==='open'){T.lk=0;T.ok=0}
if(!old||old.sig!==sig||old.lk!==G.trO.lk||old.ok!==G.trO.ok)if(G.panel==='troca')UI.render();
trTry()}}
// ---- both confirmed: each side takes what the other gave
function trTry(){const T=G.tr,O=G.trO;if(!T||!O||T.st!=='open'||!T.esc||!T.ok||!O.ok||!O.lk)return;if(O.sig!==T.seen){T.ok=0;T.lk=0;trBack(T.esc);T.esc=null;toast('people','A oferta mudou. Confira de novo');if(G.panel==='troca')UI.render();return}
const S=G.S;for(const i of O.L){i.u=++IID;S.inv.push(i)}S.au+=O.au;delete S.trEsc;T.fin=T.esc;T.esc=null;T.st='done';save(1);SFX.quest();banner('Troca feita!',O.L.length+' item(ns) e '+nfm(O.au)+' de ouro de '+trName(),3.5);later(5,()=>{if(G.tr===T){G.tr=null;G.trO=null}});if(G.panel==='troca')UI.close()}
// ---- buttons
function trClick(d){const T=G.tr,S=G.S;if(d.trq){trAsk(d.trq);UI.render();return 1}if(!T)return 0;
if(d.trx){trNo2();return 1}
if(T.st!=='open')return 1;
if(d.tri){if(T.lk){toast('people','Destrave a oferta para mudar');return 1}const u=+d.tri,k=T.of.indexOf(u);if(k>=0)T.of.splice(k,1);else if(T.of.length<TRMAX){const i=S.inv.find(i=>i.u===u);if(i)T.of.push(u)}else toast('people','No máximo '+TRMAX+' itens por troca');UI.render();return 1}
if(d.trl){if(T.esc)return 1;if(!T.lk){T.au=Math.min(T.au,S.au);T.lk=1;T.seen=G.trO?G.trO.sig:null}else{T.lk=0;T.ok=0}UI.render();return 1}
if(d.trk){const O=G.trO;if(!T.lk||!O||!O.lk){toast('people','Os dois precisam travar a oferta primeiro');return 1}if(T.esc)return 1;const mine=trMine();if(S.inv.length-mine.length+O.L.length>BAGMAX){toast('bag','Sua mochila não tem espaço para esta troca');return 1}if(S.au<T.au){toast('coin','Ouro insuficiente');T.lk=0;UI.render();return 1}
// put apart what I give, so it cannot be used or sold meanwhile
S.inv=S.inv.filter(i=>!T.of.includes(i.u));S.au-=T.au;T.esc={items:mine,au:T.au};S.trEsc=T.esc;T.ok=1;T.seen=O.sig;save();UI.render();trTry();return 1}
return 0}
function trNo2(){const T=G.tr;if(!T)return;G.trNo=[T.id,T.w,'x',[],0,0,0,''];later(4,()=>{G.trNo=null});trReset('Troca cancelada')}
{const o=ptClick;ptClick=d=>{if(d.trq||d.trx||d.tri||d.trl||d.trk)return trClick(d);return o(d)}}
// a player who leaves ends the trade; an old escrow (page closed in the middle) comes back
{const o=UI.tick;UI.tick=function(dt){const r=o.apply(this,arguments);const T=G.tr;if(G.mode==='play'&&G.S){if(!T&&G.S.trEsc){trBack(G.S.trEsc);toast('bag','Os itens de uma troca não terminada voltaram para a mochila')}if(T&&T.st!=='done'){const gone=!NET.all||!NET.all.get(T.w);if(gone||G.now()-(T.seenT||T.t)>(T.st==='ask'?30:15))trReset(T.st==='ask'?'O pedido de troca não foi respondido':'A troca foi cancelada: o outro jogador saiu')}}return r}}
// ---- the page
UI.p_troca=function(){const T=G.tr,S=G.S,O=G.trO;if(!T)return`<section class="box trb"><h2>Troca</h2><p class="mut">Nenhuma troca aberta. Vá em Grupo e toque em "Negociar" ao lado de um jogador.</p></section>`;
if(T.st==='ask')return`<section class="box trb"><h2>Troca</h2><p class="sub">Esperando ${esc(trName())} aceitar...</p><button class="btn" data-trx="1" id="trx">Cancelar</button></section>`;
const mine=trMine(),row=(i,a)=>`<div class="sh">${this.it(i,a||'')}<span><b style="color:${RARE[i.r][1]}">${esc(i.n)}${i.up?' +'+i.up:''}</b><i>${RARE[i.r][0]}, nível ${i.lv}. ${this.lines(i)}</i></span></div>`;
const lock=T.esc||T.lk,ol=O&&O.lk,st=T.esc?(O&&O.ok?'Fechando...':'Você confirmou. Esperando '+esc(trName())+' confirmar'):T.lk&&ol?'As duas ofertas estão travadas. Confira e toque em Confirmar':T.lk?'Esperando '+esc(trName())+' travar':ol?esc(trName())+' travou. Trave a sua também':'Escolha os itens e o ouro, depois trave';
const inv=S.inv.filter(i=>!T.of.includes(i.u));
return`<section class="box trb"><h2>Você oferece</h2><div class="scrl" data-sc="tr1">${mine.map(i=>row(i,lock?'':`data-tri="${i.u}"`)).join('')||'<p class="mut">Nenhum item. Toque nos itens da mochila abaixo.</p>'}
<div class="trau">${icon('coin',20)}<input id="trau" type="number" min="0" max="${S.au}" step="1" value="${T.esc?T.esc.au:T.au}" ${lock?'disabled':''}> de ouro <span class="mut sm">(você tem ${nfm(S.au)})</span></div>
${lock?'':`<h3>Sua mochila (toque para colocar na troca, até ${TRMAX})</h3><div class="trg">${inv.map(i=>this.it(i,`data-tri="${i.u}" title="${esc(i.n)}"`)).join('')||'<p class="mut">Mochila vazia.</p>'}</div>`}</div></section>
<section class="box trb"><h2>${esc(trName())} oferece ${ol?'🔒':''}</h2><div class="scrl" data-sc="tr2">${O&&O.L.length?O.L.map(i=>row(i)).join(''):'<p class="mut">Nenhum item ainda.</p>'}<div class="trau">${icon('coin',20)}<b>${nfm(O?O.au:0)}</b> de ouro</div></div>
<p class="sub">${st}</p><div class="trbt"><button class="btn" data-trl="1" id="trl" ${T.esc?'disabled':''}>${T.lk?'Destravar':'Travar oferta'}</button><button class="gold" data-trk="1" id="trk" ${T.lk&&ol&&!T.esc?'':'disabled'}>Confirmar troca</button><button class="btn" data-trx="1" id="trx">Cancelar</button></div>
<p class="mut sm">Só itens da mochila e ouro. Eldrium e itens equipados não entram. Se o outro mudar a oferta, a sua destrava para você conferir de novo.</p></section>`};
// the amount of gold typed
$('#menu').addEventListener('change',e=>{if(e.target.id!=='trau'||!G.tr||G.tr.lk||G.tr.esc)return;G.tr.au=Math.max(0,Math.min(G.S.au,Math.floor(+e.target.value||0)));e.target.value=G.tr.au});
// tab while a trade is open, and the button beside each player in Grupo
{const o=UI.render;UI.render=function(){o.call(this);const n=$('#menu nav');if(n&&G.tr&&G.tr.st!=='done'&&!n.querySelector('#tb-troca')){const b=document.createElement('button');b.className='tb'+(G.panel==='troca'?' on':'');b.dataset.p='troca';b.id='tb-troca';b.textContent='🤝 Troca';const x=n.querySelector('#mclose');n.insertBefore(b,x)}}}
const trBtn=id=>`<button class="btn" data-trq="${esc(id)}" ${G.tr||trNo()?'disabled':''}>Negociar</button>`;
document.body.insertAdjacentHTML('beforeend',`<style>.trb{width:min(480px,49%);display:flex;flex-direction:column;min-height:0;max-height:100%}#menu.troca{gap:10px}.trb .scrl{flex:1 1 auto;min-height:0;overflow:auto}.trau{display:flex;align-items:center;gap:8px;margin:10px 0}.trau input{width:130px;min-height:38px;font-size:16px;background:#1a140e;color:#ffe2a4;border:1px solid #8a6a3a;padding:0 8px}.trg{display:flex;flex-wrap:wrap;gap:6px}.trbt{display:flex;gap:8px;flex-wrap:wrap}.trbt .btn,.trbt .gold{width:auto;flex:1 1 auto;margin:0}.touch .trb{width:49%}</style>`);

// ===== announcement for everyone online when a red (Mythic) item drops =====
{const o=giveItem;giveItem=function(i){const r=o.apply(this,arguments);if(i&&i.r===5&&G.S&&G.mode==='play'&&!trNo()){G.ann=[Date.now(),String(i.n).slice(0,60)];annShow(G.S.name,i.n,1)}return r}}
function annShow(who,item,me){banner('✨ DROP MÍTICO! ✨',(me?'Você':who)+' conseguiu '+item+'!',5);SFX.lvl();logMsg&&logMsg(null,'✨ '+who+' conseguiu '+item+'!')}
{const o=ptPres;ptPres=()=>{const r=o();if(G.ann&&Date.now()-G.ann[0]<60000)r.ann=G.ann;return r}}
{const o=ptNet;const seen=new Map();ptNet=function(q,d){o.apply(this,arguments);const A=d.ann;if(!Array.isArray(A)||!q.peer||q.peer===NET.me||!G.S)return;const t=nm(A[0],0,1e15,0);if(seen.get(q.peer)===t)return;const first=!seen.has(q.peer);seen.set(q.peer,t);if(first&&Date.now()-t>15000)return;if(G.mode==='play')annShow(pnm(d),String(A[1]||'um item mítico').slice(0,60),0)}}

// ===== minimap: on the phone two quick touches open the big map, on the computer one click =====
let miniT=0;function miniTap(){const t=performance.now();if(t-miniT<450){miniT=0;UI.open('mapa')}else miniT=t}
document.body.insertAdjacentHTML('beforeend','<style>#mini{pointer-events:auto;cursor:pointer;touch-action:none}</style>');
{const go=e=>{if(!e.target||e.target.id!=='mini'||G.mode!=='play'||G.panel)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();if(e.pointerType==='mouse')UI.open('mapa');else miniTap()};const st=e=>{if(e.target&&e.target.id==='mini'){e.stopPropagation();e.stopImmediatePropagation()}};window.addEventListener('pointerdown',go,true);for(const t of['touchstart','mousedown','pointerup','touchend','click'])window.addEventListener(t,st,{capture:true,passive:true})}

// old saves: the griffin became the phoenix and the nightmare horse became Bahamut
{const o=UI.enter;UI.enter=function(){const S=G.S;if(S){const R={grifo:'fenix',pesadelo:'bahamut'};if(S.mts)S.mts=[...new Set(S.mts.map(k=>R[k]||k))];if(R[S.mt])S.mt=R[S.mt];if(S.mtl)for(const k in R)if(S.mtl[k]!==undefined){S.mtl[R[k]]=S.mtl[k];delete S.mtl[k]}}return o.apply(this,arguments)}}

// ===== mount effects: fire for the Phoenix, purple smoke for the Chimera, gold for Bahamut =====
{const o=mtSync;mtSync=function(a,dt){const r=o.apply(this,arguments);const D=a.mt&&MNT[a.mt],m=a.mo;if(!D||!D.fx||!m||a.dead||hyp(a.x-P.x,a.z-P.z)>60)return r;a.fxT=(a.fxT||0)-dt;if(a.fxT>0)return r;const mv=Math.min(1,(a.spd||0)/6)+(m.hv||0);a.fxT=QUAL.hi?.035:.06;const s=D.s,y=a.y+(D.fx==='ouro'?2.6:.8)*s*(D.fx==='ouro'?.5:1),sn=Math.sin(a.yaw),cs=Math.cos(a.yaw),R=Math.random;
if(D.fx==='fogo'){for(let i=0;i<1+mv*2;i++){const b=-(.5+R()*.4)*s,w=(R()-.5)*.6*s;part(a.x+sn*b+cs*w,y+.15*s+R()*.3,a.z+cs*b-sn*w,(R()-.5)*.4,.6+R()*.6,(R()-.5)*.4,.7+R()*.4,.10+R()*.08,R()<.5?[3.2,1.1,.25]:[3.4,2.2,.5],{k:3})}if(m.hv>.2&&R()<.6){const sd=R()<.5?-1:1,w=sd*(.6+R()*.9)*s;part(a.x+cs*w,y+.35*s,a.z-sn*w,0,.3,0,.6,.09,[3.2,1.4,.3],{k:3})}}
else if(D.fx==='sombra'){if(R()<.5+mv*.5){const b=(R()-.3)*.8*s;part(a.x+sn*b,a.y+.3+R()*.5,a.z+cs*b,(R()-.5)*.3,.25,(R()-.5)*.3,1.2,.28,[.45,.18,.55],{k:1,gr:.3,a:.45})}}
else if(D.fx==='ouro'){for(let i=0;i<1+mv;i++){const b=(R()-.5)*3*s,w=(R()-.5)*1.4*s;part(a.x+sn*b+cs*w,a.y+(1.2+R()*1.6)*s,a.z+cs*b-sn*w,0,.4+R()*.4,0,.9,.07,[3.4,2.5,.7],{k:3})}}
return r}}

// credits of the 3D models used under Creative Commons Attribution
{const o=UI.p_ajuda;if(o)UI.p_ajuda=function(){return o.apply(this,arguments).replace(/<\/section>\s*$/,`<p class="mut sm" style="margin-top:12px">Créditos dos modelos 3D (licença CC BY 4.0): Fênix Imortal, baseada em "phoenix bird" de NORBERTO-3D (Sketchfab). Quimera do Abismo, baseada em "Chimera tabletop figure" (Sketchfab). Bahamut, baseado em "DRAGO 3D MODEL FREE" de Oscar Creativo (Sketchfab). Ambos modificados para o jogo.</p></section>`)}}

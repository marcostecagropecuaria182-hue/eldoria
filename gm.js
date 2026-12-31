// ===== GM do site: so a conta do dono. Os avisos e o "puxar" vao assinados com a chave do GM, que so ele tem =====
{const CONTA='4c5a5dd56b5b074b4e0a926c48b16eb135523945c9c1ddb679e741eae8fe55d9';// e-mail da conta, embaralhado
const PUB={kty:'EC',crv:'P-256',x:'Ql7vCEXRiuGaDCqv4n7r02uRdDqmplYzfp7gAqIDj0c',y:'phK3r1L-CGCPXT1FwAI0Z1TIZZ7oHylE634bXu4A0Qw'};
const ALG={name:'ECDSA',hash:'SHA-256'},CURVA={name:'ECDSA',namedCurve:'P-256'},bytes=t=>new TextEncoder().encode(t),b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))),deB64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
let dono=false,priv=null,pub=null;const vistos=new Map(),feitos=new Set();
window.ehGM=()=>dono;
const usaGM=n=>/g[^a-z0-9]*m/.test(String(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase());
document.addEventListener('submit',e=>{if(e.target.id!=='cform'||dono||!usaGM(G.nc&&G.nc.name))return;e.preventDefault();e.stopPropagation();$('#cerr').textContent='As letras "GM" são reservadas para o GM. Escolha outro nome.';$('#cname').focus()},true);
async function conta(){let m='';try{m=(JSON.parse(localStorage.getItem('eldoriaSessao'))||{}).email||''}catch(e){}if(!m||!window.crypto||!crypto.subtle)return false;const h=await crypto.subtle.digest('SHA-256',bytes(m.trim().toLowerCase()));return[...new Uint8Array(h)].map(v=>v.toString(16).padStart(2,'0')).join('')===CONTA}
const publica=async()=>pub||(pub=await crypto.subtle.importKey('jwk',PUB,CURVA,false,['verify']));
async function usaChave(d){try{const k=await crypto.subtle.importKey('jwk',{...PUB,d},CURVA,false,['sign']),s=await crypto.subtle.sign(ALG,k,bytes('teste'));if(!await crypto.subtle.verify(ALG,await publica(),s,bytes('teste')))return false;priv=k;localStorage.setItem('kgmChave',d);return true}catch(e){return false}}
const texto=(id,c)=>JSON.stringify([id,c.t,c.k,c.a||'',c.x||0,c.z||0,c.m||0,c.txt||'']);
async function assina(c){c.t=Date.now();c.s=b64(await crypto.subtle.sign(ALG,priv,bytes(texto(NET.me,c))));return c}
// confere a assinatura uma vez so e guarda a resposta
function vale(id,c){if(!c||typeof c.s!=='string'||c.s.length>100||!(Math.abs(Date.now()-c.t)<300000))return false;const k=id+'|'+c.s+'|'+texto(id,c);if(!vistos.has(k)){vistos.set(k,false);publica().then(p=>crypto.subtle.verify(ALG,p,deB64(c.s),bytes(texto(id,c)))).then(ok=>{vistos.set(k,ok);if(ok)revisa()}).catch(()=>{})}return vistos.get(k)}
function ir(m,x,z){if(G.mode!=='play'||P.dead||!(m===0||OUT[m]))return false;if(UI.close&&G.panel)UI.close();navStop();G.combatT=0;x=clamp(+x||0,-500,500);z=clamp(+z||0,-500,500);if(m===ZN.id&&!ZN.dg)tp(x,z);else zoneGo(m,[x,z]);return true}
function faixa(t){let f=$('#gmaviso');if(!f){f=document.createElement('div');f.id='gmaviso';f.style.cssText='position:fixed;left:50%;top:16%;transform:translateX(-50%);z-index:60;max-width:min(560px,90vw);padding:12px 20px;border:2px solid #ffd27a;border-radius:8px;background:rgba(40,26,8,.94);color:#ffe9b0;font:600 17px Barlow,sans-serif;text-align:center;pointer-events:none';document.body.appendChild(f)}f.textContent='📣 GM: '+t;f.hidden=false;clearTimeout(f.t);f.t=setTimeout(()=>f.hidden=true,9000);logMsg(null,'📣 GM: '+t)}
function ordem(id,d){const c=d.gmc;if(!c||feitos.has(c.s)||!vale(id,c))return;feitos.add(c.s);if(c.k==='aviso')faixa(String(c.txt).slice(0,160));else if(c.k==='vem'&&c.a===NET.me&&ir(c.m,c.x,c.z))toast('check','O GM puxou você')}
// o nome ganha [GM] so quando a assinatura confere; ninguem mais consegue usar a marca
function marca(q){const d=q.presence;if(!d||q.sameTab||typeof d.n!=='string')return;const n=d.n.replace(/\[\s*g\s*m\s*\]\s*/ig,'');d.n=(vale(q.peer,d.gmb)&&d.gmb.k==='oi'?'[GM] ':'')+n;ordem(q.peer,d)}
function revisa(){if(!NET.all)return;for(const q of NET.all.values()){marca(q);const p=G.peers.get(q.peer);if(p&&q.presence&&q.presence.n)p.name=q.presence.n.slice(0,18)}}
const antes=onPeers;onPeers=function(ch){for(const q of[...ch.joined,...ch.updated])marca(q);return antes.apply(this,arguments)};
let oi=0;setInterval(async()=>{const d=await conta();dono=d;if(!d){priv=null;return}ADM.own=1;
if(!priv){const s=localStorage.getItem('kgmChave');if(s)await usaChave(s)}
if(priv&&NET.room&&NET.me&&Date.now()-oi>8000){oi=Date.now();NET.room.presence({gmb:await assina({k:'oi'})}).catch(()=>{})}
const b=$('#gmb');if(b)b.hidden=false},1000);
async function manda(c){if(!priv||!NET.room||!NET.me){toast('gear','Sem conexão ou sem chave de GM');return}await assina(c);await NET.room.presence({gmc:c})}
// quem esta online
const jogadores=()=>[...(NET.all||new Map()).values()].filter(q=>!q.sameTab&&q.presence&&q.presence.n).map(q=>({id:q.peer,d:q.presence}));
UI.p_gm=function(){if(!dono)return'<section class="box admb"><h2>GM</h2></section>';
const linha=(t,h)=>`<div class="admr"><h3>${t}</h3><div>${h}</div></div>`,campo=(id,ph,tp='text')=>`<input id="${id}" type="${tp}" placeholder="${ph}" maxlength="160" autocomplete="off" style="flex:1;min-width:180px;min-height:40px;padding:0 10px;border-radius:6px;border:1px solid #8a6a32;background:#fff;color:#111;font:inherit">`;
let h='<section class="box admb"><h2>Painel do GM</h2><p class="sub">Só a sua conta vê esta tela.</p><div class="admw" data-sc="gm">';
if(!priv)h+=linha('Chave do GM (cole uma vez neste aparelho)',campo('gmk','Cole a chave aqui','password')+'<button class="btn" data-gm="chave">Ativar</button>');
else{const L=jogadores();h+=linha('Aviso para todos',campo('gmt','Escreva o aviso')+'<button class="btn" data-gm="aviso">Enviar</button>')
+linha('Jogadores online ('+L.length+')',L.length?L.slice(0,30).map(j=>`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;width:100%"><span style="flex:1;min-width:150px">${esc(pnm(j.d))} · Nv. ${nm(j.d.l,1,999,1)|0} · ${esc(zName(j.d.mp|0)||'')}${j.d.in?' (masmorra)':''}</span><button class="btn" data-gm="ir" data-id="${esc(j.id)}">Ir até</button><button class="btn" data-gm="puxar" data-id="${esc(j.id)}">Puxar</button></div>`).join(''):'<span>Ninguém mais online agora.</span>')+'<button class="btn" data-gm="lista">Atualizar lista</button>'}
return h+linha('Poderes','<button class="btn" data-gm="adm">Nível, não morrer, mapas…</button>')+'</div></section>'};
const M=$('#menu');for(const t of['keydown','keyup'])M.addEventListener(t,e=>{if(/^gm[kt]$/.test(e.target.id)){e.stopPropagation();if(t==='keydown'&&e.key==='Enter')M.querySelector(`[data-gm="${e.target.id==='gmk'?'chave':'aviso'}"]`).click();if(e.key==='Escape')UI.close()}});
M.addEventListener('click',async e=>{const b=e.target.closest('[data-gm]');if(!b||!dono)return;const o=b.dataset.gm,q=NET.all&&NET.all.get(b.dataset.id),d=q&&q.presence;SFX.click();
if(o==='adm'){UI.open('adm');return}if(o==='lista'){UI.render();return}
if(o==='chave'){if(await usaChave($('#gmk').value.trim())){oi=0;toast('check','Modo GM ligado')}else toast('gear','Chave errada');UI.render();return}
if(o==='aviso'){const t=$('#gmt').value.trim().slice(0,160);if(!t)return;await manda({k:'aviso',txt:t});$('#gmt').value='';faixa(t);return}
if(!d){toast('gear','Esse jogador saiu');UI.render();return}
if(o==='ir'){if(d.in){toast('gear','Ele está dentro de uma masmorra');return}ir(d.mp|0,(+d.x||0)+1.5,+d.z||0)}
else if(o==='puxar'){if(ZN.dg){toast('gear','Saia da masmorra para puxar alguém');return}await manda({k:'vem',a:q.peer,m:ZN.id,x:+(P.x+1.5).toFixed(2),z:+P.z.toFixed(2)});toast('check','Puxando '+pnm(d))}});
$('#sts').insertAdjacentHTML('beforeend','<button id="gmb" hidden style="min-height:40px;padding:0 12px;background:rgba(90,60,16,.94);border:1px solid #ffd873;color:#ffe9b0;font-weight:600;font-size:14px;pointer-events:auto;justify-self:start;grid-column:1">👑 GM</button>');
$('#gmb').onclick=e=>{e.stopPropagation();if(dono)UI.open('gm')}}

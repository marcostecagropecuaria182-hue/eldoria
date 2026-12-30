'use strict';
// tocar num jogador abre o menu (grupo e troca); em grupo aparece a missao do grupo abaixo da missao
{document.head.insertAdjacentHTML('beforeend',`<style>
#jog{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:13;width:min(280px,80vw);display:flex;flex-direction:column;gap:8px;padding:14px;text-align:center;background:rgba(20,16,12,.97);border:1px solid #c79747;box-shadow:0 10px 40px #000}
#jog[hidden],#gmis[hidden]{display:none}#jog b{font:700 19px Cinzel,serif;color:#9fd6ff}#jog i{font-style:normal;font-size:13px;color:#b9ab90}
#jog button{min-height:44px;font-size:16px;font-weight:600;background:#5b3416;color:#ffe9c0;border:1px solid #a87c38}#jog button:disabled{opacity:.5}#jog button.f{background:transparent;color:#d9c9a5}
#gmis{position:absolute;z-index:3;padding:6px 10px 8px;background:rgba(12,24,14,.82);border:1px solid #4f8a52;font-size:13px;line-height:1.3;color:#e6f0df;pointer-events:auto}#gmis h3{font-size:13px;color:#8dec8a;font-weight:600}#gmis b{display:block;font-size:16px;color:#f3cd75}
#gmis button{margin-top:5px;min-height:34px;padding:0 12px;font-weight:600;background:#2f5a32;color:#eaffe6;border:1px solid #6fbf72}</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="jog" hidden></div>');$('#hud').insertAdjacentHTML('beforeend','<div id="gmis" hidden></div>');
const box=$('#jog'),gm=$('#gmis');let quem=null;
const fecha=()=>{box.hidden=true;quem=null};
function abre(id){const d=prs(id);if(!d)return;quem=id;const meu=isMem(id),lider=ptLead()==='me';
box.innerHTML=`<b>${esc(pnm(d))}</b><i>${(CLS[d.c]||CLS.guerreiro).n}, nível ${nm(d.l,1,100,1)|0}${meu?', no seu grupo':''}</i>`+
(meu?(lider?'<button data-j="tirar">Tirar do grupo</button>':'')+'<button data-j="sair">Sair do grupo</button>':'<button data-j="grupo">Convidar para o grupo</button>')+
'<button data-j="troca">Trocar itens</button><button class="f" data-j="">Fechar</button>';box.hidden=false;SFX.click()}
box.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;const id=quem,o=b.dataset.j;fecha();if(!id)return;
if(o==='grupo'){ptInvite(id);if(G.pt)toast('people','Convite enviado')}else if(o==='tirar')ptKick(id);else if(o==='sair')ptLeave();else if(o==='troca'){trAsk(id);if(G.tr)UI.open('troca')}});
for(const t of['pointerdown','mousedown','touchstart'])box.addEventListener(t,e=>e.stopPropagation(),{passive:true});
// qual jogador esta embaixo do dedo (nome ou corpo)
function em(x,y){if(G.mode!=='play'||G.panel||!NET.me)return null;let melhor=null,dm=1e9;for(const[id,p]of G.peers){if(!p.B)continue;const s=p.scl||1,alto=project(p.x,p.y+(p.my||0)+1.95*s+.2,p.z),pe=project(p.x,p.y+(p.my||0),p.z);if(!alto||!pe)continue;
const larg=Math.max(46,(pe[1]-alto[1])*.3),dx=Math.abs(x-alto[0]);if(dx<larg&&y>alto[1]-36&&y<pe[1]+12&&dx<dm){dm=dx;melhor=id}}return melhor}
let ini=null;
addEventListener('pointerdown',e=>{ini=e.target===cv?{x:e.clientX,y:e.clientY,t:performance.now(),i:e.pointerId}:null},true);
addEventListener('pointerup',e=>{const a=ini;ini=null;if(!a||a.i!==e.pointerId||e.pointerType==='mouse'||performance.now()-a.t>600||Math.hypot(e.clientX-a.x,e.clientY-a.y)>16)return;const id=em(e.clientX,e.clientY);if(id)abre(id);else fecha()},true);
// no computador: clique com o mouse solto
addEventListener('mousedown',e=>{if(G.touch||e.target!==cv||document.pointerLockElement)return;const id=em(e.clientX,e.clientY);if(id){e.stopPropagation();e.preventDefault();abre(id)}else fecha()},true);
// tambem pelo cartao do jogador no canto
$('#party').addEventListener('click',e=>{const c=e.target.closest('.pm');if(!c)return;const id=c.dataset.ally||([...G.peers].find(([,p])=>c.querySelector('b').textContent.startsWith(p.name+' '))||[])[0];if(id)abre(id)});
// ---- missao do grupo
const chefe=()=>{const l=Object.keys(BOSSX).sort((a,b)=>MOB[a].lv[0]-MOB[b].lv[0]),pode=l.filter(k=>G.S.lv>=grpMin(k)&&!gwLeft(k));return pode[pode.length-1]||l.find(k=>G.S.lv<grpMin(k))||l[0]};
let html='';
function missao(){const q=$('#quest');if(G.mode!=='play'||!G.S||!G.pt||!mems().length||G.panel){gm.hidden=true;return}
const k=chefe(),n=MOB[k].n.split(',')[0],lider=ptLead()==='me',lo=G.S.lv<grpMin(k),espera=gwLeft(k);
const h=`<h3>Missão do grupo (${mems().length+1}/${PTMAX})</h3><b>${G.inst&&G.inst.b?'Derrotem o chefe juntos':n}</b>`+
(G.inst&&G.inst.b?'Saiam dos círculos vermelhos':lo?'Pede nível '+grpMin(k)+'. Cacem juntos para subir: mais XP perto do grupo':espera?'Prêmio de novo em '+leftTxt(espera):lider?'<button data-g="'+k+'">Chamar o grupo</button>':'Esperando o líder chamar');
if(h!==html){html=h;gm.innerHTML=h}gm.hidden=false;const r=q.getBoundingClientRect(),w=Math.max(200,Math.min(260,r.width||220));
Object.assign(gm.style,{width:w+'px',top:(r.height?r.bottom+6:170)+'px',left:Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2>innerWidth/2?r.right-w:r.left))+'px'})}
gm.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)grpCall(b.dataset.g)});
for(const t of['pointerdown','mousedown','touchstart'])gm.addEventListener(t,e=>e.stopPropagation(),{passive:true});
setInterval(()=>{missao();if(quem&&(!prs(quem)||G.panel||G.mode!=='play'))fecha()},400)}

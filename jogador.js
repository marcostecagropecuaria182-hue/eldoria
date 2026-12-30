'use strict';
// tocar num jogador abre o menu (grupo e troca); em grupo aparece a missao do grupo abaixo da missao
{document.head.insertAdjacentHTML('beforeend',`<style>
#jog{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:13;width:min(280px,80vw);display:flex;flex-direction:column;gap:8px;padding:14px;text-align:center;background:rgba(20,16,12,.97);border:1px solid #c79747;box-shadow:0 10px 40px #000}
#jog[hidden],#gmis[hidden]{display:none}#jog b{font:700 19px Cinzel,serif;color:#9fd6ff}#jog i{font-style:normal;font-size:13px;color:#b9ab90}
#jog button{min-height:44px;font-size:16px;font-weight:600;background:#5b3416;color:#ffe9c0;border:1px solid #a87c38}#jog button:disabled{opacity:.5}#jog button.f{background:transparent;color:#d9c9a5}
#qtog{position:absolute;z-index:4;height:28px;padding:0 10px;font-size:12.5px;font-weight:600;color:#ffe9c0;background:rgba(40,28,14,.92);border:1px solid #a87c38;pointer-events:auto}#qtog[hidden]{display:none}#gmis{position:absolute;z-index:3;overflow:auto;padding:4px 6px 6px;background:rgba(10,14,10,.78);border:1px solid #4f8a52;font-size:12px;line-height:1.25;color:#e6f0df;pointer-events:auto;text-align:left}#gmis h3{font-size:13px;color:#8dec8a;font-weight:600}#gmis p{margin-top:4px}#gmis em{font-style:normal;color:#f3cd75;font-weight:600}
#gmis .gl{display:flex;gap:5px;align-items:center;padding:0;border:1px solid transparent}#gmis .gl.on{border-color:#8be08a}#gmis .gl.dd{opacity:.45}#gmis img{width:20px;height:20px;border-radius:50%;object-fit:cover}#gmis .gl>span{flex:1;min-width:0}#gmis b{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden}#gmis i{font-style:normal;font-weight:400;color:#b9ab90}#gmis i.f{display:block;font-size:11px;color:#a9dd93}#gmis s{display:block;height:4px;background:#1c130d}#gmis u{display:block;height:100%;background:#3fae4a}
#gmis button{margin-top:4px;width:100%;min-height:30px;font-weight:600;background:#2f5a32;color:#eaffe6;border:1px solid #6fbf72}</style>`);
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
// ---- quadro do grupo: ate 5 jogadores com a funcao de cada um, e a missao do grupo
const FUNCAO={guerreiro:'Tanque',alado:'Tanque',arqueiro:'Dano à distância',mago:'Dano em área',assassino:'Dano de perto',curandeiro:'Cura'};
const chefe=()=>{const l=Object.keys(BOSSX).sort((a,b)=>MOB[a].lv[0]-MOB[b].lv[0]),pode=l.filter(k=>G.S.lv>=grpMin(k)&&!gwLeft(k));return pode[pode.length-1]||l.find(k=>G.S.lv<grpMin(k))||l[0]};
function linha(id,d,hp,lider){const c=CLS[d.c]?d.c:'guerreiro',longe=id!=='me'&&!G.peers.has(id);
return`<div class="gl ${G.ally===id?'on':''} ${d.dd?'dd':''}" data-gl="${esc(id)}"><img src="${por(c,d.ap&&d.ap.sex)}" alt=""><span><b>${lider?'👑 ':''}${esc(pnm(d))} <i>${nm(d.l,1,100,1)|0} · ${longe?'longe':FUNCAO[c]}</i></b><s><u style="width:${Math.round(nm(hp,0,100,100))}%"></u></s></span></div>`}
let html='';
// botao para esconder a missao (em grupo ela comeca escondida, para mostrar os companheiros)
$('#hud').insertAdjacentHTML('beforeend','<button type="button" id="qtog" hidden></button>');const qt=$('#qtog');let esconde=null,antes=0;
qt.addEventListener('click',e=>{esconde=!qt.dataset.h;painel();qt.blur();e.stopPropagation()});
for(const t of['pointerdown','mousedown','touchstart'])qt.addEventListener(t,e=>e.stopPropagation(),{passive:true});
function missaoVis(q,n){if(n!==antes&&(!n||!antes))esconde=null;antes=n;const h=esconde===null?n>0:esconde,r=q.getBoundingClientRect(),ok=G.mode==='play'&&!G.panel&&r.height>0;
q.style.visibility=h?'hidden':'';qt.hidden=!ok;if(ok){qt.dataset.h=h?'1':'';qt.textContent=h?'Missão ▸':'Ocultar';Object.assign(qt.style,{left:r.left+'px',top:(h?r.top:r.bottom+3)+'px'})}return{h,r}}
function painel(){const q=$('#quest'),M=G.S&&G.pt?mems():[],tem=G.mode==='play'&&M.length&&!G.panel;
const{h:oculta,r}=missaoVis(q,M.length);$('#party').style.visibility=M.length?'hidden':'';if(!tem){gm.hidden=true;return}
const S=G.S,ld=ptLead(),k=chefe(),n=MOB[k].n.split(',')[0],lo=S.lv<grpMin(k),espera=gwLeft(k);
let h=`<h3>Grupo ${M.length+1}/${PTMAX}</h3>`+linha('me',{c:S.cls,n:S.name,l:S.lv,ap:S.ap,dd:P.dead},S.hp/G.d.mhp*100,ld==='me')+M.map(m=>linha(m.id,m.d,m.d.hp,ld===m.id)).join('');
if(M.length+1<PTMAX)h+='<button data-mais="1">+ Convidar</button>';
h+=`<p><em>Missão do grupo:</em> `+(G.inst&&G.inst.b?'derrotem o chefe juntos e saiam dos círculos vermelhos':`${n}. `+(lo?'Pede nível '+grpMin(k):espera?'prêmio em '+leftTxt(espera):ld==='me'?'':'o líder chama'))+'</p>';
if(!(G.inst&&G.inst.b)&&!lo&&!espera&&ld==='me')h+='<button data-g="'+k+'">Chamar para o chefe</button>';
if(h!==html){html=h;gm.innerHTML=h}gm.hidden=false;
// no lugar da missao; com a missao aberta, ao lado dela (ou abaixo, em tela estreita)
const w=180,lado=!oculta&&r.width&&innerWidth>innerHeight,x=lado?r.right+8:oculta&&r.width?r.left:8,y=r.height?(oculta?r.top+34:lado?Math.max(64,r.top):r.bottom+6):150;
Object.assign(gm.style,{width:w+'px',left:Math.max(4,Math.min(x,innerWidth-w-6))+'px',top:y+'px',maxHeight:Math.max(140,innerHeight-y-(G.touch?120:90))+'px'})}
gm.addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g)return grpCall(g.dataset.g);if(e.target.closest('[data-mais]'))return UI.open('grupo');
const l=e.target.closest('[data-gl]');if(!l||l.dataset.gl==='me')return;const id=l.dataset.gl;
// o curandeiro toca para escolher quem curar; as outras classes abrem o menu
if(G.S.cls==='curandeiro'){G.ally=G.ally===id?null:id;html='';SFX.click()}else abre(id)});
for(const t of['pointerdown','mousedown','touchstart'])gm.addEventListener(t,e=>e.stopPropagation(),{passive:true});
setInterval(()=>{painel();if(quem&&(!prs(quem)||G.panel||G.mode!=='play'))fecha()},400)}
// convite de grupo ou de troca: notificacao no alto, com mais tempo para responder
{document.head.insertAdjacentHTML('beforeend',`<style>.touch #ask,.touch.land #ask{top:8px;width:min(420px,94vw);padding:10px 14px;border:2px solid #ffd27a;box-shadow:0 0 18px rgba(255,200,90,.55),0 10px 30px #000}.touch #ask b{font-size:17px}.touch #ask p{font-size:14px}.touch #ask div{margin-top:8px}.touch #ask .btn{flex:1;min-height:46px;font-size:17px}.touch #ask .btn.y{background:#2f6a34;border-color:#8be08a;color:#fff}</style>`);
const pergunta=ask;ask=function(t,p,yes,no,s){pergunta(t,p,yes,no,Math.max(s||0,60));
// a caixa de conversa nao pode ficar por cima do convite
const c=$('#digita');if(c&&c.style.display!=='none')c.querySelector('button[type=button]').click();
if(G.touch){$('#asky').textContent='Aceitar';try{navigator.vibrate&&navigator.vibrate(220)}catch(e){}}};
const tela=ptUI;ptUI=function(){tela.apply(this,arguments);if(G.touch&&G.ask)$('#askn').textContent='Recusar ('+Math.ceil(G.ask.t)+' s)'};
const convida=ptInvite;ptInvite=function(id){const a=G.iv;convida(id);if(G.iv!==a)G.ivT=60;else{const d=prs(id);if(d&&G.pt&&d.pt===G.pt.id)toast('people',pnm(d)+' já está no seu grupo')}}}

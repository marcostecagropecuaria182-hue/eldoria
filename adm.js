'use strict';
// ===== administrator: only the owner of the game sees it. It plays with a character of its own, kept apart from the normal ones =====
const ADM={own:0,god:1,one:0,nocd:1,r:5,up:RMAX,t:0,set:2};
const admSlots=()=>[...Object.keys(ITN).filter(k=>k!=='anel2'),'anel2'];
// equipment of one colour and refine for the level of the character
function admGear(S){S.eq={};for(const k of admSlots()){const i=mkItem(k,S.lv,ADM.r,S.cls);i.up=ADM.up;i.m2=1;if(i.r===5&&ADJ[5][ADM.set]){for(const q of ADJ[5])if(i.n.endsWith(' '+q))i.n=i.n.slice(0,-q.length-1);i.n+=' '+ADJ[5][ADM.set]}if(k==='anel2')i.s='anel2';S.eq[k]=i}}
// points and skills for the level: 60% main attribute, 30% vigour, the rest in the second one
function admPts(S){const c=CLS[S.cls],n=(S.lv-1)*3,a=Math.round(n*.6),b=Math.round(n*.3);S.st=baseSt(S);S.st[c.main]+=a;S.st.vig+=b;S.st[c.sec||'vig']+=n-a-b;S.pa=0;S.ps=0;S.xp=0;S.sk={};for(const id of c.sk)if(S.lv>=(SK[id][5]||1))S.sk[id]=5;S.pas={};for(const k in PASS)S.pas[k]=5}
function admRich(S){S.au=Math.max(S.au||0,9999999);S.ed=99999;S.edd=S.edd||today();for(const k in MATS)S.mats[k]=999;S.mts=Object.keys(MNT);S.mt=S.mt||'dragao';S.tjs=Object.keys(TRAJE)}
function admNew(cls){const S=newChar({name:'ADM',cls:cls||'guerreiro',race:'humano',ap:{skin:1,hair:1,cape:0,h:50,b:50,beard:0}});S.id='adm';S.adm=1;S.lv=MAXLV;S.play=60;S.inv=[];admPts(S);admGear(S);admRich(S);return S}
function admGo(){if(!ADM.own)return;let S=LS.get('eldoriaAdm');if(!S||!S.adm||!CLS[S.cls])S=admNew();SFX.init();SFX.click();UI.enter(S)}
const isAdm=()=>!!(ADM.own&&G.S&&(G.S.adm||G.S.admOn));
// the character of the administrator never enters the list of normal characters
{const o=save;save=function(now){if(G.S&&G.S.adm){G.S.ts=Date.now();LS.set('eldoriaAdm',G.S);return}return o(now)}}
{const o=hurtMe;hurtMe=function(d,m){if(isAdm()&&ADM.god)return;return o.apply(this,arguments)}}
{const o=hitMob;hitMob=function(m,mul=1,k={}){return o.call(this,m,isAdm()&&ADM.one?mul*1e4:mul,k)}}
{const o=UI.tick;UI.tick=function(dt){const b=$('#admb');if(b)b.hidden=!ADM.own;if(isAdm()&&G.mode==='play'){const S=G.S;G.aloT=0;if(ADM.nocd){for(const k in G.cd)G.cd[k]=Math.min(G.cd[k],.15);S.mp=G.d.mmp;G.ulT=G.ulT;G.sta=100}if(ADM.god)S.hp=G.d.mhp;if((ADM.t-=dt)<0){ADM.t=1;for(const q of E.portals)if(!S.disc.includes(q.i))S.disc.push(q.i);S.dge={d:today()}}}return o.call(this,dt)}}
const admRef=(full)=>{const S=G.S;G.d=derive(S);if(full){S.hp=G.d.mhp;S.mp=G.d.mmp}applyLook(P,S);P.eqc=eqCode(S);UI.slots();UI.af();UI.mt();UI.quest();save()};
const ADMB={dragao:0,guardiao:0};
UI.p_adm=function(){const S=G.S,nm=!S.adm,sw=nm?`<div class="admr"><h3>ADM neste personagem (${esc(S.name)})</h3><div><button class="btn ${S.admOn?'on':''}" data-adm="on" data-v="1">${S.admOn?'✔ Ligado':'Ligar: tudo desbloqueado'}</button>${S.admOn?'<button class="btn" data-adm="on" data-v="0">Desligar e voltar como era</button>':''}</div></div>`:'',bt=(k,v,t,on)=>`<button class="btn ${on?'on':''}" data-adm="${k}" data-v="${v}">${t}</button>`,row=(t,h)=>`<div class="admr"><h3>${t}</h3><div>${h}</div></div>`;const bs=MOBS.filter(m=>m.D.boss);
return`<section class="box admb"><h2>Painel do ADM</h2><p class="sub">${nm?'Só você vê esta tela. Ao ligar, o jogo guarda como o personagem está agora; ao desligar, ele volta exatamente assim.':'Só você vê esta tela. Este personagem fica separado dos seus normais: nada daqui muda a conta deles.'}</p><div class="admw" data-sc="adm">`+sw+(nm&&!S.admOn?'</div></section>':'')+(nm&&!S.admOn?'':''
+row('Poderes',bt('god',1,(ADM.god?'✔ ':'')+'Não morre',ADM.god)+bt('one',1,(ADM.one?'✔ ':'')+'Mata com 1 golpe',ADM.one)+bt('nocd',1,(ADM.nocd?'✔ ':'')+'Habilidade sem espera',ADM.nocd))
+row('Nível: '+S.lv,[1,10,20,30,40,50,60,75,90,MAXLV].map(v=>bt('lv',v,v,S.lv===v)).join('')+bt('lvd',-1,'− 1')+bt('lvd',1,'+ 1'))
+row('Classe',Object.keys(CLS).map(k=>bt('cls',k,CLS[k].n,S.cls===k)).join(''))
+row('Sexo',bt('sex',0,'Masculino',!S.ap.sex)+bt('sex',1,'Feminino',!!S.ap.sex))+row('Raça',Object.keys(RACE).map(k=>bt('race',k,RACE[k].n,S.race===k)).join(''))
+row('Equipamento',RARE.map((r,i)=>bt('r',i,r[0],ADM.r===i)).join(''))
+(ADM.r===5?row('Set Mítico',ADJ[5].map((n,i)=>bt('set',i,n,ADM.set===i)).join('')):'')+row('Refino',[0,3,6,9,12,RMAX].filter((v,i,a)=>a.indexOf(v)===i).map(v=>bt('up',v,'+'+v,ADM.up===v)).join(''))
+row('Ir para o mapa',[0,...Object.keys(OUT).map(Number)].map(z=>bt('zone',z,zName(z),ZN.id===z)).join(''))
+row('Masmorras',Object.keys(DG).map(k=>bt('dg',k,DG[k].n)).join(''))
+(bs.length?row('Chefe deste mapa',bs.map(m=>bt('boss',m.id,'Ir até '+esc(m.D.n.split(',')[0]))+bt('rev',m.id,'Reviver')).join('')):'')
+row('Missões',bt('qok',1,'Concluir a missão ativa')+bt('qall',1,'Concluir todas')+bt('qzero',1,'Zerar todas'))
+row('Hora do dia',bt('day','','Normal',!G.dayFix)+bt('day',.36,'Dia',G.dayFix===.36)+bt('day',.70,'Tarde',G.dayFix===.70)+bt('day',.95,'Noite',G.dayFix===.95))
+row('Outros',bt('rich',1,'Encher ouro, Eldrium e materiais')+bt('heal',1,'Encher vida e mana')+(nm?'':bt('zero',1,'Recomeçar o ADM do zero')))
+`</div></section>`)};
function admClick(d){const S=G.S,k=d.adm,v=d.v;let full=1;
if(k==='on'){if(S.adm)return;if(+v&&!S.admOn){const c=JSON.parse(JSON.stringify(S));delete c.admBak;S.admBak=c;S.admOn=1;S.lv=MAXLV;admPts(S);admGear(S);admRich(S);S.dge={d:today()};toast('check','ADM ligado: tudo desbloqueado')}else if(!+v&&S.admOn){const b=S.admBak;if(b){b.pos=[P.x,P.z];for(const q in S)delete S[q];Object.assign(S,b)}delete S.admOn;delete S.admBak;P.cls=S.cls;delete S.bar;G.cd={};G.buff={};$('#pimg').src=por(S.cls,S.ap.sex);toast('check','ADM desligado: personagem voltou como era')}admRef(1);SFX.click();if(G.panel)UI.render();return}
if(k==='god'||k==='one'||k==='nocd'){ADM[k]=ADM[k]?0:1;LS.set('eldoriaAdmO',{god:ADM.god,one:ADM.one,nocd:ADM.nocd,r:ADM.r,up:ADM.up});full=0}
else if(k==='lv'||k==='lvd'){S.lv=clamp(k==='lv'?+v:S.lv+ +v,1,MAXLV);admPts(S);admGear(S)}
else if(k==='cls'){if(CLS[v]){S.cls=v;P.cls=v;delete S.bar;admPts(S);admGear(S);$('#pimg').src=por(v,S.ap.sex);G.cd={};G.buff={}}}
else if(k==='sex'){S.ap.sex=+v;if(S.ap.sex)S.ap.beard=0;$('#pimg').src=por(S.cls,S.ap.sex)}
else if(k==='race'){if(RACE[v]){S.race=v;admPts(S)}}
else if(k==='set'){ADM.set=+v;LS.set('eldoriaAdmO',{god:ADM.god,one:ADM.one,nocd:ADM.nocd,r:ADM.r,up:ADM.up,set:ADM.set});admGear(S)}
else if(k==='r'||k==='up'){ADM[k]=+v;LS.set('eldoriaAdmO',{god:ADM.god,one:ADM.one,nocd:ADM.nocd,r:ADM.r,up:ADM.up});admGear(S)}
else if(k==='zone'){const z=+v;if(z===ZN.id)tp(8,20);else{UI.close();navStop();G.combatT=0;zoneGo(z);return}}
else if(k==='dg'){G.combatT=0;if(ZN.dg){toast('skull','Saia desta masmorra primeiro');return}const l=S.lv;S.dge={d:today()};S.lv=Math.max(l,DG[v].min);goDG(v);S.lv=l;return}
else if(k==='boss'||k==='rev'){const m=MOBS.find(m=>String(m.id)===v);if(!m)return;if(m.dead){if(S.bd)delete S.bd[m.k];if(S.gw)delete S.gw[m.k];respawn(m);toast('skull',m.D.n+' voltou')}if(k==='boss'){const a=Math.atan2(-m.hx,-m.hz),r=24;UI.close();const q=spotFree(m.hx+Math.sin(a)*r,m.hz+Math.cos(a)*r,1.2);tp(q[0],q[1]);P.yaw=Math.atan2(m.hx-q[0],m.hz-q[1]);G.cam.yaw=P.yaw+PI;return}full=0}
else if(k==='qok'){const a=Object.keys(S.q);if(!a.length)toast('quest','Nenhuma missão ativa. Fale com quem dá a missão primeiro');for(const id of a){const q=QUEST.find(q=>q.id===id);if(q){S.q[id]=q.q;for(const t of[q.k,q.m,q.t])if(MATS[t])S.mats[t]=Math.max(S.mats[t]||0,999)}}if(a.length)toast('check','Missão pronta: volte e fale com quem pediu')}
else if(k==='qall'){S.q={};S.done=QUEST.map(q=>q.id);toast('check','Todas as missões concluídas')}
else if(k==='qzero'){S.q={};S.done=[];toast('quest','Missões zeradas')}
else if(k==='day')G.dayFix=v?+v:0;
else if(k==='rich'){admRich(S);toast('coin','Tudo cheio de novo')}
else if(k==='zero'){const n=admNew(S.cls);n.pos=[P.x,P.z];for(const q in S)delete S[q];Object.assign(S,n);toast('check','ADM recomeçou no nível '+S.lv)}
admRef(full);SFX.click();if(G.panel)UI.render()}
{const o=ptClick;ptClick=d=>{if(d.adm){if(ADM.own&&(isAdm()||d.adm==='on'))admClick(d);return 1}return o(d)}}
{const o=UI.render;UI.render=function(){o.call(this);const n=$('#menu nav');if(n&&ADM.own&&G.mode==='play'){const b=document.createElement('button');b.className='tb adt'+(G.panel==='adm'?' on':'');b.dataset.p='adm';b.id='tb-adm';b.textContent='👑 ADM';n.prepend(b);if(G.panel==='adm')n.scrollLeft=0}}}
document.body.insertAdjacentHTML('beforeend',`<style>.admb{width:min(980px,100%);display:flex;flex-direction:column;max-height:100%;min-height:0}.admw{overflow:auto;overscroll-behavior:contain;flex:1 1 auto;min-height:0;display:grid;gap:10px;align-content:start;padding-right:4px}.admr h3{font:600 15px Barlow,sans-serif;color:#e7c46a;margin:0 0 5px}.admr>div{display:flex;flex-wrap:wrap;gap:6px}.admr .btn{width:auto;margin:0;min-height:40px;padding:4px 12px;font-size:14px}.admr .btn.on{border-color:#ffd873;background:#5a3c10;color:#ffe9b0}.tb.adt{color:#ffd873}#admb{min-height:40px;padding:0 12px;background:rgba(90,60,16,.94);border:1px solid #ffd873;color:#ffe9b0;font-weight:600;font-size:14px;pointer-events:auto}#sts #admb{justify-self:start;grid-column:1}.touch #sts #admb{grid-row:3}.admin{border-color:#ffd873!important;color:#ffe9b0!important;background:#5a3c10!important}</style>`);
$('#sts').insertAdjacentHTML('beforeend','<button id="admb" hidden>👑 ADM</button>');$('#admb').onclick=e=>{e.stopPropagation();if(ADM.own)UI.open('adm')};
// the two entrances: the list of characters and the creation screen
$('#bdel').insertAdjacentHTML('afterend','<button class="btn admin" id="admin1" hidden>👑 Entrar como ADM</button>');$('#cran').parentNode.insertAdjacentHTML('afterend','<button class="btn admin" id="admin2" hidden>👑 Entrar como ADM</button>');
for(const q of['#admin1','#admin2'])$(q).addEventListener('click',()=>{admGo();if(G.touch)goLand()});
async function admInit(){const s=LS.get('eldoriaAdmO');if(s)for(const k of['god','one','nocd','r','up','set'])if(typeof s[k]==='number')ADM[k]=s[k];ADM.r=clamp(ADM.r,0,5);ADM.up=clamp(ADM.up,0,RMAX);let w=0;try{if(window.claude&&claude.use){const u=await claude.use('user');w=u?await u.isOwner():0}}catch(e){}ADM.own=w===true?1:0;for(const q of['#admin1','#admin2'])$(q).hidden=!ADM.own}
admInit();

'use strict';
// ===== ultimate as a short film: black bars, the name of the power, a moving camera, the sky changes colour =====
const CINE={T:0,D:0};
const CINS={// colour, sky, title, line, length
avatar:{c:[1.8,1.25,.35],s:[.95,.62,.22],h:'#ffcc55',n:'Avatar de Guerra',l:'A fúria do guerreiro desperta',D:1.7},
tempestade:{c:[.5,1.6,.9],s:[.30,.55,.42],h:'#8ff0b4',n:'Tempestade de Flechas',l:'O céu vira uma chuva de aço',D:1.9},
cataclismo:{c:[2.2,.75,.2],s:[.55,.12,.05],h:'#ff8a3c',n:'Cataclismo',l:'O céu se abre em fogo',D:2.1},
mil:{c:[1.5,.5,2.4],s:[.20,.08,.30],h:'#c78bff',n:'Mil Cortes',l:'Sombra e lâmina',D:1.5},
milagre:{c:[1.9,1.6,.8],s:[1,.92,.62],h:'#fff0b0',n:'Milagre',l:'A luz desce sobre todos',D:1.9}};
document.body.insertAdjacentHTML('beforeend',`<div id="cine" hidden><i class="cb t"></i><i class="cb b"></i><div class="ct"><b></b><span></span></div><i class="cf"></i></div><style>#cine{position:fixed;inset:0;pointer-events:none;z-index:40}#cine .cb{position:absolute;left:0;right:0;height:13%;background:#000;transition:transform .35s ease}#cine .t{top:0;transform:translateY(-100%)}#cine .b{bottom:0;transform:translateY(100%)}#cine.on .t,#cine.on .b{transform:none}#cine .ct{position:absolute;left:0;right:0;bottom:16%;text-align:center;opacity:0;transform:scale(1.25);transition:opacity .4s,transform .9s cubic-bezier(.2,.8,.3,1)}#cine.on .ct{opacity:1;transform:none}#cine .ct b{display:block;font:700 clamp(26px,6vw,58px) Cinzel,Georgia,serif;letter-spacing:.06em;color:var(--h);text-shadow:0 0 18px var(--h),0 3px 6px #000}#cine .ct span{display:block;margin-top:4px;font:italic 500 clamp(13px,2.4vw,20px) Barlow,sans-serif;color:#f4ead2;text-shadow:0 2px 4px #000}#cine .cf{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 40%,var(--v) 100%);opacity:.0;transition:opacity .3s}#cine.on .cf{opacity:.85}#cine.fl .cf{background:var(--h);opacity:.55;transition:none}body.cin #hud>*:not(#tgt){opacity:.18;transition:opacity .3s}</style>`);
function cineGo(id,t){const C=CINS[id];if(!C||G.mode!=='play')return;const tx=t&&t.x!==undefined?t.x:P.x+Math.sin(P.yaw)*6,tz=t&&t.z!==undefined?t.z:P.z+Math.cos(P.yaw)*6;Object.assign(CINE,{id,C,T:0,D:C.D,tx,tz,yaw:P.yaw,x:P.x,z:P.z});if(G.cinOff)CINE.C=null;const e=$('#cine');e.style.setProperty('--h',C.h);e.style.setProperty('--v',C.h+'66');e.querySelector('b').textContent=(SK[id]&&SK[id][0])||C.n;e.querySelector('span').textContent=VOZ[id]?'“'+VOZ[id][0]+'”':C.l;e.hidden=!!G.cinOff;e.classList.remove('on','fl');void e.offsetWidth;if(!G.cinOff){e.classList.add('on');document.body.classList.add('cin')}SFX.boom&&SFX.boom();
const f=()=>{e.classList.add('fl');setTimeout(()=>e.classList.remove('fl'),90)};const X=tx,Z=tz,Y=()=>H(X,Z);
if(id==='avatar'){later(.45,()=>{f();G.shake=1.1;for(let i=0;i<3;i++)later(i*.12,()=>wave(P.x,P.z,.3,5+i*2.5,.6,C.c,{w:.35,h:.8}));pillar(P.x,P.z,1.2,12,.9,C.c,{a:.9});for(let i=0;i<N_(70);i++){const q=Math.random()*TAU,r=Math.random()*1.4;part(P.x+Math.cos(q)*r,P.y+.1,P.z+Math.sin(q)*r,Math.cos(q)*4,3+Math.random()*5,Math.sin(q)*4,1.1,.14,[3,2,.6],{g:6})}})}
else if(id==='tempestade'){for(let w=0;w<34;w++)later(.55+w*.05,()=>{for(let k=0;k<N_(5);k++){const q=Math.random()*TAU,r=Math.random()*8,x=X+Math.cos(q)*r,z=Z+Math.sin(q)*r,y=Y();part(x+3,y+16,z-2,-6,-34,4,.48,.06,[1.4,2.6,1.6],{k:1,str:1});later(.45,()=>burst(x,y+.1,z,N_(5),[1,2.4,1.3],3,{size:.06,life:.3}))}});later(.75,f)}
else if(id==='cataclismo'){later(.35,()=>{pillar(P.x,P.z,1.4,18,.7,[2.4,.8,.2],{a:.8})});for(let w=0,n=Math.max(9,Math.round((C.D-1.3)/.19));w<n;w++)later(.9+w*.19,()=>{const q=Math.random()*TAU,r=Math.random()*7;metFX(X+Math.cos(q)*r,Z+Math.sin(q)*r,0,2.6)});later(1.1,()=>{f();G.shake=1.3})}
else if(id==='mil'){later(.15,f);for(let w=0;w<10;w++)later(.12+w*.13,()=>{const q=Math.random()*TAU;wave(X,Z,.2,1.2+Math.random(),.25,C.c,{w:.12,h:1.6});burst(X+Math.cos(q)*.6,Y()+1.2,Z+Math.sin(q)*.6,N_(10),[2,.6,3],5,{size:.07,life:.35})})}
else if(id==='milagre'){later(.2,()=>{for(let i=0;i<7;i++){const q=i/7*TAU;later(i*.07,()=>pillar(P.x+Math.cos(q)*3.2,P.z+Math.sin(q)*3.2,.5,16,1.3,C.c,{a:.7}))}});later(.85,()=>{f();rune(P.x,P.z,4,C.c,1.8,{pt:6,sp:1.5});pillar(P.x,P.z,1.6,22,1.2,[2.4,2.2,1.4],{a:.9})})}
later(C.D,()=>{e.classList.remove('on');document.body.classList.remove('cin');setTimeout(()=>{if(!e.classList.contains('on'))e.hidden=true},400)})}
// the camera of the film, then back to the normal camera
{const o=stepCam;stepCam=function(dt){o(dt);if(!(CINE.T<CINE.D+.45)||!CINE.C)return;CINE.T+=dt;const T=CINE.T,D=CINE.D,u=clamp(T/D),id=CINE.id,s=P.scl||1,py=P.y+(P.my||0);let a=CINE.yaw,r,h,ly,lx=P.x,lz=P.z;
if(id==='avatar'){a+=lerp(.35,-.55,u);r=lerp(2.2,4.2,ss(u,0,.6))*s;h=lerp(.35,1.9,ss(u,.1,.8))*s;ly=py+1.25*s}
else if(id==='tempestade'){a+=PI*.8+lerp(-.4,.4,u);r=lerp(3,6.5,u)*s;h=lerp(1.4,4.2,u)*s;const k=ss(u,.15,.55);lx=lerp(P.x,CINE.tx,k);lz=lerp(P.z,CINE.tz,k);ly=lerp(py+1.4*s,H(lx,lz)+1,k)}
else if(id==='cataclismo'){const k=ss(u,.25,.45);a+=lerp(.6,-.3,u);r=lerp(2.6,8,ss(u,.3,1))*s;h=lerp(.5,4.5,ss(u,.3,1))*s;lx=lerp(P.x,CINE.tx,ss(u,.4,.7));lz=lerp(P.z,CINE.tz,ss(u,.4,.7));ly=lerp(py+1.3*s,py+9,k*(1-ss(u,.55,.8)))+lerp(0,H(lx,lz)+1-py,ss(u,.55,.8))}
else if(id==='mil'){a+=u*TAU*.9;r=3.2*s;h=1.2*s;lx=CINE.tx;lz=CINE.tz;ly=H(lx,lz)+1.1}
else{a+=lerp(-.5,.5,u);r=lerp(1.6,5,u)*s;h=lerp(3.4,2,u)*s;ly=py+lerp(1.5,1.2,u)*s}
const e=[P.x+Math.sin(a)*r,py+h,P.z+Math.cos(a)*r];e[1]=Math.max(e[1],H(e[0],e[2])+.4);const c=[lx,ly,lz];for(let q=.15;q<=1;q+=.085){const x=lerp(c[0],e[0],q),z=lerp(c[2],e[2],q),n=Math.max(H(x,z),ground(x,z,e[1]))+.45,y=lerp(c[1],e[1],q);if(y<n)e[1]=c[1]+(n-c[1])/q}const b=1-ss(T,D,D+.45),k0=ss(T,0,.3)*b;for(let i=0;i<3;i++){G.ce[i]=lerp(G.ce[i],e[i]+(G.shake>.01?(Math.random()-.5)*G.shake*.3:0),k0);G.ct[i]=lerp(G.ct[i],c[i],k0)}}}
{const o=setSky;setSky=function(d){o(d);if(!CINE.C||G.cinOff||!(CINE.T<CINE.D+.45))return;const k=.7*ss(CINE.T,0,.4)*(1-ss(CINE.T,CINE.D-.2,CINE.D+.4)),c=CINE.C.s;E.skyC=mix3(E.skyC,c,k);E.fogC=mix3(E.fogC,c.map(v=>v*.8),k);E.hor=mix3(E.hor,c,k);E.zen=mix3(E.zen,c.map(v=>v*.5),k)}}
for(const k in CINS)if(ULT[k]){const o=ULT[k];ULT[k]=function(t,...a){cineGo(k,t);return o.call(this,t,...a)}}
// option: silence the basic attack (swing, bow, hits of the basic attack only)
G.atkMute=!!LS.get('eldoriaAtkMute');
{const o=attack;attack=function(){const a=G.atN;o.apply(this,arguments);if(G.atN!==a)G.muT=G.now()+(G.atkT||.6)+.9}}
for(const k of['swing','bow','hit','metal'])if(SFX[k]){const f=SFX[k];SFX[k]=function(){if(G.atkMute&&G.muT>G.now()&&!G.skMu)return;return f.apply(this,arguments)}}
{const o=useSkill;useSkill=function(){G.muT=0;return o.apply(this,arguments)}}
{const o=UI.render;UI.render=function(){o.call(this);const v=document.querySelector('#menu #o-vol');if(v&&!document.querySelector('#o-atk')){v.closest('.fld').insertAdjacentHTML('afterend',`<div class="fld"><p class="kv"><label for="o-atk">Som do ataque básico</label></p><div class="two"><button class="rac ${G.atkMute?'':'on'}" id="o-atk" data-am="0">Ligado</button><button class="rac ${G.atkMute?'on':''}" data-am="1">Desligado</button></div></div>`);for(const b of document.querySelectorAll('[data-am]'))b.onclick=e=>{e.stopPropagation();G.atkMute=b.dataset.am==='1';LS.set('eldoriaAtkMute',G.atkMute?1:0);SFX.click();UI.render()}}}}
// ===== voice of the ultimate: the words of the spell are said when the power starts =====
const VOZ={avatar:['Pela fúria dos antigos, eu me torno a guerra!','buttery','rounded'],tempestade:['Céus, abram-se! Que chovam mil flechas!','glassy','airy'],cataclismo:['Fogo do céu, ouça meu chamado! Cataclismo!','rounded','airy'],mil:['Das sombras... mil cortes!','glassy','glassy'],milagre:['Luz sagrada, desça sobre nós! Milagre!','buttery','airy']};
G.vozOff=!!LS.get('eldoriaVozOff');const VZA={};
// each class has its own voice; dark, demonic or angelic costumes change it
const VZR={cataclismo_m:1,cataclismo_f:1,tempestade_m:1,tempestade_f:1,avatar_m:1,avatar_f:1,milagre_m:1,milagre_f:1,mil_m:1,mil_f:1};// voices recorded by real people
const VZT={caveira:'d',demonio:'x',dragao:'x',anjo:'a',natal:'a'};
// the Claude voice (natural, like an actor); the recordings stay as the backup
// the spell said slowly, in parts, with the name of the power last
const VZC={avatar:['Pela fúria... dos antigos...','Eu me torno... a guerra!'],tempestade:['Céus... abram-se!','Que chovam... mil flechas!'],cataclismo:['Fogo do céu...','Ouçam... o meu chamado!','Cataclismo!'],mil:['Das sombras...','Mil... cortes.'],milagre:['Luz sagrada...','Desça sobre nós...','Milagre!']};
let TTS=null;(async()=>{try{if(window.claude&&claude.use)TTS=await claude.use('tts')}catch(e){}})();
function vozSay(id){const v0=VOZ[id];if(TTS&&v0&&!G.vozOff){const fem=!!(G.S&&G.S.ap&&G.S.ap.sex);TTS.speak((VZC[id]||[v0[0]]).map((t,i,L)=>({text:t,voice:fem?v0[2]:v0[1],language:'pt-BR',rate:i===L.length-1?.82:.88}))).catch(e=>{if(e&&e.code==='not_granted')TTS=null;if(e&&e.code!=='busy')vozFile(id,fem,VZT[G.S&&G.S.tj]||'')});return null}return vozSay0(id)}
function vozSay0(id){const v=VOZ[id];if(!v||G.vozOff)return;const fem=!!(G.S&&G.S.ap&&G.S.ap.sex);const st=VZT[G.S&&G.S.tj]||'';if(!VZR[id+(fem?'_f':'_m')]){if(broOk())bro(v[0],fem);return}/* no robot: only real recordings or the phone voice */return vozFile(id,fem,st)}
// recorded voices, for phones without a Portuguese voice
function vozFile(id,fem,st){try{const k=id+(fem?'_f':'_m')+(st?'_'+st:'');const a=VZA[k]||(VZA[k]=new Audio('v_'+k+'.mp3'));a.volume=clamp((G.vol===undefined?.5:G.vol)*1.6,0,1);a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{});return a}catch(e){}}
let VZV=[];const bvL=()=>{try{VZV=speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang))}catch(e){}};try{bvL();speechSynthesis.addEventListener('voiceschanged',bvL)}catch(e){}
const broOk=()=>{bvL();return VZV.length>0};
function bro(txt,fem){try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='pt-BR';const L=s.getVoices().filter(v=>/^pt/i.test(v.lang));if(L.length)u.voice=L.find(v=>fem?/female|feminin|mulher|francisca|luciana|maria|vitoria|afs|pte/i.test(v.name):/(^|[^e])male|masculin|antonio|daniel|ricardo|felipe|ptd|bmd/i.test(v.name))||L[0];u.pitch=fem?1.5:.55;u.rate=fem?.98:.88;s.speak(u)}catch(e){}}
{const o=cineGo;cineGo=function(id,t){const a=vozSay(id),C=CINS[id];if(!C)return o(id,t);const d0=C.D0||(C.D0=C.D);const L=a&&isFinite(a.duration)?a.duration:0;C.D=L?Math.max(d0,Math.min(9,L-.9)):d0;return o(id,t)}}
// the recorded voices are loaded before they are needed, so the film knows how long they are
setTimeout(()=>{for(const k in VZR)for(const st of['','_d','_x','_a']){const n=k+st;if(!VZA[n]){const a=new Audio('v_'+n+'.mp3');a.preload='auto';VZA[n]=a}}},4000);
{const o=UI.render;UI.render=function(){o.call(this);const v=null;if(v&&!document.querySelector('#o-voz')){v.closest('.fld').insertAdjacentHTML('afterend',`<div class="fld"><p class="kv"><label for="o-voz">Voz da ultimate</label></p><div class="two"><button class="rac ${G.vozOff?'':'on'}" id="o-voz" data-vz="0">Ligada</button><button class="rac ${G.vozOff?'on':''}" data-vz="1">Desligada</button></div></div>`);for(const b of document.querySelectorAll('[data-vz]'))b.onclick=e=>{e.stopPropagation();G.vozOff=b.dataset.vz==='1';LS.set('eldoriaVozOff',G.vozOff?1:0);SFX.click();UI.render()}}}}
G.cinOff=!!LS.get('eldoriaCinOff');
{const o=UI.render;UI.render=function(){o.call(this);const v=document.querySelector('#o-atk');if(v&&!document.querySelector('#o-cin')){v.closest('.fld').insertAdjacentHTML('afterend',`<div class="fld"><p class="kv"><label for="o-cin">Animação da ultimate</label></p><div class="two"><button class="rac ${G.cinOff?'':'on'}" id="o-cin" data-cn="0">Ligada</button><button class="rac ${G.cinOff?'on':''}" data-cn="1">Desligada</button></div></div>`);for(const b of document.querySelectorAll('[data-cn]'))b.onclick=e=>{e.stopPropagation();G.cinOff=b.dataset.cn==='1';LS.set('eldoriaCinOff',G.cinOff?1:0);SFX.click();UI.render()}}}}

// no voice on the ultimates: only the film
vozSay=function(){return null};for(const k in VZR)delete VZR[k];
// a touch on the screen ends the film at once
addEventListener('pointerdown',ev=>{if(ev.target&&ev.target.id!=='cv')return;if(CINE.C&&CINE.T<CINE.D)CINE.T=CINE.D;const e=$('#cine');if(e&&e.classList.contains('on')){e.classList.remove('on');document.body.classList.remove('cin')}},true);

// ===== boss chest: the reward of a boss stays inside a chest that falls where it died =====
{const o=reward;reward=function(m,k=1){if(m&&m.D&&m.D.boss&&!ZN.dg&&G.mode==='play'){const y=H(m.x,m.z),f=()=>o(m,k);CHESTS.push({x:m.x,z:m.z,y,id:300+(m.id|0),t:0,boss:f});later(.8,()=>{burst(m.x,y+.8,m.z,60,[3,2,.6],5,{size:.1,life:1,up:2.5});SFX.coin&&SFX.coin()});banner('O chefe deixou um baú!','Vá até ele e abra para pegar a recompensa',4);return}return o.apply(this,arguments)}}
// leaving the map with a chest still closed: its reward goes straight to the bag
{const o=zoneGo;zoneGo=function(){const L=CHESTS.filter(c=>c.boss);for(const c of L){CHESTS.splice(CHESTS.indexOf(c),1);c.boss()}if(L.length)toast('coin','O baú do chefe foi para a sua bolsa');return o.apply(this,arguments)}}
// a hit stops any collecting in the middle
{const o=hurtMe;hurtMe=function(d,m){const was=G.mode==='play'&&!P.dead&&!!m,h0=G.hurt;G.hurt=0;const r=o.apply(this,arguments);const hit=G.hurt;if(!hit)G.hurt=h0;if(was&&hit){G.hurtT=G.now();if(G.gtk){G.gtk=0;G.busyT=0;if(P.act==='gather'||P.act==='mine'||P.act==='reap'){P.act=null;P.actT=0}toast('swords','Coleta interrompida: você está sob ataque')}}return r}}

// ===== red (Mythic) sets: the 6 armour pieces and the weapon, all with the same name =====
const SETP=['elmo','peito','braco','luvas','calca','botas','arma'],SETN=ADJ[5];
const setOf=i=>i&&i.r===5&&i.n?SETN.find(a=>i.n.endsWith(a))||null:null;
const SETB={guerreiro:{st:{for:25,vig:20},df:.10,t:'+25 Força, +20 Vigor, +10% defesa'},arqueiro:{st:{agi:25,for:12},dm:.10,t:'+25 Agilidade, +12 Força, +10% dano'},mago:{st:{int:30,vig:8},dm:.10,t:'+30 Inteligência, +8 Vigor, +10% dano de magia'},assassino:{st:{agi:25,for:12},dm:.10,t:'+25 Agilidade, +12 Força, +10% dano'},curandeiro:{st:{int:22,vig:15},cu:.12,t:'+22 Inteligência, +15 Vigor, +12% cura'}};
// the set with most pieces on, how many, and the mean level of those pieces
function setNow(S){const c={},lv={};for(const k of SETP){const i=S.eq&&S.eq[k],n=setOf(i);if(n){c[n]=(c[n]||0)+1;lv[n]=(lv[n]||0)+i.lv}}let b=null;for(const n in c)if(!b||c[n]>c[b])b=n;return b?{n:b,c:c[b],lv:lv[b]/c[b]}:{n:null,c:0,lv:0}}
const setK=lv=>(1+Math.min(lv,MAXLV)*.35)/3;
// the bonus written with the real numbers for the level of the set
const setTxt=(c,lv)=>{const B=SETB[c];if(!B)return'';const N={for:'Força',agi:'Agilidade',int:'Inteligência',vig:'Vigor'};return Object.keys(B.st).map(k=>'+'+Math.round(B.st[k]*setK(lv))+' '+N[k]).join(', ')+', '+B.t.split(', ').pop()};
// each set has its own style on top of the class bonus (only with the 7 pieces)
const setStyle=n=>!n?'':n.includes('Deuses')?'tank':n.includes('Fênix')?'fenix':n.includes('Vazio')?'dano':'';
const STYT={tank:'Tanque: +15% vida e +10% defesa',fenix:'Fênix: recupera 2% da vida por segundo em combate e renasce 1 vez a cada 5 minutos',dano:'Dano: +15% dano e +20% dano crítico'};
const setTier=c=>c>=7?2:c>=4?1:c>=2?.5:0;
{const o=derive;derive=function(S){const z=setNow(S),t=setTier(z.c),B=SETB[S.cls];if(!t||!B)return o(S);const f=t>=2?1:t>=1?.5:0,st={...S.st};for(const k in B.st)st[k]=(st[k]||0)+Math.round(B.st[k]*setK(z.lv)*f);const d=o({...S,st});d.mhp=Math.round(d.mhp*1.05);if(f){if(B.df)d.df=Math.round(d.df*(1+B.df*f));if(B.cr)d.cr=Math.min(80,d.cr+B.cr*f);if(B.dm)d.d=d.d.map(v=>v*(1+B.dm*f));if(B.cu)d.B={...d.B,cu:(d.B.cu||0)+B.cu*f}}if(t>=2){const y=setStyle(z.n);if(y==='tank'){d.mhp=Math.round(d.mhp*1.15);d.df=Math.round(d.df*1.10)}else if(y==='dano'){d.d=d.d.map(v=>v*1.15);d.cmx=(d.cmx||0)+.2}}d.set=z;return d}}
// a message when a step of the set is reached, and a red glow with the full set
{const o=UI.tick;let last=-1,gT=0;UI.tick=function(dt){const r=o.apply(this,arguments);if(G.mode==='play'&&G.S){const z=setNow(G.S),t=setTier(z.c);if(last>=0&&t>last)toast('check',t>=2?'Set completo '+z.n+'! Bônus total ativo':t>=1?'Set '+z.n+' 4/7: metade do bônus':'Set '+z.n+' 2/7: +5% de vida');last=t;if(t>=2&&!P.dead&&(gT-=dt)<0){gT=.12;const a=Math.random()*TAU;burst(P.x+Math.sin(a)*.45,P.y+.3+Math.random()*1.5,P.z+Math.cos(a)*.45,1,[2.6,.25,.35],.5,{size:.05,life:.9,up:.7})}}return r}}
// the character panel shows the set
{const o=UI.p_personagem;UI.p_personagem=function(){let h=o.apply(this,arguments);const S=G.S,z=setNow(S),B=SETB[S.cls];const L=z.n?`<b style="color:${RARE[5][1]}">Set ${esc(z.n)}: ${z.c}/7</b><i>2 peças: +5% vida · 4 peças: metade · 7 peças: ${setTxt(S.cls,z.lv)} + ${STYT[setStyle(z.n)]}${z.c>=7?' <b>(ativo)</b>':''}</i>`:`<b style="color:${RARE[5][1]}">Set Mítico: 0/7</b><i>Use 7 peças vermelhas com o mesmo nome (6 de armadura e a arma) para ganhar o bônus: ${setTxt(S.cls,S.lv)}</i>`;return h.replace('<div class="scrl"><h3>Equipado agora</h3>',`<div class="scrl"><div class="setb">${L}</div><h3>Equipado agora</h3>`)}}
{const o=UI.lines;if(o)UI.lines=function(i){const t=o.apply(this,arguments),n=setOf(i);if(!n||!SETP.includes(i.s))return t;const z=setNow(G.S);return t+` · Set ${n} (${z.n===n?z.c:0}/7)`}}
document.body.insertAdjacentHTML('beforeend','<style>.setb{display:flex;flex-direction:column;gap:2px;margin:2px 0 10px;padding:8px 10px;border:1px solid #ff547055;border-radius:8px;background:#ff54700f}.setb i{font-style:normal;font-size:13px;opacity:.85}</style>');

// Fênix set: life back in combat, and rising again once every 5 minutes
const fenixOn=()=>{const z=G.S&&setNow(G.S);return z&&z.c>=7&&setStyle(z.n)==='fenix'};
{const o=UI.tick;let a=0;UI.tick=function(dt){const r=o.apply(this,arguments);if(G.mode==='play'&&!P.dead&&G.combatT>0&&fenixOn()){a+=dt;if(a>=.5){const S=G.S;S.hp=Math.min(G.d.mhp,S.hp+G.d.mhp*.01);a=0}}return r}}
{const o=hurtMe;hurtMe=function(){const was=!P.dead;const r=o.apply(this,arguments);const S=G.S;if(was&&P.dead&&fenixOn()&&Date.now()-(S.fxT||0)>300000){S.fxT=Date.now();P.dead=0;P.act=null;S.hp=Math.round(G.d.mhp*.3);$('#dead').hidden=true;G.deadW=0;banner('🔥 Renascer da Fênix!','Você voltou com 30% da vida',3);SFX.lvl();burst(P.x,P.y+1,P.z,90,[4,1.4,.3],6,{size:.12,life:1.2,up:3});G.shake=.3}return r}}

if(typeof SETB!=='undefined')SETB.alado=SETB.guerreiro;

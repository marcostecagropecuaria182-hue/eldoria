'use strict';
// o Alado tem nomes proprios para as habilidades: cada uma usa a acao, a pose e o efeito
// da habilidade do Guerreiro em que se baseia (carregado depois de party.js e cine.js)
for(const[base,[novo]]of Object.entries(ALA)){if(ULT[base])ULT[novo]=ULT[base];if(FXA[base])FXA[novo]=FXA[base];if(FXC[base])FXC[novo]=FXC[base]}
// a cena da ultimate mostra o nome certo
{const u=ULT.a_serafim;ULT.a_serafim=function(...a){const s=SK.avatar,n=s[0];s[0]=SK.a_serafim[0];try{return u.apply(this,a)}finally{s[0]=n}}}
// o Alado luta voando: cada habilidade sobe, gira ou mergulha e solta penas
{const VOO={a_lanca:{d:.75,h:1},a_manto:{d:1.4,h:1.3,plana:1},a_rasante:{d:.75,h:1.3,inclina:.75},a_penas:{d:.95,h:1.2,gira:2},
a_chamado:{d:1.6,h:2,plana:1},a_queda:{d:.62,h:3.2,queda:1},a_serafim:{d:2.4,h:2.4,plana:1,gira:1}};
const penas=(a,n,v)=>{for(let i=0;i<N_(n);i++){const q=Math.random()*TAU,r=.3+Math.random()*.9;part(a.x+Math.cos(q)*r,a.y+(a.my||0)+.7+Math.random()*1.1,a.z+Math.sin(q)*r,Math.cos(q)*v,-.2-Math.random()*.5,Math.sin(q)*v,.9+Math.random()*.6,.11,i%3?[1.5,1.5,1.6]:[2.2,1.7,.6],{g:.8})}};
const solta=a=>{a.voo=null;a.my=0;a.pitch=0;a.yawAdd=0};
const lanca=castFX;castFX=function(a,id,t){lanca.apply(this,arguments);const v=VOO[id];if(v&&!a.mt&&!a.swim){a.voo={...v,t:0,chao:0};penas(a,14,1.6)}};
const monta=mtSync;mtSync=function(a,dt){monta(a,dt);const v=a.voo;if(!v)return;if(a.dead||a.mt||a.swim)return solta(a);
v.t+=dt;const u=Math.min(1,v.t/v.d);
// sobe rapido, plana no alto e desce; a queda sobe devagar e despenca
const alt=v.queda?(u<.6?Math.sin(u/.6*PI/2):1-((u-.6)/.4)**2):v.plana?Math.min(1,u/.25,(1-u)/.22):Math.sin(u*PI);
a.my=Math.max(0,v.h*alt)+(v.plana?Math.sin(v.t*9)*.08*alt:0);
a.pitch=v.inclina?v.inclina*Math.sin(u*PI):v.queda&&u>.6?.5*Math.sin((u-.6)/.4*PI):0;
a.yawAdd=v.gira?v.gira*TAU*ss(u,.1,.9):0;
if(Math.random()<dt*22)penas(a,1,.5);
if(u>=1){solta(a);penas(a,18,2.6);wave(a.x,a.z,.3,3,.4,[1.7,1.2,.35],{w:.25,h:.6})}}}

'use strict';
const MAOS={};
// a parte de baixo do cajado veio dobrada no modelo: tira esse pedaco (fica um cetro, sem dobra)
{const LINHA={mageF:[[-.29,.86],[-.38,.68],[-.35,.45],[-.33,.25],[-.31,.06]],healerF:[[-.28,.9],[-.26,.65],[-.27,.53],[-.35,.47],[-.34,.3],[-.32,.08]],
mage:[[-.31,.86],[-.29,.65],[-.34,.42],[-.385,.22],[-.37,.03]],healer:[[-.32,.9],[-.39,.76],[-.49,.68],[-.51,.45],[-.5,.03]]};
const carrega=loadModels;loadModels=function(H){for(const k in LINHA){const h=H[k];if(!h||h.reto)continue;h.reto=1;
const buf=h.buf||(h.buf=unb64(h.data).buffer),L=LINHA[k],A=L[0],Z=L[L.length-1],v=new DataView(buf,h.v,h.vl),cum=[0];
for(let j=1;j<L.length;j++)cum.push(cum[j-1]+hyp(L[j][0]-L[j-1][0],L[j][1]-L[j-1][1]));
const fora=new Set();
for(let o=0;o<h.vl;o+=28){const x=v.getInt16(o,true)*h.ps[0]+h.pc[0],y=v.getInt16(o+2,true)*h.ps[1]+h.pc[1];if(x>-.2||y>=A[1]-.04)continue;
let best=9,S=0;for(let j=0;j<L.length-1;j++){const dx=L[j+1][0]-L[j][0],dy=L[j+1][1]-L[j][1],n=hyp(dx,dy),t=clamp(((x-L[j][0])*dx+(y-L[j][1])*dy)/n,0,n),d=hyp(x-L[j][0]-t*dx/n,y-L[j][1]-t*dy/n);if(d<best){best=d;S=cum[j]+t}}
if(best<.062&&S>.03)fora.add(o/28)}
const I=h.w===2?new Uint16Array(buf,h.i,h.n):new Uint32Array(buf,h.i,h.n);
for(let t=0;t<I.length;t+=3)if(fora.has(I[t])||fora.has(I[t+1])||fora.has(I[t+2]))I[t+1]=I[t+2]=I[t]}
// a ponta de cima vinha atravessada na frente do corpo: gira o cajado em volta da mao para ficar em pe
for(const k in H){const h=H[k];if(!/^(mage|healer)F?(_l)?$/.test(k)||h.empe||!h.k)continue;h.empe=1;
const buf=h.buf||(h.buf=unb64(h.data).buffer),v=new DataView(buf,h.v,h.vl),b=new Uint8Array(buf,h.v,h.vl),P=[];
for(let o=0;o<h.vl;o+=28){let m=0;for(let j=1;j<4;j++)if(b[o+24+j]>b[o+24+m])m=j;const p=[0,1,2].map(i=>v.getInt16(o+i*2,true)*h.ps[i]+h.pc[i]);
// no curandeiro a ponta estava presa no peito e ficava para tras: tudo do cajado segue a mao
if(b[o+20+m]!==10&&!(p[0]<-.34&&p[1]>1.2))continue;b[o+20]=10;b[o+24]=255;b[o+25]=b[o+26]=b[o+27]=0;P.push({o,p})}
const dist=(a,c)=>hyp(a[0]-c[0],a[1]-c[1],a[2]-c[2]),media=L=>[0,1,2].map(i=>L.reduce((t,q)=>t+q.p[i],0)/L.length);
const mao=P.filter(q=>hyp(q.p[0]+.30,q.p[1]-.89)<.09);if(!mao.length)continue;
const G=media(mao),longe=Math.max(...P.map(q=>dist(q.p,G))),O=media(P.filter(q=>dist(q.p,G)>longe*.75)),u=[0,1,2].map(i=>(O[i]-G[i])/dist(O,G));
// no jogo o punho gira uns 90 graus: "para a frente" no desenho fica "para cima" no personagem
const w=[-.03,-.08,1],nw=hyp(...w);for(let i=0;i<3;i++)w[i]/=nw;
const x=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],sn=hyp(...x),cs=u[0]*w[0]+u[1]*w[1]+u[2]*w[2],e=x.map(q=>q/sn);
const gira=a=>{const d=a[0]*e[0]+a[1]*e[1]+a[2]*e[2],c=[e[1]*a[2]-e[2]*a[1],e[2]*a[0]-e[0]*a[2],e[0]*a[1]-e[1]*a[0]];return[0,1,2].map(i=>a[i]*cs+c[i]*sn+e[i]*d*(1-cs))};
const novo=[];for(let o=0;o<h.vl;o+=28)novo.push([0,1,2].map(i=>v.getInt16(o+i*2,true)*h.ps[i]+h.pc[i]));
const rabo=new Set(),reto=/^(mage|healer)/.test(k);if(reto&&!/_l$/.test(k))MAOS[k]=G;
for(const q of P){const r=[0,1,2].map(i=>q.p[i]-G[i]),t=r[0]*u[0]+r[1]*u[1]+r[2]*u[2];if(t<.03&&hyp(...r)>.10)rabo.add(q.o/28);if(reto){if(hyp(...r)>.07)rabo.add(q.o/28);continue}
if(hyp(...r)<.075||t<.03)continue;
const n=gira(r);novo[q.o/28]=[0,1,2].map(i=>G[i]+n[i]-w[i]*.18);
const nm=gira([0,1,2].map(i=>v.getInt8(q.o+8+i)));for(let i=0;i<3;i++)v.setInt8(q.o+8+i,clamp(Math.round(nm[i]),-127,127))}
// o cajado agora passa dos limites antigos do desenho: recalcula a escala
const pc=[],ps=[];for(let i=0;i<3;i++){let lo=1e9,hi=-1e9;for(const p of novo){lo=Math.min(lo,p[i]);hi=Math.max(hi,p[i])}pc[i]=(lo+hi)/2;ps[i]=Math.max((hi-lo)/2,1e-4)/32767}
novo.forEach((p,j)=>{for(let i=0;i<3;i++)v.setInt16(j*28+i*2,Math.round((p[i]-pc[i])/ps[i]),true)});h.pc=pc;h.ps=ps
// a ponta curva que sobrava abaixo da mao
const I=h.w===2?new Uint16Array(buf,h.i,h.n):new Uint32Array(buf,h.i,h.n);for(let t=0;t<I.length;t+=3)if(rabo.has(I[t])||rabo.has(I[t+1])||rabo.has(I[t+2]))I[t+1]=I[t+2]=I[t]}
carrega(H);for(const k in H)if(MAOS[k]&&!MODELS["t_cetro_"+k])cetro(k,MAOS[k])}}

// andando e correndo, o braco do cajado fica firme como parado (senao o cajado virava para baixo)
{const giro=a=>[Math.sin(a/2),0,0,Math.cos(a/2)],fixo=[[8,giro(-.51)],[9,giro(-1.51)],[10,giro(-1.51)]];
for(const k of['mage','healer','mageF','healerF'])for(const n of['walk','run']){const C=CLIPS[k]&&CLIPS[k][n];if(C)for(const q of C.q)for(const[b,v]of fixo)q.splice(b*4,4,...v)}}

// cajado reto do mago e do curandeiro, preso na mao (osso 10): comprido, com aro dourado e cristal
function cetro(k,G){const azul=/^mage/.test(k),m=new Msh(),w=[-.03,-.08,1],n=hyp(...w),u=w.map(v=>v/n),em=(t,x=0,f=0)=>[G[0]+u[0]*t+x,G[1]+u[1]*t+f,G[2]+u[2]*t],o={bone:10},
OURO=[.95,.72,.25],MAD=[.20,.11,.05],FOLHA=azul?[.16,.09,.05]:[.12,.38,.14],LUZ=azul?[.25,.65,1]:[.45,1,.6];
m.tube([em(-.74),em(-.3),em(.2),em(.62)],[.016,.021,.022,.020],9,13,MAD,o);
for(const t of[-.73,-.12,.12,.58])m.tube([em(t-.022),em(t+.022)],.029,9,12,OURO,o);
const C=.76,aro=[];for(let i=0;i<=28;i++){const a=i/28*TAU;aro.push(em(C+Math.cos(a)*.125,Math.sin(a)*.125))}m.tube(aro,.015,8,12,OURO,{bone:10,cap:0});
for(const a of[0,PI/2,-PI/2])m.tube([em(C+Math.cos(a)*.13,Math.sin(a)*.13),em(C+Math.cos(a)*.215,Math.sin(a)*.215)],[.019,.002],7,12,OURO,o);
for(const s of[-1,1]){m.tube([em(.56,0),em(.68,s*.07),em(.78,s*.155),em(.87,s*.17)],[.012,.022,.016,.002],7,13,FOLHA,o)}
m.ball(em(C),[.052,.052,.066],101,LUZ,{bone:10,nu:8,nv:10});m.tube([em(.60),em(C-.06)],.014,7,12,OURO,o);
m.build('t_cetro_'+k,1)}

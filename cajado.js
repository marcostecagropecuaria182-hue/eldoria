'use strict';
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
const rabo=new Set();
for(const q of P){const r=[0,1,2].map(i=>q.p[i]-G[i]),t=r[0]*u[0]+r[1]*u[1]+r[2]*u[2];if(t<.03&&hyp(...r)>.10)rabo.add(q.o/28);if(hyp(...r)<.075||t<.03)continue;
const n=gira(r);novo[q.o/28]=[0,1,2].map(i=>G[i]+n[i]-w[i]*.18);
const nm=gira([0,1,2].map(i=>v.getInt8(q.o+8+i)));for(let i=0;i<3;i++)v.setInt8(q.o+8+i,clamp(Math.round(nm[i]),-127,127))}
// o cajado agora passa dos limites antigos do desenho: recalcula a escala
const pc=[],ps=[];for(let i=0;i<3;i++){let lo=1e9,hi=-1e9;for(const p of novo){lo=Math.min(lo,p[i]);hi=Math.max(hi,p[i])}pc[i]=(lo+hi)/2;ps[i]=Math.max((hi-lo)/2,1e-4)/32767}
novo.forEach((p,j)=>{for(let i=0;i<3;i++)v.setInt16(j*28+i*2,Math.round((p[i]-pc[i])/ps[i]),true)});h.pc=pc;h.ps=ps
// a ponta curva que sobrava abaixo da mao
const I=h.w===2?new Uint16Array(buf,h.i,h.n):new Uint32Array(buf,h.i,h.n);for(let t=0;t<I.length;t+=3)if(rabo.has(I[t])||rabo.has(I[t+1])||rabo.has(I[t+2]))I[t+1]=I[t+2]=I[t]}
carrega(H)}}

// andando e correndo, o braco do cajado fica firme como parado (senao o cajado virava para baixo)
{const giro=a=>[Math.sin(a/2),0,0,Math.cos(a/2)],fixo=[[8,giro(-.51)],[9,giro(-1.51)],[10,giro(-1.51)]];
for(const k of['mage','healer','mageF','healerF'])for(const n of['walk','run']){const C=CLIPS[k]&&CLIPS[k][n];if(C)for(const q of C.q)for(const[b,v]of fixo)q.splice(b*4,4,...v)}}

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
carrega(H)}}

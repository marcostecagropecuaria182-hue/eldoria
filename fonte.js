// agua na fonte das cidades (Vila de Kaeldrim e Oasis de Safira)
{let prg=null,vao=null,ult=0,acc=0;
const VS=`layout(location=0) in vec3 aP;layout(location=1) in vec2 aF;layout(location=2) in float aK;uniform float uBase;out vec3 vW;out vec2 vF;out float vK;void main(){vW=aP+vec3(0.,uBase,0.);vF=aF;vK=aK;gl_Position=uVP*vec4(vW,1.);}`;
const FS=`in vec3 vW;in vec2 vF;in float vK;out vec4 o;uniform vec3 uZen,uHor;void main(){vec3 luz=clamp(uSkyC*.7+uSunC*.45,.12,1.25);vec3 c;float a;
if(vK<.5){vec2 p=vF;float r=length(p);float n=fbm(p*2.2+vec2(uT*.35,-uT*.22))+fbm(p*4.1-vec2(uT*.28,uT*.4))-.96;float aneis=sin(r*16.-uT*5.+n*4.)*.5+.5;float cai=exp(-pow((r-1.55)*2.6,2.));
c=mix(vec3(.01,.17,.30),vec3(.07,.45,.58),clamp(.5+n*.8,0.,1.));c=mix(c,mix(uHor,uZen,.5),.22+.18*smoothstep(.1,.7,n)*.6);c+=pow(max(n,0.),3.)*.35;c=mix(c,vec3(.85,.95,1.),cai*aneis*.6+smoothstep(2.02,2.2,r)*.25);c*=mix(vec3(1.),luz,.75);a=.88;}
else{float s=vn(vec2(vF.y*9.+vK*7.,vF.x*9.-uT*7.));float b=1.-abs(vF.y*2.-1.);c=mix(vec3(.50,.76,.88),vec3(1.),smoothstep(.45,.9,s))*mix(vec3(1.),luz,.6);a=clamp(b*1.6,0.,1.)*(.35+.55*s)*(1.-.35*vF.x*step(1.5,vK));}
o=vec4(fog(c,vW),a);}`;
function monta(){const v=[],ix=[],p=(x,y,z,u,w,k)=>{v.push(x,y,z,u,w,k);return v.length/6-1};
const disco=(y,r)=>{const o=p(0,y,0,0,0,0);for(let i=0;i<=48;i++){const a=i/48*TAU,x=Math.cos(a)*r,z=Math.sin(a)*r;p(x,y,z,x,z,0);if(i)ix.push(o,o+i,o+i+1)}};
disco(.50,2.22);disco(1.735,1.02);disco(2.505,.46);
// filetes de agua: saem da borda de cima e caem no prato de baixo
const filete=(ang,r0,y0,r1,y1,larg,sobe,k)=>{const N=12,tx=-Math.sin(ang),tz=Math.cos(ang),cx=Math.cos(ang),cz=Math.sin(ang);for(const[ax,az]of[[tx,tz],[cx*.6,cz*.6]]){const b=v.length/6;for(let i=0;i<=N;i++){const t=i/N,r=lerp(r0,r1,t),y=y0+(y1-y0)*t*t+sobe*4*t*(1-t),w=larg*(1+t*.8);for(const s of[-1,1])p(cx*r+ax*w*s,y,cz*r+az*w*s,t,(s+1)/2,k+ang*.13);if(i){const q=b+i*2;ix.push(q-2,q-1,q,q,q-1,q+1)}}}};
for(let i=0;i<8;i++)filete(i/8*TAU,.49,2.49,.84,1.74,.028,.07,1);
for(let i=0;i<12;i++)filete((i+.5)/12*TAU,1.12,1.70,1.56,.50,.036,.10,1);
for(let i=0;i<6;i++)filete((i+.25)/6*TAU,.02,3.0,.36,2.51,.024,.42,2);
vao=mkVAO(v,6,ix,[3,2,1])}
const antes=drawParts;drawParts=function(){
if(!ZN.dg&&(ZN.id===0||ZN.id===1)&&hyp(E.cam[0],E.cam[2])<130){
if(!prg){prg=prog(COMMON+VS,COMMON+LIGHT+FS);monta()}
const y=H(0,0),d=gl.getParameter(gl.DEPTH_WRITEMASK),bl=gl.isEnabled(gl.BLEND),cu=gl.isEnabled(gl.CULL_FACE);
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);
common(prg);gl.uniform1f(prg.u.uBase,y);gl.bindVertexArray(vao.a);gl.drawElements(gl.TRIANGLES,vao.n,gl.UNSIGNED_INT,0);gl.bindVertexArray(null);
gl.depthMask(d);if(!bl)gl.disable(gl.BLEND);if(cu)gl.enable(gl.CULL_FACE);
// respingos
const dt=Math.min(.1,Math.max(0,E.time-ult));ult=E.time;acc+=dt*(hyp(P.x,P.z)<40?28:0);
for(;acc>=1;acc--){const a=(Math.floor(Math.random()*12)+.5)/12*TAU,alto=Math.random()<.35,r=alto?.86:1.56,h=alto?1.76:.54;part(Math.cos(a)*r,y+h,Math.sin(a)*r,(Math.random()-.5)*.6,.5+Math.random()*.7,(Math.random()-.5)*.6,.45,.035,[.75,.88,1],{g:4,a:.7})}}
return antes.apply(this,arguments)}}

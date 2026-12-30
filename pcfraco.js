'use strict';
// computador com placa fraca: comeca no grafico mais leve (o jogador ainda pode mudar no menu)
(()=>{let nome='';try{const g=document.createElement('canvas').getContext('webgl2'),x=g&&g.getExtension('WEBGL_debug_renderer_info');nome=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):''}catch(e){}
if(!/Basic Render|SwiftShader|llvmpipe|GeForce (GT )?[2-7]\d0\b|GMA|HD Graphics( [2-4]\d{3})?[ )]/i.test(nome))return;
Object.assign(QL[0],{scale:.55,dpr:1,shadow:512,dist:.5});const o=setQ;let primeiro=1;
setQ=function(i){if(primeiro){primeiro=0;i=0;G.upNo=1}o(i)}})();

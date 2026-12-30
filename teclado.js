'use strict';
// celular em pe: o jogo e desenhado deitado, mas o teclado do aparelho nao gira.
// Ao escrever, abre uma caixa em pe (fora da pagina girada), no mesmo sentido do teclado.
{const cx=document.createElement('form');cx.id='digita';cx.hidden=true;
cx.innerHTML='<input type="text" autocomplete="off" enterkeyhint="send"><button>OK</button>';
cx.style.cssText='position:fixed;left:8px;right:8px;top:12px;z-index:99;gap:8px;padding:10px;background:#14100c;border:1px solid #c79747;box-shadow:0 8px 30px #000';
document.documentElement.append(cx);
const inp=cx.firstChild;inp.style.cssText='flex:1;min-width:0;height:46px;font-size:17px;padding:0 10px;background:#000;color:#fff;border:1px solid #8a6a3c';
cx.lastChild.style.cssText='height:46px;padding:0 18px;font-size:16px;background:#5b3416;color:#ffe9c0;border:1px solid #c79747';
let alvo=null;
const fecha=envia=>{const a=alvo;if(!a)return;alvo=null;a.value=inp.value;a.dispatchEvent(new Event('input',{bubbles:true}));cx.hidden=true;cx.style.display='none';G.typing=0;inp.blur();
if(envia&&a.id==='chin'){sendChat(a.value);a.value=''}};
document.addEventListener('focusin',e=>{const a=e.target;if(!ROT||a===inp||!a.matches||!a.matches('body input[type=text]'))return;
alvo=a;inp.value=a.value;inp.maxLength=a.maxLength>0?a.maxLength:120;inp.placeholder=a.placeholder||'';cx.hidden=false;cx.style.display='flex';a.blur();inp.focus();G.typing=1;G.keys={}});
cx.addEventListener('submit',e=>{e.preventDefault();fecha(true)});
for(const t of['keydown','keyup'])inp.addEventListener(t,e=>e.stopPropagation());
cx.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target!==inp)e.preventDefault()});
inp.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==inp)fecha(false)},150))}

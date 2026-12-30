'use strict';
// celular em pe: o jogo e desenhado deitado, mas o teclado do aparelho nao gira.
// Conversa e campos de texto abrem em pe (fora da pagina girada), no mesmo sentido do teclado.
{const cx=document.createElement('form');cx.id='digita';cx.style.cssText='display:none;position:fixed;left:8px;right:8px;top:8px;z-index:99;flex-direction:column;gap:8px;padding:10px;background:rgba(20,16,12,.97);border:1px solid #c79747;box-shadow:0 8px 30px #000';
cx.innerHTML='<div></div><p><input type="text" autocomplete="off" enterkeyhint="send"><button></button><button type="button" aria-label="Fechar">✕</button></p><style>#digita div{max-height:30dvh;overflow:auto;color:#efe6d4;font-size:15px;line-height:1.35;overflow-wrap:anywhere}#digita div p{margin:0 0 4px}#digita div b{color:#9fd6ff}#digita div b.me{color:#ffd27a}#digita div .sy{color:#b9ab90}#digita>p{display:flex;gap:8px;margin:0}#digita input{flex:1;min-width:0;height:46px;font-size:17px;padding:0 10px;background:#000;color:#fff;border:1px solid #8a6a3c}#digita button{height:46px;padding:0 14px;font-size:16px;background:#5b3416;color:#ffe9c0;border:1px solid #c79747}</style>';
document.documentElement.append(cx);
const hist=cx.querySelector('div'),inp=cx.querySelector('input'),[ok,sair]=cx.querySelectorAll('button'),log=$('#log');
let alvo=null,conversa=false;
const copia=()=>{if(!conversa)return;const novo=document.querySelector('#ctog i');if(novo)setTimeout(()=>novo.hidden=true);hist.replaceChildren(...[...log.children].map(e=>e.cloneNode(true)));hist.scrollTop=hist.scrollHeight};
new MutationObserver(copia).observe(log,{childList:true});
const abre=a=>{alvo=a;conversa=a.id==='chin';inp.value=a.value;inp.maxLength=a.maxLength>0?a.maxLength:120;inp.placeholder=conversa?'Mensagem':a.placeholder||'';ok.textContent=conversa?'Enviar':'OK';
hist.style.display=conversa?'block':'none';cx.style.display='flex';document.body.classList.remove('copen');copia();a.blur();inp.focus();G.typing=1;G.keys={}};
const fecha=()=>{const a=alvo;if(!a)return;alvo=null;conversa=false;a.value=inp.value;a.dispatchEvent(new Event('input',{bubbles:true}));cx.style.display='none';G.typing=0;inp.blur()};
document.addEventListener('focusin',e=>{const a=e.target;if(ROT&&a!==inp&&a.matches&&a.matches('body input[type=text]'))abre(a)});
const botao=$('#ctog');if(botao){const antes=botao.onclick;botao.onclick=function(e){if(!ROT)return antes&&antes.call(this,e);const i=botao.querySelector('i');if(i)i.hidden=true;abre($('#chin'))}}
// na conversa a caixa continua aberta depois de enviar
cx.addEventListener('submit',e=>{e.preventDefault();if(!conversa)return fecha();if(!inp.value.trim())return fecha();sendChat(inp.value);inp.value='';inp.focus()});
sair.onclick=fecha;
for(const t of['keydown','keyup'])inp.addEventListener(t,e=>{e.stopPropagation();if(e.key==='Escape')fecha()});
for(const t of['pointerdown','mousedown','touchstart'])cx.addEventListener(t,e=>{e.stopPropagation();if(t==='pointerdown'&&e.target!==inp&&!hist.contains(e.target))e.preventDefault()},{passive:t==='touchstart'});
inp.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==inp)fecha()},250))}

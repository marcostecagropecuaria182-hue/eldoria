'use strict';
// Login e salvamento no Supabase. So liga FORA do Claude (site proprio).
(()=>{if(window.claude&&window.claude.use)return;
const URL_='https://lrslxzqoxxkknqmozirc.supabase.co',KEY='sb_publishable_W2P3YvapkXHFAFnD36yVuw_QsDr_hSj',SK_='eldoriaSessao';
// volta do link "esqueci a senha": guarda o que veio no endereco e limpa a barra
const volta_=new URLSearchParams(location.hash.slice(1));let rec=volta_.get('type')==='recovery'&&volta_.get('access_token')?{access_token:volta_.get('access_token'),refresh_token:volta_.get('refresh_token'),expires_in:+volta_.get('expires_in')||3600}:null;
const linkRuim=!!volta_.get('error_code');if(rec||linkRuim)history.replaceState(null,'',location.pathname+location.search);
let ses=null;try{ses=JSON.parse(localStorage.getItem(SK_))}catch(e){}
const keep=d=>{ses={at:d.access_token,rt:d.refresh_token,id:d.user.id,email:d.user.email||(ses&&ses.email)||'',exp:Date.now()+(d.expires_in-60)*1000};localStorage.setItem(SK_,JSON.stringify(ses))};
async function auth(path,body){const r=await fetch(URL_+'/auth/v1/'+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(d.msg||d.error_description||d.message||('Erro '+r.status));e.status=r.status;e.code=d.error_code;throw e}return d}
async function rest(q,o={}){if(Date.now()>ses.exp)keep(await auth('token?grant_type=refresh_token',{refresh_token:ses.rt}));
const r=await fetch(URL_+'/rest/v1/'+q,{...o,headers:{apikey:KEY,Authorization:'Bearer '+ses.at,'Content-Type':'application/json',...o.headers}});if(!r.ok)throw new Error('Erro '+r.status);return r}
const msg=e=>({invalid_credentials:'E-mail ou senha errados.',email_not_confirmed:'Confirme seu e-mail antes de entrar.',user_already_exists:'Esse e-mail já tem conta. Use Entrar.',weak_password:'Senha fraca: use 6 caracteres ou mais.',over_email_send_rate_limit:'Muitos e-mails enviados. Espere uma hora e tente de novo.',email_address_not_authorized:'O jogo ainda não consegue mandar e-mail para esse endereço.',same_password:'A senha nova precisa ser diferente da antiga.'})[e.code]||('Não deu certo: '+e.message);
// se outra conta entrar neste computador, nao mistura os personagens
function entrou(){const old=localStorage.getItem('eldoriaDono');localStorage.setItem('eldoriaDono',ses.id);if(old&&old!==ses.id){for(const k of['eldoria1','eldoriaAdm','eldoriaPt'])localStorage.removeItem(k);location.reload();return false}return true}
function tela(){return new Promise(ok=>{
// pausa o desenho do jogo atras do login (em PC fraco travava a digitacao)
const raf=window.requestAnimationFrame.bind(window),fila=[];window.requestAnimationFrame=f=>fila.push(f);const volta=()=>{window.requestAnimationFrame=raf;for(const f of fila.splice(0))raf(f)};
const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#140f0a;color:#f1e3c2;font:16px sans-serif';
w.innerHTML='<form style="width:min(320px,90%);display:grid;gap:10px"><h2 style="margin:0;text-align:center">Kaeldrim Online</h2><input name="m" type="email" required placeholder="Seu e-mail" autocomplete="email"><input name="s" type="password" required minlength="6" placeholder="Senha (6 ou mais)" autocomplete="current-password"><button value="in">Entrar</button><button value="up">Criar conta</button><button value="esq" formnovalidate>Esqueci a senha</button><p role="status" style="margin:0;min-height:2.6em;text-align:center"></p></form>';
for(const el of w.querySelectorAll('input,button'))el.style.cssText='padding:12px;border-radius:6px;border:1px solid #8a6a32;font:inherit;background:'+(el.tagName==='BUTTON'?'#5a421c':'#fff')+';color:'+(el.tagName==='BUTTON'?'#fff':'#111');
for(const t of['keydown','keyup','keypress','mousedown','click','touchstart','pointerdown'])w.addEventListener(t,e=>e.stopPropagation());
const p=w.querySelector('p');let busy=0;
w.querySelector('form').onsubmit=async e=>{e.preventDefault();if(busy)return;const f=e.target,acao=e.submitter&&e.submitter.value,up=acao==='up';
if(acao==='esq'&&!(f.m.value.trim()&&f.m.checkValidity())){p.textContent='Escreva seu e-mail e toque de novo em Esqueci a senha.';return}
busy=1;p.textContent='Aguarde…';
try{if(acao==='esq'){await auth('recover?redirect_to='+encodeURIComponent(location.origin+location.pathname),{email:f.m.value.trim()});p.textContent='Se esse e-mail tiver conta, chegou um link nele. Veja também o spam.';busy=0;return}
const d=await auth(up?'signup':'token?grant_type=password',{email:f.m.value.trim(),password:f.s.value});if(d.access_token){keep(d);w.remove();volta();ok()}else p.textContent='Conta criada. Abra o link no seu e-mail e depois clique em Entrar.'}catch(x){p.textContent=msg(x)}busy=0};
if(linkRuim)p.textContent='Esse link venceu ou já foi usado. Toque em Esqueci a senha de novo.';
document.body.appendChild(w)})}
// tela para escolher a senha nova
function novaSenha(){return new Promise(ok=>{
const raf=window.requestAnimationFrame.bind(window),fila=[];window.requestAnimationFrame=f=>fila.push(f);const volta=()=>{window.requestAnimationFrame=raf;for(const f of fila.splice(0))raf(f)};
const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#140f0a;color:#f1e3c2;font:16px sans-serif';
w.innerHTML='<form style="width:min(320px,90%);display:grid;gap:10px"><h2 style="margin:0;text-align:center">Senha nova</h2><input name="s" type="password" required minlength="6" placeholder="Senha nova (6 ou mais)" autocomplete="new-password"><input name="r" type="password" required minlength="6" placeholder="Repita a senha nova" autocomplete="new-password"><button>Salvar senha</button><p role="status" style="margin:0;min-height:2.6em;text-align:center"></p></form>';
for(const el of w.querySelectorAll('input,button'))el.style.cssText='padding:12px;border-radius:6px;border:1px solid #8a6a32;font:inherit;background:'+(el.tagName==='BUTTON'?'#5a421c':'#fff')+';color:'+(el.tagName==='BUTTON'?'#fff':'#111');
for(const t of['keydown','keyup','keypress','mousedown','click','touchstart','pointerdown'])w.addEventListener(t,e=>e.stopPropagation());
const p=w.querySelector('p');let busy=0;
w.querySelector('form').onsubmit=async e=>{e.preventDefault();if(busy)return;const f=e.target;if(f.s.value!==f.r.value){p.textContent='As duas senhas estão diferentes.';return}busy=1;p.textContent='Aguarde…';
try{const r=await fetch(URL_+'/auth/v1/user',{method:'PUT',headers:{apikey:KEY,Authorization:'Bearer '+rec.access_token,'Content-Type':'application/json'},body:JSON.stringify({password:f.s.value})});const d=await r.json().catch(()=>({}));
if(!r.ok){const x=new Error(d.msg||d.message||('Erro '+r.status));x.code=d.error_code;throw x}
keep({...rec,user:d});rec=null;w.remove();volta();ok()}catch(x){p.textContent=msg(x)}busy=0};
document.body.appendChild(w)})}
const login=new Promise(res=>{const go=async()=>{if(rec)await novaSenha();else if(linkRuim){ses=null}if(ses){try{if(Date.now()>ses.exp)keep(await auth('token?grant_type=refresh_token',{refresh_token:ses.rt}))}catch(e){if(e.status>=400&&e.status<500)ses=null}}
if(!ses)await tela();if(entrou())res()};
// so abre o login depois que o jogo carregou, para a digitacao nao travar
const espera=()=>window.ready?go():setTimeout(espera,300);espera()});
const db={doc(){return{async get(){const l=await(await rest('personagens?id=eq.eldoria&select=dados')).json();// computador novo: se veio personagem da nuvem, mostra a selecao em vez da criacao
setTimeout(()=>{if(G.mode==='create'&&G.saves.length)UI.select()},300);return{exists:!!l.length,data:()=>l[0].dados}},
async set(v){await rest('personagens?on_conflict=user_id,id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({id:'eldoria',dados:v,atualizado_em:new Date().toISOString()})})}}}};
let sala=null;
// trocar de conta: guarda na nuvem, apaga a sessao e volta para o login
async function sair(b){if(!confirm('Sair da conta'+(ses.email?' '+ses.email:'')+'?'))return;b.disabled=true;b.textContent='Salvando…';
try{if(G.S)save();if(NET.ok)await db.doc().set({v:1,json:JSON.stringify(G.saves)})}catch(e){b.disabled=false;b.textContent='Sair da conta';toast('gear','Não consegui salvar. Confira a internet e tente de novo');return}
localStorage.removeItem(SK_);location.reload()}
function botao(onde){if(!onde||onde.querySelector('.sairc'))return;const b=document.createElement('button');b.type='button';b.className='btn sairc';b.textContent='Sair da conta';b.style.marginTop='8px';b.onclick=e=>{e.stopPropagation();sair(b)};const t=onde.id!=='sel'&&!onde.classList.contains('side')&&onde.querySelector('h2');t?t.after(b):onde.append(b)}
login.then(()=>{botao($('#sel .side.l'));const o=UI.render;UI.render=function(){const r=o.apply(this,arguments);if(G.panel==='ajuda')botao($('#menu .box'));return r}});
window.claude={use:async n=>{await login;if(n==='user')return{id:async()=>ses.id,isOwner:async()=>false};if(n==='db')return db;if(n==='room'&&window.salaSupabase)return sala||(sala=window.salaSupabase(URL_,KEY));return null}};
})();

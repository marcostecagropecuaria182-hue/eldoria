'use strict';
// Login e salvamento no Supabase. So liga FORA do Claude (site proprio).
(()=>{if(window.claude&&window.claude.use)return;
const URL_='https://lrslxzqoxxkknqmozirc.supabase.co',KEY='sb_publishable_W2P3YvapkXHFAFnD36yVuw_QsDr_hSj',SK_='eldoriaSessao';
let ses=null;try{ses=JSON.parse(localStorage.getItem(SK_))}catch(e){}
const keep=d=>{ses={at:d.access_token,rt:d.refresh_token,id:d.user.id,exp:Date.now()+(d.expires_in-60)*1000};localStorage.setItem(SK_,JSON.stringify(ses))};
async function auth(path,body){const r=await fetch(URL_+'/auth/v1/'+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(d.msg||d.error_description||d.message||('Erro '+r.status));e.status=r.status;e.code=d.error_code;throw e}return d}
async function rest(q,o={}){if(Date.now()>ses.exp)keep(await auth('token?grant_type=refresh_token',{refresh_token:ses.rt}));
const r=await fetch(URL_+'/rest/v1/'+q,{...o,headers:{apikey:KEY,Authorization:'Bearer '+ses.at,'Content-Type':'application/json',...o.headers}});if(!r.ok)throw new Error('Erro '+r.status);return r}
const msg=e=>({invalid_credentials:'E-mail ou senha errados.',email_not_confirmed:'Confirme seu e-mail antes de entrar.',user_already_exists:'Esse e-mail já tem conta. Use Entrar.',weak_password:'Senha fraca: use 6 caracteres ou mais.',over_email_send_rate_limit:'Muitos e-mails enviados. Espere uma hora e tente de novo.'})[e.code]||('Não deu certo: '+e.message);
// se outra conta entrar neste computador, nao mistura os personagens
function entrou(){const old=localStorage.getItem('eldoriaDono');localStorage.setItem('eldoriaDono',ses.id);if(old&&old!==ses.id){for(const k of['eldoria1','eldoriaAdm','eldoriaPt'])localStorage.removeItem(k);location.reload();return false}return true}
function tela(){return new Promise(ok=>{
// pausa o desenho do jogo atras do login (em PC fraco travava a digitacao)
const raf=window.requestAnimationFrame.bind(window),fila=[];window.requestAnimationFrame=f=>fila.push(f);const volta=()=>{window.requestAnimationFrame=raf;for(const f of fila.splice(0))raf(f)};
const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#140f0a;color:#f1e3c2;font:16px sans-serif';
w.innerHTML='<form style="width:min(320px,90%);display:grid;gap:10px"><h2 style="margin:0;text-align:center">Kaeldrim Online</h2><input name="m" type="email" required placeholder="Seu e-mail" autocomplete="email"><input name="s" type="password" required minlength="6" placeholder="Senha (6 ou mais)" autocomplete="current-password"><button value="in">Entrar</button><button value="up">Criar conta</button><p role="status" style="margin:0;min-height:2.6em;text-align:center"></p></form>';
for(const el of w.querySelectorAll('input,button'))el.style.cssText='padding:12px;border-radius:6px;border:1px solid #8a6a32;font:inherit;background:'+(el.tagName==='BUTTON'?'#5a421c':'#fff')+';color:'+(el.tagName==='BUTTON'?'#fff':'#111');
for(const t of['keydown','keyup','keypress','mousedown','click','touchstart','pointerdown'])w.addEventListener(t,e=>e.stopPropagation());
const p=w.querySelector('p');let busy=0;
w.querySelector('form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=1;const f=e.target,up=e.submitter&&e.submitter.value==='up';p.textContent='Aguarde…';
try{const d=await auth(up?'signup':'token?grant_type=password',{email:f.m.value.trim(),password:f.s.value});if(d.access_token){keep(d);w.remove();volta();ok()}else p.textContent='Conta criada. Abra o link no seu e-mail e depois clique em Entrar.'}catch(x){p.textContent=msg(x)}busy=0};
document.body.appendChild(w)})}
const login=new Promise(res=>{const go=async()=>{if(ses){try{if(Date.now()>ses.exp)keep(await auth('token?grant_type=refresh_token',{refresh_token:ses.rt}))}catch(e){if(e.status>=400&&e.status<500)ses=null}}
if(!ses)await tela();if(entrou())res()};
// so abre o login depois que o jogo carregou, para a digitacao nao travar
const espera=()=>window.ready?go():setTimeout(espera,300);espera()});
const db={doc(){return{async get(){const l=await(await rest('personagens?id=eq.eldoria&select=dados')).json();// computador novo: se veio personagem da nuvem, mostra a selecao em vez da criacao
setTimeout(()=>{if(G.mode==='create'&&G.saves.length)UI.select()},300);return{exists:!!l.length,data:()=>l[0].dados}},
async set(v){await rest('personagens?on_conflict=user_id,id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({id:'eldoria',dados:v,atualizado_em:new Date().toISOString()})})}}}};
window.claude={use:async n=>{await login;if(n==='user')return{id:async()=>ses.id,isOwner:async()=>false};if(n==='db')return db;return null}};
})();

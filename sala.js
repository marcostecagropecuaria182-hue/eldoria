'use strict';
// sala online do site proprio (Supabase Realtime). Dentro do Claude o jogo usa a sala do Claude.
window.salaSupabase=(URL_,KEY)=>{
const TOPICO='realtime:kaeldrim',eu='p'+Math.random().toString(36).slice(2,10),outros=new Map();
let ws=null,on=false,ref=0,estado={},ultimo=0,pendente=0,espera=1000,visto=Date.now(),religar=0,aoPeers=null,aoCon=null,aoSair=null,batida=0;
const meu=()=>({peer:eu,kind:'viewer',sameTab:true,presence:estado});
const aviso=(joined,updated,left)=>aoPeers&&aoPeers({peers:[meu(),...outros.values()],joined,updated,left});
const env=(event,payload,topic=TOPICO)=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({topic,event,payload,ref:String(++ref),join_ref:'1'}))};
const manda=(event,payload)=>{if(on)env('broadcast',{type:'broadcast',event,payload})};
// limite gratis: 100 mensagens por segundo no projeto inteiro, entao quanto mais gente, mais devagar
const intervalo=()=>{const n=outros.size+1;return outros.size?Math.max(300,n*n*28):3000};
function enviar(){if(!on)return;const falta=ultimo+intervalo()-Date.now();if(falta>0){if(!pendente)pendente=setTimeout(()=>{pendente=0;enviar()},falta);return}ultimo=Date.now();manda('p',{id:eu,s:estado})}
function sai(id){const q=outros.get(id);if(q){outros.delete(id);aviso([],[],[q])}}
function recebe(ev,d){if(!d||typeof d.id!=='string'||d.id===eu)return;const id=d.id.slice(0,16);
if(ev==='fim')return sai(id);if(ev!=='p'||!d.s||typeof d.s!=='object')return;
let q=outros.get(id);if(!q){if(outros.size>=40)return;q={peer:id,kind:'viewer',sameTab:false,presence:d.s,t:Date.now()};outros.set(id,q);aviso([q],[],[]);ultimo=0;enviar()}else{q.presence=d.s;q.t=Date.now();aviso([],[q],[])}}
function liga(){clearTimeout(religar);visto=Date.now();ws=new WebSocket(URL_.replace(/^http/,'ws')+'/realtime/v1/websocket?apikey='+KEY+'&vsn=1.0.0');
ws.onopen=()=>env('phx_join',{config:{broadcast:{self:false,ack:false},presence:{key:''}},access_token:KEY});
ws.onmessage=e=>{visto=Date.now();let m;try{m=JSON.parse(e.data)}catch(x){return}
if(m.topic!==TOPICO)return;if(m.event==='phx_reply'&&!on&&m.payload&&m.payload.status==='ok'){on=true;espera=1000;aoCon&&aoCon(true);aviso([meu()],[],[]);enviar()}
else if(m.event==='broadcast'&&m.payload)recebe(m.payload.event,m.payload.payload);else if(m.event==='phx_error'||m.event==='phx_close')ws.close()};
ws.onclose=()=>{on=false;aoCon&&aoCon(false);for(const id of[...outros.keys()])sai(id);religar=setTimeout(liga,espera);espera=Math.min(30000,espera*2)}}
// no celular a conexao pode cair sem avisar (tela apagada, outro aplicativo)
function reinicia(){if(ws){ws.onopen=ws.onmessage=ws.onclose=null;ws.close()}on=false;aoCon&&aoCon(false);espera=1000;liga()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(!ws||ws.readyState>1||Date.now()-visto>12000)reinicia();else{ultimo=0;enviar()}});
addEventListener('online',reinicia);
setInterval(()=>{if(++batida%10===0)env('heartbeat',{},'phoenix');if(!document.hidden&&Date.now()-visto>25000)reinicia();if(Date.now()-ultimo>=3000)enviar();for(const[id,q]of[...outros])if(Date.now()-q.t>15000)sai(id)},1000);
addEventListener('pagehide',()=>manda('fim',{id:eu}));
liga();
return{onPeers(cb){aoPeers=cb;cb({peers:[meu(),...outros.values()],joined:[meu(),...outros.values()],updated:[],left:[]})},
onConnection(cb){aoCon=cb;cb(on)},
async presence(o){if(o.ct&&JSON.stringify(o.ct)!==JSON.stringify(estado.ct))ultimo=0;estado={...estado,...o};enviar()}}};

'use strict';
// o Alado tem nomes proprios para as habilidades: cada uma usa a acao, a pose e o efeito
// da habilidade do Guerreiro em que se baseia (carregado depois de party.js e cine.js)
for(const[base,[novo]]of Object.entries(ALA)){if(ULT[base])ULT[novo]=ULT[base];if(FXA[base])FXA[novo]=FXA[base];if(FXC[base])FXC[novo]=FXC[base]}
// a cena da ultimate mostra o nome certo
{const u=ULT.a_serafim;ULT.a_serafim=function(...a){const s=SK.avatar,n=s[0];s[0]=SK.a_serafim[0];try{return u.apply(this,a)}finally{s[0]=n}}}

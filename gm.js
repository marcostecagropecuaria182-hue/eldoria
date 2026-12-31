// "GM" no nome e reservado para a conta do GM (window.ehGM sera ligado so nela)
{const usaGM=n=>/g[^a-z0-9]*m/.test(String(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase());
document.addEventListener('submit',e=>{if(e.target.id!=='cform'||(window.ehGM&&window.ehGM())||!usaGM(G.nc&&G.nc.name))return;e.preventDefault();e.stopPropagation();$('#cerr').textContent='As letras "GM" são reservadas para o GM. Escolha outro nome.';$('#cname').focus()},true)}

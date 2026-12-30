'use strict';
const CLS={
guerreiro:{n:'Guerreiro',m:'warrior',wR:'sword',main:'for',sec:'agi',cf:{for:.85,agi:.3},hpM:1.25,dfM:1.2,atk:'slash',rng:3.1,spd:.56,ic:'swords',st:{for:14,agi:8,vig:13,int:5},d:'Mestre do combate corpo a corpo, especializado em espadas pesadas e táticas defensivas.',sk:['devastador','postura','investida','giro','grito','terremoto','avatar']},
arqueiro:{n:'Arqueiro',m:'elf',wL:'bow',bow:1,main:'agi',sec:'for',cf:{agi:.6,for:.4},fast:1,atk:'bow',rng:30,spd:.72,ic:'bow',st:{for:12,agi:14,vig:9,int:5},d:'Caçador dos bosques. Abate inimigos de longe com flechas precisas e some nas sombras.',sk:['multiplo','flamejante','camuflagem','veloz','chuva','arcana','tempestade']},
mago:{n:'Mago',m:'mage',wR:'staff',style:'staff',main:'int',cf:{int:.85},atk:'cast',rng:26,spd:.78,ic:'staff',st:{for:5,agi:7,vig:9,int:19},d:'Estudioso dos elementos. Domina fogo, gelo e raio, mas é frágil de perto.',sk:['fogo','gelo','escudo','teleporte','meteoro','raio','cataclismo']},
assassino:{n:'Assassino',m:'assassin',wR:'dagger',wL:'dagger',main:'agi',sec:'for',cf:{agi:.52,for:.38},fast:1,atk:'stab',rng:2.6,spd:.48,ic:'daggers',st:{for:11,agi:16,vig:8,int:5},d:'Lâmina silenciosa. Ataques rápidos, veneno e muito dano crítico pelas costas.',sk:['sombrio','veneno','sumir','passo','leque','execucao','mil']},
curandeiro:{n:'Curandeiro',m:'healer',wR:'staff',style:'staff',main:'int',cf:{int:.62},atk:'cast',holy:1,rng:26,spd:.78,ic:'cross',st:{for:5,agi:7,vig:12,int:16},d:'Servo da luz. Cura, protege e levanta os companheiros caídos. Bate fraco, mas nenhum grupo vence um chefe sem ele.',sk:['luz','cura','bencao','reviver','julgamento','santuario','milagre']}};
CLS.alado={...CLS.guerreiro,n:'Alado',m:'alado',d:'Cavaleiro celestial de grandes asas, forte no corpo a corpo.'};

const SK={// mp,cd,lv,type
devastador:['Golpe Devastador','Um corte pesado com dano alto em um inimigo.','slash',14,5,1,{mul:2.3,an:'slam'}],postura:['Postura Inabalável','Reduz o dano recebido pela metade por alguns segundos.','shield',16,30,2,{buff:'def',t:6,red:.55,rr:.1}],investida:['Investida','Avança sobre o alvo e atordoa.','dash',12,9,3,{dash:1,mul:1.3,stun:1.6}],giro:['Giro de Lâmina','Gira a espada e atinge todos ao redor.','spin',20,8,5,{aoe:4.2,mul:1.7,an:'spin'}],grito:['Grito de Guerra','Aumenta seu dano e provoca os monstros.','shout',18,18,8,{buff:'dmg',t:10,an:'shout',taunt:14}],terremoto:['Terremoto','Esmaga o chão: dano em área e atordoamento.','quake',34,24,12,{aoe:7,mul:3,stun:1.8,an:'slam'}],
multiplo:['Tiro Múltiplo','Dispara 5 flechas em leque.','arrows',14,5,1,{multi:5,mul:.95}],flamejante:['Flecha Flamejante','Flecha que explode e queima o alvo.','firearrow',14,7,2,{proj:'fire',mul:1.8,dot:.45,mag:1}],camuflagem:['Camuflagem','Fica invisível. O próximo ataque é crítico.','hood',18,18,3,{buff:'hide',t:6}],veloz:['Passo Veloz','Corre muito mais rápido.','run',10,14,5,{buff:'spd',t:6}],chuva:['Chuva de Flechas','Flechas caem na área do alvo.','rain',26,13,8,{rain:5,mul:2.4}],arcana:['Flecha Arcana','Tiro carregado de energia que atravessa tudo.','arcane',34,20,12,{proj:'arc',mul:4.6}],
fogo:['Bola de Fogo','Esfera que explode em área.','fire',14,3.5,1,{proj:'fire',mul:1.9,splash:3}],gelo:['Nova de Gelo','Congela todos ao redor.','ice',20,10,2,{aoe:5.5,mul:1.3,stun:2.4,ice:1,an:'cast'}],escudo:['Escudo Arcano','Barreira que absorve parte do dano por alguns segundos.','orb',20,30,3,{buff:'def',t:6,red:.7}],teleporte:['Teleporte','Escolha um lugar no chão e apareça lá.','tele',16,9,5,{blink:12}],meteoro:['Meteoro','Rocha em chamas cai sobre o alvo.','meteor',36,14,8,{meteor:5,mul:3.4}],raio:['Corrente de Raios','Raio que salta entre até 5 inimigos.','bolt',30,18,12,{chain:5,mul:3}],
sombrio:['Golpe Sombrio','Dois cortes rápidos com chance extra de crítico.','slash',12,4,1,{mul:2,crit:.35,an:'stab2'}],veneno:['Lâmina Envenenada','Envenena o alvo por vários segundos.','poison',14,8,2,{mul:1,dot:.7,an:'stab'}],sumir:['Desaparecer','Fica invisível. O próximo ataque é crítico.','hood',18,16,3,{buff:'hide',t:6}],passo:['Passo Sombrio','Surge atrás do alvo e ataca.','tele',14,9,5,{behind:1,mul:1.8,crit:.5}],leque:['Leque de Adagas','Adagas atingem todos ao redor.','fan',20,8,8,{aoe:6,mul:1.7,an:'spin'}],execucao:['Execução','Dano enorme em alvos com pouca vida.','skull',30,18,12,{mul:2.6,exec:1,an:'slam'}],
luz:['Luz Sagrada','Raio de luz que fere um inimigo.','holy',12,4,1,{proj:'holy',mul:2.3}],cura:['Cura','Recupera a vida de um aliado ou a sua.','cross',18,3.2,2,{sup:1,heal:.55}],bencao:['Escudo de Luz','Protege um aliado por alguns segundos.','aegis',20,18,3,{sup:1,shl:1,t:8,red:.75,rr:.12}],reviver:['Ressurreição','Levanta um companheiro caído.','wings',45,60,5,{sup:1,rev:.4}],julgamento:['Julgamento','Luz que fere os inimigos e cura o grupo.','judge',28,12,8,{rain:5,mul:2.6,hall:.24}],santuario:['Círculo de Cura','Cura o grupo inteiro e continua curando.','circle',34,16,12,{sup:1,hall:.42,hot:.11,an:'raise'}],
// ultimates, level 40
avatar:['Fúria do Titã','Você vira um gigante e puxa todos os inimigos.','titan',50,100,40,{ult:1,mul:6,t:12}],tempestade:['Tempestade de Flechas','O céu inteiro vira flechas.','storm',50,90,40,{ult:1,mul:14}],cataclismo:['Cataclismo','Uma chuva de meteoros destrói tudo.','cata',60,95,40,{ult:1,mul:13}],mil:['Mil Cortes','Doze golpes em um piscar de olhos.','cuts',50,90,40,{ult:1,mul:15}],milagre:['Milagre','Levanta os caídos e cura o grupo inteiro.','angel',60,120,40,{ult:1,hall:1.9,t:8}]};
// which attribute feeds each skill
const SKA={devastador:'for',postura:'vig',investida:'agi',giro:'agi',grito:'for',terremoto:'for',multiplo:'agi',flamejante:'int',camuflagem:'vig',veloz:'agi',chuva:'for',arcana:'agi',fogo:'int',gelo:'int',escudo:'vig',teleporte:'agi',meteoro:'int',raio:'int',sombrio:'agi',veneno:'int',sumir:'vig',passo:'agi',leque:'agi',execucao:'for',luz:'int',cura:'int',bencao:'vig',reviver:'int',julgamento:'int',santuario:'int',avatar:'for',tempestade:'agi',cataclismo:'int',mil:'agi',milagre:'int'};
// fighting styles: name + bonus, given by where most of the points went
const STY={guerreiro:{for:['Berserker',{dm:.1}],agi:['Espadachim',{as:.12,cr:4}],vig:['Guardião',{hp:.15,rd:.08}],int:['Cavaleiro Rúnico',{sk:.15}]},arqueiro:{agi:['Atirador Veloz',{as:.12,cr:5}],for:['Arco Pesado',{dm:.12}],vig:['Patrulheiro',{hp:.15,rd:.06}],int:['Arqueiro Arcano',{sk:.2}]},mago:{int:['Arquimago',{dm:.1}],agi:['Conjurador Veloz',{as:.12,cd:.12}],vig:['Mago de Batalha',{hp:.18,rd:.08}],for:['Monge de Guerra',{df:.25}]},assassino:{agi:['Lâmina Veloz',{as:.1,cr:6}],for:['Carrasco',{dm:.12}],vig:['Sombra Resistente',{hp:.15,rd:.06}],int:['Envenenador',{dot:.4,sk:.08}]},curandeiro:{int:['Sumo Sacerdote',{cu:.2}],agi:['Acólito Veloz',{as:.12,cd:.12}],vig:['Guardião da Luz',{hp:.18,rd:.08}],for:['Inquisidor',{dm:.2}]}};
const STX={dm:'dano',as:'velocidade de ataque',cr:'crítico',hp:'vida',rd:'menos dano recebido',sk:'dano das habilidades',cd:'menos recarga',df:'defesa',dot:'dano de veneno e fogo',cu:'cura'};
// full descriptions
const SKD={
devastador:'Você ergue a espada com as duas mãos e desce com todo o peso em um único inimigo. É o golpe certo para abrir a luta ou acabar com um alvo ferido.',
postura:'Você firma os pés e protege o corpo. Enquanto durar, cerca de metade de cada golpe recebido é bloqueada. A recarga é longa, então guarde para o golpe forte do chefe.',
investida:'Você corre até o alvo, mesmo de longe, e o deixa atordoado com o impacto. Boa para alcançar arqueiros e xamãs.',
giro:'A espada gira em volta do corpo e acerta todos os inimigos próximos ao mesmo tempo. Quanto mais cercado, melhor.',
grito:'Um grito que enche você de fúria. Seus ataques causam mais dano, e os monstros que lutam perto de você largam os seus amigos para atacar você.',
terremoto:'Você esmaga o chão e a onda de choque acerta tudo em volta, causando muito dano e atordoando. É a habilidade mais forte do Guerreiro em grupo.',
multiplo:'Você solta várias flechas de uma vez. Elas se dividem entre os inimigos perto do alvo. Se houver só um, as extras acertam nele com menos força.',
flamejante:'A ponta da flecha explode em chamas no alvo e continua queimando por 5 segundos.',
camuflagem:'Você some da vista e os inimigos desistem de perseguir. O primeiro ataque ao sair da camuflagem é sempre crítico.',
veloz:'Suas pernas e mãos ficam mais leves: você corre 50% mais rápido e atira mais depressa enquanto durar.',
chuva:'Você atira para o alto e quatro ondas de flechas caem na área do alvo. Ótima contra grupos parados ou atordoados.',
arcana:'Você carrega o arco com energia e dispara um único tiro muito poderoso. É o maior dano do Arqueiro em um só alvo.',
fogo:'Uma esfera de fogo voa até o alvo e explode, ferindo também quem estiver perto. Recarrega rápido e é a base do Mago.',
gelo:'Uma onda de gelo sai de você e congela todos em volta. Use quando os inimigos chegarem perto demais.',
escudo:'Uma barreira mágica envolve você e absorve parte do dano recebido. Dura pouco, então use na hora certa.',
teleporte:'Aperte a tecla e um círculo aparece no chão. Mire onde quer surgir e clique para teleportar. O botão direito cancela. Serve para fugir, atravessar cercas ou mudar de posição.',
meteoro:'Uma rocha em chamas cai do céu sobre o alvo depois de 1 segundo. Fere toda a área e deixa queimando.',
raio:'Um raio atinge o alvo e salta para outros inimigos próximos, até 5 no total.',
sombrio:'Dois cortes rápidos no mesmo alvo, com chance extra de crítico. Recarrega rápido e é a base do Assassino.',
veneno:'A lâmina deixa veneno no sangue do alvo, que perde vida por 5 segundos.',
sumir:'Você some nas sombras e os inimigos desistem de perseguir. O primeiro ataque ao voltar é sempre crítico.',
passo:'Você surge nas costas do alvo e ataca na hora, com grande chance de crítico.',
leque:'Você gira lançando adagas para todos os lados e fere todos os inimigos próximos.',
execucao:'Um golpe final. Se o alvo estiver com menos de 35% da vida, o dano é mais que o dobro.',
luz:'Um raio de luz sai do cajado e atinge um inimigo. É o seu ataque principal quando ninguém precisa de cura.',
cura:'Cura na hora quem está mais ferido do seu grupo, até 30 metros. Se você clicar em um companheiro na lista do grupo, a cura vai para ele. Sozinho, cura você.',
bencao:'Um escudo de luz cobre o aliado mais ferido, ou quem está segurando o chefe, e bloqueia parte do dano.',
reviver:'Levanta no mesmo lugar um companheiro do grupo que caiu, com 40% da vida. Vale também no meio da luta.',
julgamento:'Um pilar de luz cai sobre os inimigos. Enquanto eles sofrem, todo o grupo perto de você recebe um pouco de vida.',
santuario:'Um círculo de luz cura todo o grupo perto de você e continua curando por 6 segundos.',
avatar:'ULTIMATE. Você cresce, esmaga o chão e todos os inimigos em volta passam a atacar você. Enquanto durar, causa 40% mais dano e bloqueia 40% do que recebe.',
tempestade:'ULTIMATE. Você atira para o céu e dez ondas de flechas cobrem uma área enorme em volta do alvo.',
cataclismo:'ULTIMATE. Seis meteoros caem um atrás do outro sobre o alvo e tudo em volta.',
mil:'ULTIMATE. Você some e aparece em volta do alvo cortando doze vezes. Enquanto dura, nada acerta você.',
milagre:'ULTIMATE. Levanta todos os companheiros caídos, recupera quase toda a vida do grupo e deixa um escudo em cada um.',
dano:'Aumenta o dano de todos os seus ataques e habilidades.',crit:'Seus ataques têm mais chance de causar dano crítico.',vida:'Aumenta a sua vida máxima.',couraca:'Suas armaduras protegem mais.',mana:'Aumenta a sua mana máxima e faz ela voltar mais rápido.',passo_:'Você anda e corre mais rápido.'};
const PASS={dano:['Força Bruta','+4% de dano por nível','blade'],crit:['Precisão','+2% de chance crítica por nível','eye'],vida:['Vigor','+6% de vida por nível','heart'],couraca:['Couraça','+6% de defesa por nível','armor'],mana:['Sabedoria','+8% de mana e regeneração por nível','brain'],passo:['Passos Leves','+3% de velocidade por nível','boot']};
const RARE=[['Comum','#b9b4a8'],['Incomum','#63c264'],['Raro','#4e9df0'],['Épico','#b064ec'],['Lendário','#f2a33a']];
const SLOTS={elmo:['Elmo','helm'],peito:['Peitoral','chest'],braco:['Braçadeiras','bracer'],luvas:['Luvas','glove'],calca:['Calças','pants'],botas:['Botas','boots'],amuleto:['Amuleto','amulet'],anel1:['Anel 1','ring'],anel2:['Anel 2','ring'],arma:['Arma Principal','sword']};
const BAGMAX=192,BAGP=48;
const MATS={ferro:['Minério de Ferro','ore',6],erva:['Erva Curativa','herb',5],pele:['Pele de Lobo','fur',7],presa:['Presa de Javali','tusk',8],osso:['Osso Antigo','bone',11],cristal:['Lasca de Cristal','gem',22],coracao:['Coração de Pedra','core',60],escama:['Escama de Dragão','scale',120],refino:['Pedra de Refino','rstone',25],protecao:['Selo de Proteção','seal',150],essencia:['Essência Arcana','ess',35],pv:['Poção de Vida','potR',12],pm:['Poção de Mana','potB',12]};
const MOB={
lobo:{n:'Lobo Cinzento',m:'wolf',lv:[1,3],hp:1,dm:1,sp:5.6,rg:1.9,ag:9,xp:1,drop:'pele',h:1.1},
alfa:{n:'Lobo Alfa',m:'wolf',lv:[5,6],hp:2.4,dm:1.25,sp:6,rg:2.2,ag:11,xp:2.6,drop:'pele',s:1.32,mul:[.48,.46,.5],as:'lobo',el:1,h:1.5},
neve:{n:'Lobo da Neve',m:'wolf',lv:[14,17],hp:1.1,dm:1.1,sp:6.2,rg:2.1,ag:13,xp:1.15,drop:'pele',s:1.15,mul:[1.7,1.75,1.85],h:1.3},
anciao:{n:'Javali Ancião',m:'boar',lv:[6,8],hp:2.6,dm:1.25,sp:5.2,rg:2.3,ag:9,xp:2.6,drop:'presa',s:1.4,mul:[.7,.55,.5],as:'javali',el:1,h:1.5},
ogro:{n:'Ogro da Floresta',m:'troll',lv:[12,15],hp:1.7,dm:1.2,sp:3.9,rg:2.8,ag:12,xp:1.7,drop:'osso',s:1.22,mul:[.72,.95,.55],w:'club',st:'heavy',h:2.3},
javali:{n:'Javali Selvagem',m:'boar',lv:[3,5],hp:1.15,dm:1.05,sp:5.2,rg:1.9,ag:7,xp:1.05,drop:'presa',h:1.1},
goblin:{n:'Goblin Saqueador',m:'goblin',lv:[5,8],hp:1,dm:1,sp:4.8,rg:2,ag:13,xp:1.1,s:.78,w:'club',ws:.75,h:1.5},
xama:{n:'Goblin Xamã',as:'goblin',m:'goblin',lv:[7,9],hp:.85,dm:1.25,sp:4.2,rg:15,ag:16,xp:1.3,s:.82,w:'staff',mul:[.85,.8,1.25],cast:1,h:1.6},
afogado:{n:'Afogado do Pântano',m:'skelM',lv:[9,12],hp:1.1,dm:1.05,sp:3.6,rg:2.1,ag:12,xp:1.1,mul:[.55,.78,.6],drop:'osso',w:'rsword',h:1.9},
esqueleto:{n:'Guerreiro Esqueleto',m:'skeleton',lv:[10,14],hp:1.05,dm:1.1,sp:4.4,rg:2.3,ag:13,xp:1.15,drop:'osso',w:'rsword',sh:1,h:1.9},
golem:{n:'Golem de Cristal',m:'golem',lv:[15,17],hp:2.2,dm:1.4,sp:3.2,rg:3,ag:11,xp:2,s:1.35,mul:[.75,.95,1.3],drop:'cristal',st:'heavy',h:2.5},
troll:{n:'Troll da Montanha',m:'troll',lv:[18,22],hp:2,dm:1.35,sp:4,rg:3.4,ag:14,xp:2,s:1.55,w:'club',st:'heavy',h:2.9},
guardiao:{n:'Golem de Ferro, Guardião do Castelo',m:'golem',lv:[24,24],hp:14,dm:1.7,sp:3.4,rg:4.6,ag:17,xp:16,s:2.3,mul:[.62,.55,.5],drop:'coracao',st:'heavy',boss:1,h:4.4,rs:150},
dragao:{n:'Ignaroth, o Dragão Rubro',m:'dragon',lv:[28,28],hp:22,dm:1.8,sp:5,rg:15,ag:26,xp:30,s:1.15,drop:'escama',boss:1,fly:1,h:5,rs:240}};
const SPAWN=[['lobo',20,150,50,17],['alfa',8,196,26,2],['lobo',-60,82,30,8],['lobo',64,84,24,6],['lobo',-122,28,26,7],['lobo',6,222,34,7],
['javali',95,66,24,8],['javali',-120,-92,30,9],['javali',152,-34,24,7],['javali',172,78,28,8],['anciao',186,100,14,2],['javali',-150,62,24,5],
['goblin',-205,-62,23,13],['xama',-212,-58,14,4],['goblin',-165,-95,26,8],['goblin',-246,-128,24,8],['goblin',-186,-12,20,5],['goblin',-110,-190,30,7],
['afogado',222,206,62,20],['esqueleto',85,-128,26,17],['esqueleto',152,-186,20,8],['esqueleto',-75,-240,20,8],['ogro',238,-74,30,6],['ogro',262,40,40,7],
['golem',-298,-226,8,3],['golem',-262,-196,20,5],['neve',170,-206,32,10],['neve',96,-262,28,8],['troll',150,-300,44,9],['troll',186,-262,26,4],['esqueleto',330,-84,13,8],['guardiao',330,-80,1,1],['dragao',128,-368,2,1]];
const REG=[['Vila de Kaeldrim',0,0,60,'Zona segura'],['Ruínas de Kaeldrim',85,-126,44,'Nível 10 a 14'],['Fazenda do Moinho',140,18,50,'Nível 3 a 5'],['Campos do Sul',20,140,62,'Nível 1 a 3'],['Acampamento Goblin',-205,-62,40,'Nível 5 a 9'],['Lago de Prata',-240,185,100,'Pesque a vista'],['Cachoeira Azul',-30,-320,50,'Lugar tranquilo'],['Pântano Sombrio',228,215,100,'Nível 9 a 12'],['Gruta de Cristal',-298,-226,40,'Nível 15 a 17'],['Pico do Dragão',128,-366,42,'Nível 28'],['Montanha do Norte',140,-320,120,'Nível 18 a 22'],['Castelo de Ferro',330,-86,50,'Nível 24'],['Fazenda do Moinho',-112,-128,44,'Nível 3 a 5'],['Bosque dos Ogros',262,40,44,'Nível 12 a 15'],['Trilha Gelada',160,-215,42,'Nível 14 a 17']];
const regionAt=(x,z)=>{for(const r of REG)if(hyp(x-r[1],z-r[2])<r[3])return r;return[ZN.n,0,0,0,'Terras selvagens']};
const NPC=[
{id:'haldor',n:'Haldor',t:'Ferreiro',m:'smith',wR:'hammer',p:'smith',at:'smithy',lx:-.55,lz:.0,work:1,say:'Ferro bom, fogo alto e mão firme. É assim que se faz uma lâmina.',shop:'forja'},
{id:'tobias',n:'Tobias',t:'Mercador',m:'merchant',p:'merchant',x:-15.2,z:19,say:'Ah, um viajante! Tenho poções, armas e boas histórias. As histórias são de graça.',shop:'loja'},
{id:'rurik',n:'Capitão Rurik',t:'Guarda',m:'guard',wR:'sword',p:'',x:-8.5,z:38,say:'Mantenha a espada afiada lá fora. A paliçada só protege quem está dentro.'},
{id:'selene',n:'Irmã Selene',t:'Curandeira',m:'healerF',p:'',x:21,z:-15.5,say:'Que a luz feche suas feridas. Sente-se um pouco.',shop:'cura'},
{id:'bento',n:'Bento',t:'Fazendeiro',m:'farmer',p:'',x:96,z:22,say:'O trigo está bonito este ano. Pena que os javalis também acham.'},
{id:'nilo',n:'Nilo',t:'Tratador de Montarias',m:'farmer',p:'',x:-22,z:57,say:'Bicho bem cuidado leva a gente até o fim do mundo. A partir do nível 30 eu confio um a você, e ele vai evoluindo junto: cavalo, cavalo de guerra, lobo gigante, fênix, pégaso, quimera e, no fim, um dragão.',shop:'estabulo'}];
const GUARDS=[[-16,47.5,0],[-57,-4,-1.6],[40,-38,2.3],[58,0,1.5]];
const VILL=['farmer','healer','merchant','farmer','farmer','healer'];
const QUEST=[
{id:'lamina',n:'Forjar a Primeira Lâmina',g:'haldor',lv:1,k:'mat',t:'ferro',q:4,o:'Colete Minério de Ferro',w:[70,-70],xp:90,au:40,rw:'arma',tx:'Você chegou na hora certa. Preciso de 4 minérios de ferro para forjar a sua primeira arma. Procure as pedras com veios brilhantes perto da estrada das ruínas, a nordeste.',fim:'Belo ferro! Aguarde um instante... Pronto. Sua primeira lâmina de verdade.'},
{id:'lobos',n:'Lobos nos Campos',g:'rurik',lv:1,k:'kill',t:'lobo',q:6,o:'Derrote Lobos Cinzentos',w:[20,150],xp:160,au:60,rw:'peito',tx:'Os lobos desceram para os Campos do Sul e estão atacando as ovelhas. Saia pelo portão sul e acabe com 6 deles.',fim:'As ovelhas agradecem, e eu também. Leve esta armadura.'},
{id:'refino',n:'O Fio da Lâmina',g:'haldor',lv:2,k:'ref',t:'',q:3,o:'Refine um equipamento até +3 na forja',w:[0,0],xp:220,au:80,rw:'luvas',tx:'Uma arma só fica boa de verdade depois de refinada. Abra a minha forja, escolha um equipamento e suba ele até +3. Os primeiros níveis nunca falham.',fim:'Sentiu a diferença? Do +6 em diante a coisa fica arriscada, então guarde Selos de Proteção.'},
{id:'javalis',n:'Praga no Trigal',g:'bento',lv:3,k:'kill',t:'javali',q:5,o:'Derrote Javalis Selvagens',w:[95,66],xp:300,au:90,rw:'botas',tx:'Os javalis estão comendo a minha colheita! Espante 5 deles, por favor. Eles andam em volta da fazenda.',fim:'Meu trigo está salvo! Fique com estas botas, eram do meu avô.'},
{id:'goblins',n:'Fumaça no Oeste',g:'rurik',lv:5,k:'kill',t:'goblin',q:8,o:'Derrote Goblins Saqueadores',w:[-205,-62],xp:620,au:160,rw:'arma',tx:'Vimos fogueiras além da ponte oeste. Goblins montaram acampamento. Derrote 8 antes que eles ataquem a vila.',fim:'O acampamento está em silêncio. Excelente trabalho, soldado.'},
{id:'pantano',n:'Vozes no Pântano',g:'selene',lv:9,k:'kill',t:'afogado',q:8,o:'Derrote Afogados do Pântano',w:[222,206],xp:1150,au:220,rw:'amuleto',tx:'Os mortos do Pântano Sombrio não descansam. Dê paz a 8 deles. Siga a estrada da fazenda para o sudeste.',fim:'Sinto o silêncio voltar às águas. Use este amuleto.'},
{id:'ruinas',n:'Purificar as Ruínas',g:'rurik',lv:10,k:'kill',t:'esqueleto',q:10,o:'Derrote Guerreiros Esqueleto',w:[85,-126],xp:1700,au:300,rw:'elmo',tx:'A antiga fortaleza no morro está tomada por esqueletos. Purifique as Ruínas de Kaeldrim: 10 guerreiros devem cair.',fim:'A bandeira de Kaeldrim pode voltar ao morro. Você é um herói!'},
{id:'cristal',n:'O Coração da Gruta',g:'selene',lv:14,k:'kill',t:'golem',q:3,o:'Derrote Golens de Cristal',w:[-298,-226],xp:2600,au:420,rw:'anel1',tx:'Na Gruta de Cristal, a noroeste, golens despertaram. Derrote 3 para que eu possa estudar os cristais.',fim:'Que brilho... Este anel guarda um pouco dele.'},
{id:'trolls',n:'Gigantes da Montanha',g:'rurik',lv:18,k:'kill',t:'troll',q:5,o:'Derrote Trolls da Montanha',w:[150,-300],xp:4600,au:600,rw:'arma',tx:'Trolls fecharam a passagem da Montanha do Norte. Derrote 5 e abra o caminho.',fim:'Nem acredito que você voltou inteiro. Esta arma é digna de você.'},
{id:'castelo',n:'O Guardião do Castelo',g:'haldor',lv:22,k:'kill',t:'guardiao',q:1,o:'Derrote o Golem de Ferro',w:[330,-80],xp:9000,au:1200,rw:'peito',tx:'Meu avô forjou o guardião do Castelo de Ferro. Agora ele ataca qualquer um. Só você pode pará-lo. Chame amigos, se puder.',fim:'Descanse em paz, velha máquina. Fiz isto com o ferro dela.'},
{id:'dragao',n:'Asas de Fogo',g:'rurik',lv:26,k:'kill',t:'dragao',q:1,o:'Derrote Ignaroth, o Dragão Rubro',w:[128,-366],xp:20000,au:4000,rw:'arma',tx:'Ignaroth pousou no Pico do Dragão. Se ele descer, Kaeldrim vira cinzas. Esta é a última batalha.',fim:'Canções serão escritas sobre este dia. Kaeldrim está a salvo, graças a você!'}];
const xpNext=l=>Math.round(45*Math.pow(l,1.62)+45);
const ITN={arma:{guerreiro:['Espada','sword'],arqueiro:['Arco','bow'],mago:['Cajado','staff'],assassino:['Adagas','daggers'],curandeiro:['Cetro','staff']},elmo:['Elmo','helm'],peito:['Peitoral','chest'],braco:['Braçadeiras','bracer'],luvas:['Luvas','glove'],calca:['Calças','pants'],botas:['Botas','boots'],amuleto:['Amuleto','amulet'],anel1:['Anel','ring']};
const ADJ=[['de Couro','Simples','de Treino'],['de Ferro','da Vila','do Caçador'],['de Aço Temperado','do Vale','da Sentinela'],['do Guardião','das Ruínas','do Crepúsculo'],['de Ignaroth','dos Reis Antigos','da Aurora']];
let IID=Date.now()%1e9;
// fj = forge bonus (0.15 to 0.30): stronger base, one more attribute, better rolls
const DFK={peito:1.5,elmo:1,calca:1.1,botas:.7,braco:.7,luvas:.6};
function mkItem(slot,lv,r,cls,fj=0){const R=Math.random;if(slot==='anel2')slot='anel1';const b=slot==='arma'?ITN.arma[cls]:ITN[slot];const q=(r===5?2.7:1+r*.22)*(1+fj);const it={u:++IID,s:slot,r,lv,ic:b[1],n:b[0]+' '+ADJ[r][R()*3|0],up:0};if(slot==='arma'){it.c=cls;it.d=[Math.round((6+lv*2.9)*q),Math.round((9+lv*3.7)*q)]}else if(slot!=='amuleto'&&slot!=='anel1')it.df=Math.round((2+lv*DFK[slot])*q);
const my=r===5,n=my?6:(slot==='amuleto'||slot==='anel1'?1+r:r)+(fj?1:0);if(fj){const b=1+r*.22;if(it.d)it.d=[Math.max(it.d[0],Math.round((6+lv*2.9)*b)+1),Math.max(it.d[1],Math.round((9+lv*3.7)*b)+1)];if(it.df)it.df=Math.max(it.df,Math.round((2+lv*DFK[slot])*b)+1)}const K=['for','agi','vig','int'];const mk=CLS[cls].sec&&R()<.45?CLS[cls].sec:CLS[cls].main;for(let i=0;i<n;i++){const k=my&&i<3?CLS[cls].main:R()<.5?mk:R()<.6?'vig':K[R()*4|0];it.at=it.at||{};it.at[k]=(it.at[k]||0)+Math.max(1,(fj||my?Math.ceil:Math.round)((1+lv*.35)*(my?1.6+R()*.6:fj?(1+R()*.3)*(1+fj):.7+R()*.6)))}if(my){it.m2=1;it.cr=12}else if(fj){it.fj=fj;if(r>=1)it.cr=3+r}else if(r>=2&&R()<.5)it.cr=2+r;return it}
const itemVal=i=>Math.round((8+i.lv*5)*(1+i.r*1.1)*(1+(i.up||0)*.3));
const rollR=(b=0)=>{const x=Math.random()-b;return x<.02?4:x<.08?3:x<.24?2:x<.55?1:0};
const AN={for:'Força',agi:'Agilidade',vig:'Vigor',int:'Inteligência'};
const SKINS=['#ffe3cf','#ffffff','#f3d3bb','#e6bd9f','#d3a27f','#b98362','#99674a','#7a4f39','#5d3a2a','#8fa58a'],HAIRS=['#ffffff','#3a2f2c','#c98f55','#ffd98a','#e06a3a','#8d8d95','#f4f4f8','#5b3a7a'],CAPES=['#a3231c','#2b4a86','#2f6b3a','#5b2f78','#2e2c2b','#c9a24a','#d8d4c8','#7a4a26'];
const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
const RACE={humano:{n:'Humano',h:1,b:1,d:'Equilibrado. +1 no atributo da classe e +1 de Vigor.'},elfo:{n:'Elfo',h:1.07,b:.9,d:'Alto, magro e de orelhas pontudas. +2 de Agilidade.'},anao:{n:'Anão',h:.78,b:1.28,d:'Baixo, forte e barbudo. +2 de Vigor.'}};

// o Alado usa as mesmas tabelas do guerreiro
STY.alado=STY.guerreiro;ITN.arma.alado=ITN.arma.guerreiro;

// habilidades próprias do Alado: tema de luz e asas (o efeito de jogo segue o do guerreiro)
const ALA={devastador:['a_lanca','Lâmina Celeste','Um corte de luz com dano alto em um inimigo.'],postura:['a_manto','Manto de Asas','As asas se fecham em volta de você e reduzem o dano recebido por alguns segundos.'],investida:['a_rasante','Voo Rasante','Você avança voando até o alvo e o deixa atordoado.'],giro:['a_penas','Redemoinho de Penas','Um giro de asas e espada que acerta todos os inimigos próximos.'],grito:['a_chamado','Chamado Celestial','Sua luz aumenta o dano dos seus ataques e atrai os monstros próximos.'],terremoto:['a_queda','Queda Divina','Você mergulha no chão e a onda de luz fere e atordoa tudo em volta.'],avatar:['a_serafim','Forma de Serafim','Você assume a forma celestial, cresce e puxa todos os inimigos.']};
{const SKTABS=[SK,SKD];
CLS.alado.sk=CLS.guerreiro.sk.map(id=>{const a=ALA[id];if(!a)return id;const[n,nm,ds]=a;for(const t of SKTABS){if(t[id]===undefined)continue;t[n]=Array.isArray(t[id])&&typeof t[id][0]==='string'&&t[id].length>4?[nm,ds,...t[id].slice(2)]:typeof t[id]==='string'?ds:t[id]}SKA[n]=SKA[id];return n})}

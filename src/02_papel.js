/* ===== Fase 2: estoque de papel ===== */
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,nm=()=>E.nome?', '+E.nome.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'):'';
const cena3=f=>cine={t0:tempo,f:calmo?()=>f(3):f};
const TOMA={
 marta:()=>[[-14.9,1.62,21.3],[-12.5,1.38,18.9]],
 giro:t=>{const a=PI+t*2*PI/18;return[[AX[2],6.7,-2],[AX[2]+sin(a)*10,1.9,-2+cos(a)*10]]},
 rua:t=>{const k=clamp(t/11,0,1),u=k*k*(3-2*k),z=lerp(9.4,4.4,u);return[[X0+1.1,2.5,z],[X0-1.5+.5*sin(t*.5),1.2,z-6]]},
 fora:t=>{const k=clamp(t/12,0,1),u=k*k*(3-2*k);return[[lerp(-5,-15.4,u),lerp(4.2,3.2,u),lerp(15.6,18.4,u)],[lerp(2.5,-16.4,u),.5,lerp(27,24.6,u)]]}};
async function f0(){fase(0);limpa();avaOn=1;Object.assign(P,{x:-14.6,z:17.7,h:PI/2});mpos=[-12.5,18.9];npcs={davi:{x:DAVI[0],z:DAVI[1],h:0,a:0,v:0}};meta('');
 cena3(TOMA.marta);await diz('marta',`Oi${nm()}! Dormiu bem? Hoje é o seu <b>primeiro inventário</b>, e você vem comigo.`);
 cena3(TOMA.giro);await diz('marta',`É <b>este estoque</b> que nós vamos contar hoje${nm()}. É o galpão de papel: bobinas de um lado, pallets do outro, tudo dividido em ruas.`);
 cena3(TOMA.rua);await diz('marta','A nossa parte é a <b>rua 1</b>. As bobinas ficam empilhadas, e cada vaga tem um endereço pintado no chão.');
 cena3(TOMA.fora);await diz('marta','Aqui fora é a <b>expedição</b>. Por aqui saem as carretas, e aqui fica o que estraga, na área de <b>avaria</b>. Guarde isso: quando algo não bate, a resposta costuma estar por perto.');
 cena3(TOMA.marta);await decide('base','marta',`Antes de iniciarmos a contagem${nm()}, o que nós temos que fazer <b>primeiro</b>?`,[
  ['Começar a bipar a rua 1',0,'Você conta tudo e, no fim, não tem com o que comparar. Se alguma bobina saiu no meio, ninguém sabe como estava o estoque no começo.'],
  ['Extrair a base inicial',1,'Isso! A base é a <b>foto do sistema</b> na hora em que o inventário começa. É com ela que a gente compara o que contou.'],
  ['Pedir para arrumarem o saldo no sistema',0,'Mexer no saldo antes de contar esconde a diferença que a gente veio procurar.'],
  ['Mudar as bobinas de lugar para facilitar',0,'Com as bobinas fora do endereço, nada mais bate com o sistema. Mover material durante o inventário só com aval e registro.']]);
 cine=null;camE=null}

/* ===== Fase 2: extrair a base no computador =====
   Para mudar uma transação: t código, n título, p campos [rótulo, valor certo, exemplo], l tem layout, c colunas, r linhas */
const CENTRO='1101',LAY='/INVENTÁRIO',CX='▇▇▇';
const VINDO=[['B-1987','2050',1],['B-2012','2310',1],['B-1904','2050',32],['B-2031','2310',1]];
const TRANS=[
 {t:'MB52',n:'Lista de estoques em depósito',s:'estoque por centro, depósito e lote',p:[['Material'],['Centro',CENTRO],['Depósito'],['Lote'],['Tipo de material'],['Grupo de mercadorias']],k:['Exibir estoques negativos','Exibir lotes','Não exibir linhas de estoque zerado'],l:1,c:['Material','Centro','Dep.','Lote','Livre'],r:[['Cuchê 115 g',CENTRO,'PA01','B-2040',CX],['Cuchê 115 g',CENTRO,'PA01','B-2042',CX],['Alvura 75 g',CENTRO,'PA01','B-2043',CX],['Alvura 75 g',CENTRO,'PA01','B-2044',CX],['Cuchê 115 g',CENTRO,'PA01','B-2045',CX]],
  a:'Esta é a principal: mostra o estoque por centro, depósito e lote. No SAP, cada tela tem um código. Digite <b>MB52</b> no campo de cima e toque em <b>OK</b>.',b:`Agora os filtros. O nosso <b>Centro</b> é o <b>${CENTRO}</b>. No layout, escreva <b>${LAY}</b>, que já traz as colunas certas. O resto fica vazio.`,d:'Saiu! A coluna de saldo está <b>coberta de propósito</b>: quem vai contar não vê a quantidade. Toque em OK para exportar.'},
 {t:'LX02',n:'Lista de estoques por posição',s:'em que posição está cada lote',p:[['Nº do depósito','S01'],['Tipo de depósito'],['Posição no depósito'],['Material'],['Centro',CENTRO]],l:0,c:['Tipo','Posição','Lote','Livre'],r:[['BOB','0101','B-2040',CX],['BOB','0101','B-2042',CX],['BOB','0101','B-2043',CX],['BOB','0103','B-2044',CX],['BOB','0103','B-2045',CX]],
  a:'Próxima: <b>LX02</b>. Ela mostra em que <b>posição</b> do armazém está cada lote. É o mapa da nossa contagem.',b:`O centro <b>${CENTRO}</b> já veio preenchido. Aqui entra também o número do depósito, <b>S01</b>. Confira e dê OK.`,d:'Olhe a coluna Posição: são os mesmos endereços pintados no chão da rua 1. Dê OK para exportar.'},
 {t:'ZMM109',n:'Relatório de estoque Suzano',s:'relatório próprio da Suzano',p:[['Centro',CENTRO],['Depósito'],['Material']],l:1,c:['Centro','Lote','Material','Livre'],r:[[CENTRO,'B-2040','Cuchê 115 g',CX],[CENTRO,'B-2042','Cuchê 115 g',CX],[CENTRO,'B-2043','Alvura 75 g',CX],[CENTRO,'B-2044','Alvura 75 g',CX]],
  a:'Agora a <b>ZMM109</b>. O código começa com Z porque é um relatório feito para a Suzano, não é do SAP padrão.',b:'Mesmo caminho da MB52: <b>centro</b> e <b>layout</b>, já preenchidos. Confira e dê OK.',d:'Mais uma base na mão. Dê OK para exportar.'},
 {t:'MB5T',n:'Estoque em trânsito',s:'o que está vindo para cá',p:[['Material'],['Centro',CENTRO],['Centro fornecedor'],['Grupo de mercadorias']],l:0,c:['Lote','De','Para','Saiu'],r:VINDO.map(v=>[v[0],v[1],CENTRO,`há ${v[2]} dia${v[2]>1?'s':''}`]),
  a:'Última: <b>MB5T</b>, o estoque <b>em trânsito</b>. É o que já saiu de outro centro e ainda não chegou aqui.',b:`Queremos o que está vindo para o nosso centro, <b>${CENTRO}</b>. Já está preenchido: confira e dê OK.`,d:'Estas bobinas estão <b>vindo para cá</b>. Ainda não têm endereço no galpão, então não entram na contagem. No fim, a gente valida uma por uma. Dê OK para exportar.'}];
const dicaPC=t=>{$('pd').innerHTML=t;$('pdi').src=FOTOS.marta},stat=(t,k='')=>{$('sts').textContent=t;$('sts').className=k};
const pcOn=v=>{$('pc').hidden=!v;document.body.classList.toggle('pcv',!!v);st=v?'pc':'joga';if(v)$('tela').scrollTop=0};
/* teclado do celular aberto: a tela do PC ocupa só o que sobrou */
{const V=window.visualViewport;V&&V.addEventListener('resize',()=>{const k=innerHeight-V.height>140;$('pc').style.bottom=k?innerHeight-V.height-V.offsetTop+'px':'';document.body.classList.toggle('kb',k);const a=document.activeElement;if(k&&a?.closest?.('#tela'))a.scrollIntoView({block:'center'})})}
$('okb').onpointerdown=e=>e.preventDefault();$('cf').onsubmit=e=>e.preventDefault();
const bases=i=>`<h3>Base inicial do inventário</h3><ul class="bs">${TRANS.map((q,k)=>`<li class="${k<i?'ok':k===i?'on':''}"><b>${q.t}</b><span>${q.s}</span><i>${k<i?'extraída':k===i?'agora':''}</i></li>`).join('')}</ul>`;
/* um botão OK só, sempre no mesmo lugar: abre, avança de campo, gera e exporta. Enter faz o mesmo */
let okEm=0;const okPC=(t,f)=>{const b=$('okb');b.hidden=!f;b.textContent=t;okEm=performance.now();b.onclick=f?()=>{if(performance.now()-okEm>180)f()}:null},
 foca=e=>{e.focus({preventScroll:true});e.scrollIntoView({block:'center'})};
async function extrai(i){const q=TRANS[i],C=$('cmd'),pronto=i>0;
 // 1: código da transação. Da segunda em diante já vem digitado
 C.value=pronto?q.t:'';C.disabled=false;$('ptt').textContent='Menu inicial';$('tela').innerHTML=bases(i);$('tela').scrollTop=0;stat(pronto?`${q.t}: toque em OK para abrir`:`Digite ${q.t} e toque em OK`);dicaPC(q.a);$('aju').hidden=pronto;$('aju').onclick=()=>{C.value=q.t;stat('Agora toque em OK')};
 await viva(ok=>{okPC('OK',()=>{const v=C.value.trim().toUpperCase().replace(/^\/[NO]/,'');if(v===q.t){sfx('fala');ok()}else{sfx('nada');stat(v?`A transação ${v.slice(0,12)} não é a da vez. Digite ${q.t}`:`Digite ${q.t}`,'er');foca(C)}});pronto?$('okb').focus():toque||C.focus()});
 // 2: tela de seleção
 C.disabled=true;$('ptt').textContent=q.n;dicaPC(q.b);
 const cp=(r,k,v)=>`<label for="${k}"><span>${r}</span><input id="${k}" ${v?`data-v="${v}"`:''} ${pronto&&v?`value="${v}" class="pre"`:''} enterkeyhint="go" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="14"></label>`;
 $('tela').innerHTML=`<form id="sf"><fieldset><legend>Seleção</legend>${q.p.map((p,k)=>cp(p[0],'p'+k,p[1])).join('')}</fieldset>${q.k?`<fieldset class="ck"><legend>Opções</legend>${q.k.map((t,k)=>`<label for="k${k}"><input type="checkbox" id="k${k}" ${k?'checked':''}><span>${t}</span></label>`).join('')}</fieldset>`:''}${q.l?`<fieldset><legend>Exibição</legend>${cp('Layout','lay',LAY)}</fieldset>`:''}</form>`;$('tela').scrollTop=0;$('sf').onsubmit=e=>e.preventDefault();
 const I=[...$('sf').querySelectorAll('input:not([type=checkbox])')],R=I.filter(e=>e.dataset.v),nome=e=>e.previousElementSibling.textContent,n=v=>v.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let vez=null;
 const pede=e=>{vez=e;I.forEach(x=>x.classList.remove('er','vez'));e.classList.add('vez');foca(e);stat(`${nome(e)}: digite ${e.dataset.v} e toque em OK`)};
 $('aju').onclick=()=>{I.forEach(e=>{e.value=e.dataset.v||'';e.classList.remove('er','vez')});stat('Tudo preenchido: toque em OK','bo')};
 await viva(ok=>{okPC('OK',()=>{const r=R.find(e=>n(e.value)!==n(e.dataset.v));
   if(r&&r!==vez&&!r.value.trim()){sfx('fala');return pede(r)}
   const x=r||I.find(e=>!e.dataset.v&&e.value.trim());if(!x){sfx('fala');return ok()}
   sfx('nada');vez=x;I.forEach(e=>e.classList.remove('er','vez'));x.classList.add('er');foca(x);stat(!x.dataset.v?`Deixe ${nome(x)} vazio para trazer tudo`:x.value.trim()?`${nome(x)}: confira o valor, o certo é ${x.dataset.v}`:`Preencha o campo ${nome(x)}: ${x.dataset.v}`,'er')});
  if(pronto){stat(`${R.map(e=>nome(e)+': '+e.dataset.v).join(' · ')}. Confira e toque em OK`,'bo');$('okb').focus()}else pede(R[0])});
 // 3: relatório
 document.activeElement?.blur?.();okPC('OK',null);$('aju').hidden=true;$('tela').innerHTML='<p class="gera">Gerando relatório…</p>';stat('Processando');await espera(calmo?.1:.45);
 $('tela').innerHTML=`<div class="alv"><table><thead><tr>${q.c.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${q.r.map(l=>`<tr>${l.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;$('tela').scrollTop=0;stat('Relatório gerado: toque em OK para exportar','bo');dicaPC(q.d);sfx('ok');
 await viva(ok=>{okPC('OK, exportar',()=>{sfx('bip');ok()});$('okb').focus()})}
async function f1(){fase(1);limpa();avaOn=1;if(P.z<ZP)Object.assign(P,{x:-14.6,z:17.7,h:PI/2});mpos=[-13.6,17];npcs={davi:{x:DAVI[0],z:DAVI[1],h:0,a:0,v:0}};camA=PI;camE=null;
 meta('Vá até o computador','Siga as setas no chão');let vai=0;pend.push({id:'pc',x:MESA[0],z:MESA[1]+.9,r:2.1,b:'Usar',y:2.2,dica:()=>1,f:()=>vai=1});await ate(()=>vai);
 pcOn(1);$('cf').hidden=false;for(let i=0;i<4;i++)await extrai(i);
 $('ptt').textContent='Menu inicial';$('cmd').value='';$('tela').innerHTML=bases(4);$('tela').scrollTop=0;stat('4 bases extraídas às 10:00','bo');sfx('win');dicaPC('Base completa! Foto tirada às <b>10:00</b>. O que se mexer depois disso vai precisar de explicação.');
 await viva(ok=>{okPC('Fechar',ok);$('okb').focus()});okPC('OK',null);pcOn(0);
 await diz('marta','Agora sim, podemos contar. Vamos para a rua 1.'+regra('Sem a base inicial, não existe com o que comparar. Ela é sempre o primeiro passo.'),['Vamos lá'])}

/* cruzamento da base com os bips: o jogador marca os lotes que não foram bipados */
async function cruza(){pcOn(1);okPC('OK',null);$('cf').hidden=true;$('aju').hidden=true;$('ptt').textContent='Conciliação: base × contagem';dicaPC('Cada linha é um lote da base. Compare com os bips e <b>toque nos lotes que ninguém bipou</b>.');
 const L=Array.from({length:SISTEMA+1},(_,i)=>'B-'+(2040+i)).filter(l=>l!=='B-2041');let n=0;$('tela').innerHTML=`<div class="cz">${L.map(l=>`<button data-l="${l}"><b>${l}</b><span class="${LOTES.includes(l)?'no':''}">${LOTES.includes(l)?'sem bip':'bipado'}</span></button>`).join('')}</div>`;$('tela').scrollTop=0;stat('0 de 2 encontrados');
 await viva(ok=>$('tela').querySelectorAll('.cz button').forEach(b=>b.onclick=()=>{if(b.className)return;if(!LOTES.includes(b.dataset.l)){sfx('nada');return stat(`${b.dataset.l} foi bipado: está no galpão`,'er')}b.className='ma';n++;sfx('bip');stat(`${n} de 2 encontrados`,n===2?'bo':'');if(n===2)ok()}));
 await espera(.7);pcOn(0)}

/* ===== Fase 3: contagem sem visão sistêmica ===== */
async function f2(){fase(2);limpa();monta();semOp=0;mpos=null;await escuro(()=>{Object.assign(P,{x:-19.8,z:15.8,h:-2.4});mpos=[-29.6,8.3];cine={t0:tempo,anda:1,f:()=>{const q=Mt||P,x=(P.x+q.x)/2,z=(P.z+q.z)/2;return[[x+1.5,1.55,z-3.9],[x,1.15,z]]}}});Mt={x:-21.6,z:14.9,h:-2.3};P.auto=[-26.6,9];meta('Rua 1','Você e a analista entram no galpão');await ate(()=>!P.auto);camA=PI;cine=null;camE=null;
 await diz('marta','Esta é a rua 1. Quantas bobinas a base diz que tem aqui? <b>Não vou te contar.</b>'+regra('Contagem sem visão sistêmica: quem conta não vê o saldo, para não contar “até bater”.'),['Faz sentido']);
 await diz('marta','Chegue perto das bobinas e segure <b>Bipar</b>. Cada bip lê uma. Olhe bem os vãos: às vezes tem bobina atrás de outra. Quando achar que acabou, toque em <b>Encerrar contagem</b>.',['Começar']);
 meta('Bipe as bobinas da rua 1','Confira os dois lados');conta=1;$('col').hidden=false;$('enc').hidden=false;pinta();
 let ev=0,fim=0;$('enc').onclick=()=>{if(st==='joga'&&conta)fim=1};
 for(;;){await ate(()=>st==='joga'&&(fim||!ev&&lidas()>=9));
  if(!ev&&lidas()>=9||!ev){ev=1;const f=fim;await operador2();fim=f;continue}
  fim=0;const i=await diz('marta',`Você leu <b>${lidas()} bobina${lidas()===1?'':'s'}</b>. Posso encerrar?`,['Encerrar','Vou olhar de novo']);if(!i)break}
 conta=0;$('col').hidden=$('enc').hidden=true;E.n=lidas();E.falt=[...new Set(bobs.filter(b=>!b.lido).map(b=>b.pos+(b.k==='atras'?' (atrás de outra)':'')))];grava();await reconta()}
async function operador2(){const o=bobs.find(b=>b.k==='op');emp={x:X0+1.1,z:8.6,h:PI,c:null};npcs.oper={x:X0-.5,z:6.9,h:PI,fixo:PI+.42};bate();cine={e:[X0-1.75,1.6,4.1],t:[X0-.1,1.22,7.1]};
 await decide('mov','oper',`Preciso tirar a bobina da posição <b>${o.pos}</b>. Tem uma carreta esperando na doca. Posso?`,[
  ['Pode ir, depois a gente vê',0,'A bobina some da rua no meio da contagem. No fim falta uma, e ninguém lembra por quê.','marta'],
  ['Pode, se me mostrar a nota',0,'A nota explica a saída depois, mas a rua muda enquanto a gente conta, e a contagem perde o valor. Só em urgência, com aval do responsável e registro. E aqui a carreta pode esperar.','marta'],
  ['Não. Esta rua está em inventário',1,'Tá certo! Aviso a doca que a carreta espera vocês terminarem.'+regra('Durante a contagem, o estoque fica parado. Ninguém tira nem coloca material na rua.')]]);
 await escuro(()=>{emp=null;npcs={};cine=null})}
const lidas=()=>bobs.filter(b=>b.lido).length;

/* ===== Segunda parte da contagem: a outra pessoa da dupla conta de novo ===== */
/* para em cada pilha, vira, aponta e bipa bobina por bobina; para a de trás, entra no vão */
async function contaAnalista(){const G=new Map();for(const b of bobs){const c=b.x+'|'+b.z;G.has(c)?G.get(c).push(b):G.set(c,[b])}
 const par=[...G.values()].map(v=>{const b=v[0],a=b.k==='atras';return{v,x:a?b.x-b.f*.75:X0+b.f*.7,z:a?b.z-1.42:b.z,o:-b.z+(a?.6:0)}}).sort((a,b)=>a.o-b.o);
 let sai=0,sx=0,E0=null;mpos=[X0,6];Mt={x:X0,z:6.4,h:PI,v:2.6,bipa:1};
 cine={t0:tempo,anda:1,furo:1,f:()=>{const m=Mt||{x:X0,z:6},l=Mt?.mira?sign(Mt.mira.x-m.x):0;sx=damp(sx,l,2.2,qdt);const e=[clamp(m.x-sx*1.5,X0-2.7,X0+2.7),2.05,min(m.z+2.9,9.4)],t=[m.x+sx*.85,1.2,m.z-.5+abs(sx)*.4];E0=E0?E0.map((q,i)=>damp(q,[...e,...t][i],4.5,qdt)):[...e,...t];return[E0.slice(0,3),E0.slice(3)]}};
 const B=$('enc'),t0=B.textContent;B.textContent='Pular';B.hidden=false;B.onclick=()=>sai=1;$('col').hidden=false;$('cp').textContent='Analista';$('cn').textContent=0;let n=0;
 const le1=(b,som)=>{b.lido=1;b.a=Math.atan2(Mt.x-b.x,Mt.z-b.z);$('cn').textContent=++n;if(som){luzM={b,t:.34};sfx('bip')}};
 for(const p of par){if(sai)break;mpos=[p.x,p.z];Mt.mira=null;await ate(()=>sai||hypot(Mt.x-p.x,Mt.z-p.z)<.14);if(sai)break;Mt.mira=p.v[0];await ate(()=>sai||abs(wrap(Math.atan2(Mt.mira.x-Mt.x,Mt.mira.z-Mt.z)-Mt.h))<.14);await espera(.12);
  for(const b of p.v){if(sai)break;Mt.mira=b;le1(b,1);await espera(.36)}
  if(p.v[0].k==='atras'&&!sai){Mt.mira=null;mpos=[X0+1.5,p.z];await ate(()=>sai||abs(Mt.x-mpos[0])<.2)}}
 for(const b of bobs)if(!b.lido)le1(b,0);if(!sai)await espera(.5);luzM=null;Mt.mira=null;B.hidden=$('col').hidden=true;B.textContent=t0}
async function reconta(){limpa();await escuro(()=>{Object.assign(P,{x:X0-.9,z:10.2,h:PI});camA=PI;camE=null});meta('Segunda contagem','Agora é a vez da analista');
 await diz('marta',`Guarde o seu número: <b>${E.n} bobina${E.n===1?'':'s'}</b>. Não me conte! Nós somos a <b>dupla</b> deste inventário, e agora sou eu que conto a rua inteira.`);
 for(const b of bobs){b.lido=0;b.a=undefined}await contaAnalista();
 await escuro(()=>{cine=null;mpos=null;camE=null});
 if(E.n===FISICO)await diz('marta',`Eu também contei <b>${FISICO}</b>. As duas contagens da dupla bateram: resultado confirmado.`);
 else await diz('marta',`Eu contei <b>${FISICO}</b>, e você, ${E.n}. Não bateu, então voltamos juntos e conferimos: são ${FISICO}.${E.falt.length?`<br>Você deixou passar bobina em: ${E.falt.slice(0,4).join(', ')}${E.falt.length>4?' e outras':''}.`:''}`);
 E.dec.cont=E.n===FISICO?1:0;
 await diz('marta','Por isso ninguém fecha inventário com uma contagem só.'+regra('A dupla faz duas contagens separadas. Se os números não baterem, reconta até bater.'));}

/* ===== Fase 4: conciliar com o sistema ===== */
const fichas=e=>$('fic').innerHTML=LOTES.map((l,i)=>`<li class="${e[i]?'ok':''}"><b>${l}</b><span>${e[i]||'sem pista'}</span></li>`).join('');
const naMesa=()=>escuro(()=>{Object.assign(P,{x:-11.6,z:17.6,h:PI});camA=PI;camE=null});
async function f3(){fase(3);limpa();const e=['',''];avaOn=1;mpos=[-13.6,17];npcs={davi:{x:DAVI[0],z:DAVI[1],h:-PI/2,a:0,v:0},oper:{x:OPER[0]-1.5,z:OPER[1]-1,h:PI}};emp={x:OPER[0],z:OPER[1],h:PI*.8,c:null};await naMesa();meta('Conciliação','Base do sistema × contagem');
 await diz('marta','Contagem confirmada. <b>Agora sim</b> a gente abre a base das 10:00 e compara, lote por lote.',['Abrir a base']);await cruza();
 sfx('tam');await diz('sis',`<div class="vs"><div><b>${FISICO}</b><span>no galpão</span></div><div><b>${SISTEMA}</b><span>no sistema</span></div></div><p class="dif">Faltam 2 bobinas</p>`,['E agora?']);
 await decide('atalho','marta',`O sistema diz ${SISTEMA} e nós achamos ${FISICO}. O que você faz?`,[
  [`Ajusto o sistema para ${FISICO} e encerro`,0,'Dias depois, descobrem que uma das bobinas tinha saído com nota. Ela foi baixada duas vezes, o balanço ficou errado, e ninguém sabe explicar a diferença.'],
  ['Peço o bloqueio da diferença e investigo',1,'Isso. A equipe do estoque bloqueia as 2 no sistema, para ninguém vender o que não achamos. Agora é trabalho de detetive.'+regra('Diferença negativa fica bloqueada até a apuração terminar e o ajuste ser aprovado.')]]);
 await diz('sis','<h3>O que o sistema mostra</h3><table><tr><td>B-2057</td><td>MB51: saída com nota fiscal<br>hoje, 10:12</td></tr><tr><td>B-2063</td><td>MB51: nenhum movimento<br>há 41 dias</td></tr></table>',['Entendi']);
 await diz('marta','O sistema dá a pista, mas a gente confirma no mundo real. Fale com o <b>operador</b> e com o <b>controlador de estoque</b>.',['Investigar']);
 fichas(e);$('fic').hidden=false;let dv=0;meta('Procure as pistas na expedição','0 de 2 explicadas');
 const add=(id,x,z,r,b,y,f,s)=>pend.push({id,x,z,r,b,y,dica:s,fica:1,f}),poe=(i,t)=>{if(!e[i])sfx('ok');e[i]=t;fichas(e);meta('Procure as pistas na expedição',`${e.filter(Boolean).length} de 2 explicadas`)};
 add('oper',OPER[0]-1.5,OPER[1]-1,2.3,'Conversar',2.9,async()=>{await diz('oper','A B-2057? Essa eu levei para a doca às <b>10:12</b>, com nota. Vocês já tinham tirado a base, às 10:00, mas ainda não tinham começado a contar.');poe(0,'saiu com nota às 10:12')},()=>!e[0]);
 add('davi',DAVI[0],DAVI[1],2.3,'Conversar',2.4,async()=>{await diz('davi','B-2063… teve uma bobina que rasgou no mês passado. Colocamos na área de <b>avaria</b>, aqui do lado. Acho que ninguém deu baixa.');dv=1},()=>!dv&&!e[1]);
 add('ava',AVA.x,AVA.z-1,2.2,'Bipar',2.1,async()=>{sfx('bip');await diz('Coletor','<h3>Leitura do coletor</h3><p>Lote <b>B-2063</b>. Embalagem rasgada, papel molhado, sem condição de venda.</p>',['É ela!']);poe(1,'rasgada, na área de avaria')},()=>dv&&!e[1]);
 await ate(()=>e.every(Boolean)&&st==='joga');$('fic').hidden=true;pend=[];meta('Feche a conciliação','Diga o que houve com cada uma');
 const C=['Está em trânsito','Saiu com nota depois da base','Está avariada e sem baixa','Foi furtada'],certo=[1,2],P2=['Pista: saída com nota, hoje às 10:12.','Pista: rasgada, encontrada na avaria.'],
  bom=['Exato. A foto do saldo foi tirada às 10:00 e a saída foi às 10:12. A nota explica a diferença.','Certo. A bobina existe, mas não vale mais o que o sistema diz. Faltou avisar e dar baixa.'],ruim=['A nota fiscal prova que ela saiu às 10:12. Outra explicação não fecha com o documento.','Você acabou de bipar essa bobina na área de avaria. A causa precisa bater com a pista.'];
 for(let i=0;i<2;i++)await decide('c'+(i+1),'marta',`O que houve com a <b>${LOTES[i]}</b>?<br><small>${P2[i]}</small>`,C.map((c,k)=>[c,k===certo[i],k===certo[i]?bom[i]:k===0?'Trânsito é o que está <b>vindo para cá</b> e ainda não tem endereço. Esta bobina já estava endereçada na rua 1.':k===3?'Furto é acusação séria e pede evidência. A pista aponta para outra coisa. (Se houvesse suspeita, iria direto para a auditoria interna.)':ruim[i]]));
 await decide('qtd','marta','Faltavam 2 bobinas. Quantas precisam de <b>ajuste de inventário</b>?',[
  ['As 2',0,'Você baixaria de novo uma bobina que já saiu pela nota. O estoque ficaria errado outra vez.'],
  ['Só 1, a avariada',1,'Só ela. A outra foi explicada com documento. É para isso que serve a conciliação!'],
  ['Nenhuma',0,'A B-2063 continuaria valendo dinheiro no balanço, mesmo rasgada e sem poder ser vendida.']])}

/* ===== Fase 5: validar o que está em trânsito ===== */
async function transito(){pcOn(1);okPC('OK',null);$('cf').hidden=true;$('aju').hidden=true;$('ptt').textContent=`MB5T: vindo para o ${CENTRO}`;dicaPC('Estas bobinas estão <b>vindo para cá</b>. A viagem leva poucos dias. <b>Toque na que está estranha.</b>');
 $('tela').innerHTML=`<div class="tr"><p><b>Lote</b><span>Vem do centro</span><i>Em trânsito há</i></p>${VINDO.map(v=>`<button data-l="${v[0]}"><b>${v[0]}</b><span>${v[1]}</span><i>${v[2]} dia${v[2]>1?'s':''}</i></button>`).join('')}</div>`;$('tela').scrollTop=0;stat('4 bobinas em trânsito');
 await viva(ok=>$('tela').querySelectorAll('.tr button').forEach(b=>b.onclick=()=>{const v=VINDO.find(v=>v[0]===b.dataset.l);if(v[2]<30){sfx('nada');return stat(`${v[0]} saiu há ${v[2]} dia${v[2]>1?'s':''}: ainda está na viagem`,'er')}b.className='ma';sfx('ok');stat(`${v[0]}: 32 dias em trânsito e sem entrada`,'bo');ok()}));
 await espera(1);pcOn(0)}
async function f4(){fase(4);limpa();avaOn=1;mpos=[-13.6,17];npcs={davi:{x:DAVI[0],z:DAVI[1],h:0,a:0,v:0}};await naMesa();meta('Validação do trânsito','O que está vindo para cá');
 await diz('marta','As duas diferenças estão explicadas. Mas o inventário não acabou: a gente <b>conta</b>, <b>concilia</b> e depois <b>valida o trânsito</b>, que é o que está vindo para cá.',['Abrir a MB5T']);await transito();
 await decide('trans','marta','A <b>B-1904</b> saiu há 32 dias e ninguém deu entrada. O que você faz?',[
  ['Deixo assim, uma hora ela chega',0,'O fechamento passa e a bobina continua no balanço como “a caminho”. Ninguém sabe se ela existe.'],
  ['Dou a entrada no sistema para limpar a lista',0,'Você registrou a chegada de um material que não viu, com uma nota que não conferiu. Se ele não estiver aqui, acabou de criar uma falta.'],
  ['Pergunto ao controlador de estoque',1,'Boa. Trânsito antigo quase sempre tem uma história. Vamos ouvir quem recebe o material.']]);
 let f=0;meta('Fale com o controlador de estoque','Siga as setas no chão');pend.push({id:'davi',x:DAVI[0],z:DAVI[1],r:2.4,b:'Conversar',y:2.4,dica:()=>1,f:()=>f=1});await ate(()=>f);
 await diz('davi','A B-1904? Ela <b>já chegou</b>! Está aqui faz um mês. Só que deu problema na nota fiscal, e eu não consegui dar entrada. Vem comigo que eu te mostro.',['Vamos lá']);
 npcs.davi.vai=[SEG[0]+2.35,SEG[1]-.5];mpos=[SEG[0]+2.9,SEG[1]-2.3];f=0;meta('Siga o controlador de estoque','Até a área de separação');pend.push({id:'reel',x:SEG[0]+.5,z:SEG[1]-1.3,r:2,b:'Bipar',y:2.3,dica:()=>1,f:()=>f=1});await ate(()=>f);sfx('bip');
 await diz('davi','É esta aqui, com a nota junto. Pode conferir.',['Conferir']);
 const cmp='<h3>Etiqueta × nota fiscal</h3><div class="cmp"><div><em>Etiqueta da bobina</em><p>Lote<b>B-1904</b></p><p>Material<b>Alvura 75 g</b></p><p>Quantidade<b>1 bobina</b></p></div><div><em>Nota fiscal</em><p>Lote<b>B-1904</b></p><p>Material<b>Alvura 75 g</b></p><p>Quantidade<b>1 bobina</b></p></div></div>';
 await decide('nota','Conferência',cmp+'<p>É a mesma bobina?</p>',[
  ['Não, a nota é de outra bobina',0,'Compare de novo, com calma: lote, material e quantidade. Tem alguma diferença?','marta'],
  ['Sim, tudo confere',1,'Isso. Lote, material e quantidade iguais: é a <b>B-1904</b> que está na MB5T há 32 dias. O material está certo. Então o que trava?','marta']]);
 await diz('davi','É a nota. Toda vez que tento dar entrada, o sistema <b>trava com erro fiscal</b>. Eu não sei o que é, e foi ficando.');
 await decide('fiscal','marta','A bobina está aqui e confere com a nota. Quem descobre o que está travando?',[
  ['Damos entrada sem a nota',0,'Material no estoque sem nota lançada é risco fiscal. Numa fiscalização, a empresa não consegue explicar de onde ele veio.'],
  ['Esperamos o sistema destravar',0,'Já faz um mês que está assim. Erro de nota não se resolve sozinho, e o trânsito só envelhece.'],
  ['O fiscal. Vamos chamar no Teams',1,'Isso. Erro na nota é com a área fiscal. Chama os dois na mesma call, que resolve na hora!']]);
 // a reunião
 st='call';await escuro(()=>{st='call';for(const k of QUEM)entra(k,k!=='fisc');callOn(1);tmSt('Chamando o fiscal…')});st='call';for(let i=0;i<2;i++){tone(620,0,.35,.09,'sine');tone(780,.4,.35,.09,'sine');await espera(1.1)}
 entra('fisc',1);sfx('ok');tmSt('4 participantes');await espera(.6);
 await diz('fisc','Oi, pessoal, bom dia! Estou aqui. O que aconteceu com essa nota?',['Explicar o caso']);
 await decide('call','fisc','Pode falar, estou ouvindo.',[
  ['“A nota está travada. Dá um jeito, por favor?”',0,'Qual nota? De qual material? Sem isso eu nem consigo abrir aqui.'],
  ['“É a nota da B\u20111904. A bobina está aqui e confere, mas a entrada trava com erro fiscal.”',1,'Perfeito, com isso eu consigo olhar. Deixa eu abrir a nota aqui.'],
  ['“Dá para cancelar a nota e ficar só com a bobina?”',0,'Aí não. Material sem nota não pode ficar no estoque, é risco fiscal para a empresa.']]);
 st='call';tmSt('Analisando a nota…');await espera(2);sfx('bip');tmSt('Erro encontrado');
 await diz('fisc','Achei! O <b>código de imposto</b> da nota está errado. É por isso que o sistema trava na hora da entrada. Com o material está tudo certo.',['Dá para resolver?']);
 await diz('fisc','Dá, sim. Isso é comigo. Vou regularizar agora, só um minuto.',['Aguardar']);st='call';tmSt('Regularizando a nota…');await espera(2.2);sfx('ok');tmSt('Nota regularizada');
 await diz('fisc','Pronto, nota regularizada! Pode tentar a entrada de novo.');
 await diz('davi','Agora vai! Deixa eu lançar aqui…',['Ver a tela dele']);sfx('bip');
 await diz('Tela do controlador',`<h3>Entrada da mercadoria</h3><table><tr><td>Lote</td><td>B-1904</td></tr><tr><td>De → para</td><td>2050 → ${CENTRO}</td></tr><tr><td>Nota</td><td>regularizada ✓</td></tr><tr><td>Situação</td><td><b class="bom">Entrada realizada</b></td></tr></table>`,['Boa!']);
 await diz('davi','Entrou! Saiu do trânsito e já está no nosso estoque. Um mês com isso parado, e resolvemos em uma call.');
 await diz('marta','Obrigada, gente! Trânsito validado.'+regra('Trânsito antigo precisa de explicação: ou o material está a caminho, ou chegou e alguém não conseguiu dar entrada.'),['Sair da reunião']);
 st='call';await escuro(()=>{callOn(0);st='joga'});st='joga'}

/* ===== Fase 6: formulário, aprovação e ajuste ===== */
async function f5(){fase(5);limpa();avaOn=1;mpos=[-13.6,17];await naMesa();meta('Finalize o formulário','Só vira ajuste o que é perda de verdade');
 await diz('davi','Já escrevi a justificativa da avaria: rasgou na movimentação e faltou dar baixa. Vamos passar a registrar no mesmo dia.'+regra('O controlador de estoque justifica a diferença e corrige a causa. O time de Inventários monta o formulário.'));
 pcOn(1);$('pc').classList.add('sem');$('cf').hidden=true;$('aju').hidden=true;$('ptt').textContent='Formulário de ajuste';dicaPC('Contagem, conciliação e trânsito fechados. Agora sim, o formulário está completo. <b>Confira e envie.</b>');
 $('tela').innerHTML=`<div class="frm">${[['Centro e área',`${CENTRO} · papel, rua 1`],['Base inicial',`${SISTEMA} bobinas, às 10:00`],['Contagem da dupla',`${FISICO} e ${FISICO}`],['Explicada','B-2057, saiu com nota'],['A ajustar','B-2063, avariada · R$ 8.200'],['Justificativa','rasgou e ficou sem baixa'],['Trânsito','validado, B-1904 regularizada']].map(([a,b],i)=>`<p style="animation-delay:${i*.22}s"><span>${a}</span><b>${b}</b><i>✓</i></p>`).join('')}</div>`;$('tela').scrollTop=0;stat('Formulário completo','bo');
 await viva(ok=>{okPC('OK, enviar',ok);$('okb').focus()});sfx('ok');okPC('OK',null);pcOn(0);$('pc').classList.remove('sem');
 const Q=['Gerentes funcionais','Gerentes executivos','Auditoria interna'],ap=(id,t,c,ok,no)=>decide(id,'marta',t,Q.map((q,i)=>[q,i===c,i===c?ok:no]));
 await ap('a1','O formulário da bobina avariada é de <b>R$ 8.200</b>. Quem aprova?',0,'Certo. Até <b>R$ 300 mil</b>, aprovam os gerentes funcionais da área de negócio e do time de Inventários.','O formulário vai para a mesa errada e volta. Quanto maior o valor, mais alto o nível que aprova, e este é um valor baixo.');
 await ap('a2','Chegou outro, de outra unidade: <b>R$ 420 mil</b>. E esse?',1,'Isso. De R$ 300 mil a R$ 500 mil, sobe para o gerente executivo ou diretor operacional da área, junto com o gerente executivo da Controladoria.','Esse valor passa de R$ 300 mil, o limite dos gerentes funcionais. Ele precisa subir um nível.');
 await ap('a3','Último: diferença de <b>R$ 900</b>, mas com <b>suspeita de fraude</b>. Para onde vai?',2,'Na hora! Suspeita de fraude vai para a auditoria interna, seja qual for o valor.','O valor é pequeno, mas aqui o valor não importa. Tratada como ajuste comum, a suspeita ficaria escondida.');
 await decide('seg','marta','Aprovado! Quem lança o ajuste da bobina no sistema?',[
  ['Eu mesmo, já conheço o caso',0,'Se a mesma pessoa conta e ajusta, ela poderia esconder um erro, e ninguém veria.'],
  ['Alguém que não participou da contagem',1,'Perfeito. Quem conta não ajusta. Isso protege a empresa e protege você.']]);
 sfx('win');await diz('sis',`<h3>Agora bate</h3><div class="esc2">${[['Sistema, às 10:00',23,''],['Saiu com nota',22,'−1'],['Avaria ajustada',21,'−1'],['Contado no galpão',21,'=']].map(([t,n,d],i)=>`<div style="animation-delay:${i*.35}s"><span>${t}</span><em>${d}</em><i style="width:${n/23*100}%"></i><b>${n}</b></div>`).join('')}</div>`,['Ver o resultado']);
 fimJogo()}
const DEC={base:['Extraiu a base antes de contar','Quis começar sem extrair a base'],cont:['Contou todas as bobinas','Deixou bobinas passarem na contagem'],mov:['Não deixou mexer na rua durante a contagem','Quis liberar material durante a contagem'],atalho:['Investigou antes de ajustar','Quis ajustar antes de investigar'],c1:['Explicou a saída com nota','Errou a causa da B-2057'],c2:['Identificou a avaria','Errou a causa da B-2063'],qtd:['Ajustou só o necessário','Errou a quantidade a ajustar'],trans:['Foi atrás do trânsito antigo','Quis ignorar ou forçar o trânsito antigo'],nota:['Confirmou que era a mesma bobina','Não reconheceu a bobina na conferência'],fiscal:['Chamou o fiscal','Quis resolver a nota sem o fiscal'],call:['Explicou o caso com clareza','Chegou na call sem os dados'],a1:['Aprovação de R$ 8.200','Aprovação de R$ 8.200'],a2:['Aprovação de R$ 420 mil','Aprovação de R$ 420 mil'],a3:['Fraude direto para a auditoria','Destino da suspeita de fraude'],seg:['Quem conta não ajusta','Quem conta não ajusta']};
const FIM1=[$('fim').querySelector('h2').textContent,$('fim').querySelector('h3').textContent,$('fim').querySelector('ol').innerHTML];
function mostraFim(D,F,h2,h3,ol){st='fim';const k=Object.keys(D),n=k.filter(i=>E.dec[i]).length,m=E.t/60|0;$('fs').innerHTML=F.map(t=>`<li class="ok">${t}</li>`).join('');$('fim').querySelector('h2').textContent=h2;$('fim').querySelector('h3').textContent=h3;$('fim').querySelector('ol').innerHTML=typeof ol==='string'?ol:ol.map(t=>`<li>${t}</li>`).join('');$('rn').textContent=n;$('rd').textContent=k.length;$('rt').textContent=`${m} min ${E.t%60|0} s`;$('rl').innerHTML=k.map(i=>`<li class="${E.dec[i]?'ok':'no'}">${D[i][E.dec[i]?0:1]}</li>`).join('');$('prox').hidden=E.m===2;$('prox').textContent=E.m===3?'Ir para o primeiro inventário':'Próxima fase: '+(E.m?'Porto de Santos':'Inventário florestal');$('den').hidden=E.m!==2;$('den').textContent='Começar tudo de novo';$('sair').textContent=E.m===2?'Voltar ao início':'Parar por aqui e continuar depois';$('fim').hidden=false;$('fim').scrollTop=0}
function fimJogo(){E.f=6;grava();mostraFim(DEC,FN,...FIM1)}

function limpa(){pend=[];npcs={};emp=null;cine=null;sEtq=1;cheg=2;semOp=1;avaOn=0;conta=0;$('col').hidden=$('enc').hidden=$('fic').hidden=true}
async function joga(i){{run++;esp=[];const id=run;if(!await garante(['marta',skI(),'davi','oper','fisc'],'Abrindo o galpão…')||id!==run)return}veste(0);loc=0;CAR=PON=null;run++;esp=[];st='joga';Mt=null;luzM=null;$('enc').textContent='Encerrar contagem';P.auto=null;$('fala').hidden=$('menu').hidden=$('fim').hidden=true;$('esc').classList.remove('on');document.body.classList.remove('cf');document.body.classList.add('jg');monta();limpa();if(!i){monta();avaOn=0}
 mpos=null;pcOn(0);Object.assign(P,i>2||i<2?{x:-13,z:19.5,h:PI}:{x:X0,z:9.5,h:PI});camA=PI;camE=null;tempo=0;callOn(0);const F=[f0,f1,f2,f3,f4,f5];const id=run;for(let k=i;k<6&&id===run;k++)await F[k]()}
let pausado=0;function pausa(v){pausado=v;$('pau').hidden=!v;if(v){for(const k in tec)tec[k]=0;joy.x=joy.y=0;ped.a=ped.f=0;if(mot)mot.g.gain.value=0;$('pqual').textContent=E.m===3?'Fase 1: O escritório':E.m===2?'Fase 4: Porto de Santos':E.m?'Fase 3: Inventário florestal':'Fase 2: Estoque de papel';$('psom').textContent=$('som').textContent;$('pvol').focus()}}
function menu(){loc=0;CAR=PON=med=null;run++;esp=[];st='menu';limpa();monta();pausa(0);document.body.classList.remove('dir');dirOn=false;ped.a=ped.f=0;if(mot)mot.g.gain.value=0;const s=le();if(!$('nome').value)$('nome').value=PF.nome||s?.nome||'';$('quem').hidden=true;veste(0);
 {const i=onde(),t=TRI[i],q=t&&t.le(),meio=q&&q.f>0,ini=!i&&!meio;$('ola').textContent=nomeS()?'Olá, '+nomeS()+'!':'Olá!';$('avt').src='pessoas/'+(PF.sk==='f'?'ela':'ele')+'.webp';
 $('tri').innerHTML=TRI.map((t,k)=>`<li class="${k<i?'ok':k===i?'on':''}"><b>${k+1}. ${t.n}</b><span>${k<i?'Concluída':k===i?(meio?'Parou em: '+t.F[q.f]:'Sua próxima fase'):'Bloqueada'}</span></li>`).join('');
 $('seg').hidden=!t;$('seg').textContent=ini?'Começar':'Continuar';$('rec').hidden=ini;$('rec').className=t?'op':'sg';$('recq').hidden=true;$('txm').textContent=t?'O sistema diz uma coisa, o estoque diz outra. Siga as quatro fases e descubra como a gente encontra a resposta.':'Você concluiu o treinamento! Passou pelas quatro fases e já sabe como o time de Inventários trabalha.'}pcOn(0);callOn(0);st='menu';$('fim').hidden=$('fala').hidden=true;document.body.classList.remove('jg','cf');$('menu').hidden=false}


/* ===================== JOGO: PRIMEIRO DIA NO INVENTÁRIO =====================
   Tudo o que muda o treinamento está neste trecho: bobinas, falas, decisões e regras. */
const X0=AX[0],LOTES=['B-2057','B-2063'],SISTEMA=23,FISICO=21;
const palPJ=[4,5];
/* pilhas da rua 1: lado (-1 esquerda, 1 direita), vaga (0 a 9), altura */
const PILHAS=[[-1,0,3],[-1,1,2],[-1,3,3],[-1,4,1],[-1,6,2],[-1,8,2],[1,1,2],[1,1,1,'atras'],[1,3,1,'op'],[1,5,1],[1,5,1,'atras'],[1,7,1,'semEtq'],[1,9,1]];
let bobs=[];
const monta=()=>{bobs=[];let n=0;for(const[f,j,q,k]of PILHAS)for(let i=0;i<q;i++){const x=X0+f*(COR/2+.72)+(k==='atras'?f*1.3:0);bobs.push({x,y:i*PH,z:R1-PZ1*(j+.5),f,j,k:k||'',i,t:palPJ[(n*7+j)%5<3?1:0],g:n*1.7,lido:0,pos:'01'+String(j*2+(f<0?1:2)).padStart(2,'0'),n:n++})}};
monta();
const lisa=new Mesh(b=>{b.tubo(0,.004,0,.55,PH-.03,0xa8835c,0,36);b.tubo(0,PH-.03,0,.551,.026,0xa3774b,1,36)}),
 selo=new Mesh(b=>{b.box(0,0,0,.3,.3,.02,0xffffff,{m:2});b.box(-.05,-.03,.016,.05,.13,.012,0x0a5c33,{m:2,r:RZm(.8)});b.box(.05,.01,.016,.05,.2,.012,0x0a5c33,{m:2,r:RZm(-.6)})}),
 raio=new Mesh(b=>b.box(0,0,.5,.012,.012,1,0xff2010,{m:2})),pingo=new Mesh(b=>b.box(0,0,0,.44,.02,.02,0xff2010,{m:2})),
 mesa=new Mesh(b=>{b.box(0,.86,0,1.9,.06,.85,0x8a6a45);for(const e of[-1,1])b.box(e*.85,.43,0,.07,.86,.75,0x39424a);b.box(-.2,1.28,-.12,.86,.54,.05,0x15191d,{b:.01});b.box(-.2,1.28,-.09,.79,.47,.02,0x9fd6ff,{m:2});for(let i=0;i<5;i++)b.box(-.3-(i%2)*.06,1.44-i*.08,-.076,.46-(i%2)*.12,.028,.01,i===2?0xe8462a:0x1b4a7a,{m:2});b.box(-.2,.96,-.12,.12,.16,.08,0x15191d);b.box(-.2,.9,.2,.5,.03,.17,0x23282c);b.box(.62,.9,.05,.3,.02,.42,0xf4f4f0);b.box(.62,.93,-.25,.16,.09,.16,0xd8281e,{b:.02})}),
 quadro=new Mesh(b=>{for(const e of[-.6,.6])b.box(e,.9,0,.07,1.8,.07,0x39424a);b.box(0,1.45,0,1.4,.95,.05,0x23282c);b.box(0,1.45,.03,1.3,.85,.02,0xf4f4f0);for(let i=0;i<4;i++)for(let k=0;k<3;k++)b.box(-.42+k*.42,1.72-i*.18,.045,.34,.1,.01,k===2&&i===1?0xf0c81e:i?0xcfd8df:0x1c5fa8)});
/* frente das outras ruas: cenário */
const fr=[];for(let ru=1;ru<6;ru++)for(const f of[-1,1])for(const j0 of[0,5]){const m=new Mesh(b=>{for(let j=j0;j<j0+5;j++){if(rnd()<.16)continue;const x=AX[ru]+f*(COR/2+.72),z=R1-PZ1*(j+.5),n=1+(rnd()*3|0);for(let i=0;i<n;i++){if(ru<3){const kf=rnd()<.6;b.rolo(x,i*PH+.004,z,.55,PH-.01,kf?'kraft':'branca',rnd()*6,18);b.tubo(x,i*PH+PH-.03,z,.551,.026,esc1(kf?KR:BR),i===n-1,18)}else camada(b,x,i*PH,z,.98,esc1(LO),0)}}});m.fx=[AX[ru]+f*(COR/2+.72),R1-PZ1*(j0+2.5)];fr.push(m)}
/* divisória entre a rua 1 e a rua 2: do lado de cá só existe o que é para contar */
const DIVX=-21.45,divis=new Mesh(b=>{const L=NP*PZ1+1.2,zc=(R1+R0)/2,n=Math.ceil(L/2);b.box(DIVX,.2,zc,.16,.4,L,0x8b9296);b.box(DIVX,.44,zc,.17,.08,L,0xf0c81e);for(let i=0;i<n;i++){const w=L/n,z=zc-L/2+w*(i+.5);b.box(DIVX,2,z,.07,3,w-.05,i%2?0xd9dcda:0xd2d6d5);b.box(DIVX,2,z,.075,.05,w-.05,0xb4babb)}for(let i=0;i<=n;i++)b.box(DIVX,1.8,zc-L/2+L/n*i,.14,3.6,.1,0x4c565e);b.box(DIVX,3.55,zc,.14,.1,L,0x4c565e)});
for(let i=statics.length;i--;)if(abs(abs(statics[i].cx-X0)-(COR/2+1.95))<.15&&statics[i].hz>3)statics.splice(i,1);
solid(DIVX,1.8,(R1+R0)/2,.2,3.6,NP*PZ1+1.2);
for(const ax of AX)for(const f of[-1,1])if(ax!==X0)solid(ax+f*(COR/2+.74),1.5,(R1+R0)/2,1.3,3,NP*PZ1);
const MESA=[-11,16.2],QUAD=[-1.6,25.6],DAVI=[-14.2,22.6],OPER=[-6.4,22.4],SEG=[-25,24.5];
solid(MESA[0],.5,MESA[1],2,1,.95);solid(QUAD[0],.8,QUAD[1],1.5,1.6,.4);solid(AVA.x,.6,AVA.z,1.2,1.2,1.2);

/* pessoas: jaleco, colete, pele e capacete mudam a figura */
const GENTE={eu:[fazP(0x3d6fb0,0x2f588e,0xd4ee2e,0xc98d66),fazC(0xc98d66,0xf0c81e,0xc98d66)],marta:[fazP(0xf1f1ec,0xd9dbd8,0x1f9a5b,0x9a6240),fazC(0x9a6240,0xf7f7f4,0x9a6240)],davi:[fazP(0xa9c7ea,0x86aad6,0xf05a1c,0xd9a180),fazC(0xd9a180,0x2f79c2,0x2b1d14)],oper:[fazP(0x6b7682,0x525c66,0xd4ee2e,0xe0b08e),fazC(0xe0b08e,0xf0c81e,0xe0b08e)]};
GENTE.fisc=GENTE.davi;
const NOME={marta:'Analista de Inventários',davi:'Controlador de estoque',fisc:'Analista fiscal',oper:'Operador da empilhadeira',almo:'Almoxarife',maq:'Operador da máquina',port:'Analista portuário',conf:'Conferente do trem',lia:'Analista · Ajustes de estoque',dudu:'Analista · Morosidade',nina:'Analista · Reclassificação',teo:'Analista · Mudas no campo',rui:'Analista · Saldo TPEC',rec:'Recepção',eu:'Você',sis:'Computador'};

/* ===== Estado ===== */
const toque=matchMedia('(hover:none),(pointer:coarse)').matches,nomeS=()=>($('nome').value||'').trim().replace(/\s+/g,' ').slice(0,20);
const P={x:X0,z:9.5,h:PI,a:0,v:0};let camA=PI,camE=null,camT=null,cine=null,st='menu',run=0,E,sons=1,tempo=0;
const novoE=()=>({f:0,nome:nomeS(),dec:{},n:0,falt:[],t:0,reg:1});E=novoE();
let luzM=null,mpos=null,npcs={},emp=null,pend=[],alvos=[],sEtq=0,cheg=1,semOp=0,avaOn=0,luzS=null,conta=0,cdB=0;
const CH4='treino-inventario-escritorio-2',leE=()=>{try{return JSON.parse(localStorage.getItem(CH4))}catch(e){return null}},novoEs=()=>({m:3,f:0,nome:nomeS(),dec:{},q:{},t:0});const CH3='treino-inventario-porto',leP=()=>{try{return JSON.parse(localStorage.getItem(CH3))}catch(e){return null}},novoP=()=>({m:2,f:0,nome:nomeS()||le()?.nome||'',dec:{},q:{},t:0});const CH2='treino-inventario-florestal',leF=()=>{try{return JSON.parse(localStorage.getItem(CH2))}catch(e){return null}},novoF=()=>({m:1,f:0,nome:nomeS()||le()?.nome||'',dec:{},q:{},bur:0,t:0});const CH='treino-inventario-3',grava=()=>{try{localStorage.setItem(E.m===3?CH4:E.m===2?CH3:E.m?CH2:CH,JSON.stringify(E))}catch(e){}},le=()=>{try{const n=JSON.parse(localStorage.getItem(CH));if(n)return n;const a=JSON.parse(localStorage.getItem('treino-inventario-real'));if(a)a.f=[0,1,2,3,3,6][a.f];return a}catch(e){return null}};
/* ===== Som ===== */
let ac,out;const audio=()=>{if(ac){ac.state!=='running'&&ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=.7;out.connect(ac.destination)}catch(e){ac=null}};
const tone=(f,t,d,v=.12,ty='triangle')=>{if(!ac||!sons)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(out);o.start(n);o.stop(n+d)};
const sfx=k=>({bip:()=>tone(2350,0,.1,.14,'square'),nada:()=>tone(240,0,.12,.1,'square'),ok:()=>{tone(660,0,.18);tone(880,.11,.3)},erro:()=>{tone(210,0,.16,.14,'square');tone(160,.15,.22,.14,'square')},win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.4)),fala:()=>tone(520,0,.06,.05),bum:()=>{tone(74,0,.22,.3,'sine');tone(52,.02,.3,.25,'square')},tam:()=>{tone(196,0,.5,.16);tone(185,.22,.8,.16)}})[k]();

/* ===== Conversa: as fases são escritas como um roteiro ===== */
const viva=r=>new Promise(ok=>{const id=run;r(v=>{if(id===run)ok(v)})});
let teclas=[],tFala=0;
let quemFala='';const diz=(q,t,ops=['Continuar'])=>viva(ok=>{st='fala';quemFala=q;tFala=performance.now();sfx('fala');const d=$('fala');$('fq').textContent=NOME[q]||q;$('ft').innerHTML=t;$('fi').src=FOTOS[q]||FOTOS.marta;for(const k of QUEM)$('v_'+k).classList.toggle('fala',k===q);$('fi').hidden=!FOTOS[q];
 $('fo').innerHTML=ops.map((o,i)=>`<button class="${ops.length>1?'op':'sg'}">${o}</button>`).join('');teclas=[...$('fo').children];teclas.forEach((b,i)=>b.onclick=()=>{if(performance.now()-tFala<220)return;teclas=[];d.hidden=true;document.body.classList.remove('cf');st='joga';ok(i)});d.hidden=false;d.scrollTop=0;document.body.classList.add('cf')});
/* pergunta com consequência: repete até acertar e guarda se foi de primeira. ops: [texto, certo?, resposta] */
async function decide(id,q,t,ops){for(let k=0;;k++){const i=await diz(q,t,ops.map(o=>o[0])),o=ops[i];if(!(id in E.dec))E.dec[id]=o[1]?1:0;sfx(o[1]?'ok':'erro');if(o[2])await diz(o[3]||q,(o[1]?'':'<b class="ruim">O que acontece:</b> ')+o[2],[o[1]?'Continuar':'Tentar de novo']);if(o[1])return i}}
const ate=f=>viva(ok=>esp.push([run,f,ok])),espera=s=>{let t=tempo+s;return ate(()=>tempo>=t)};let esp=[];
const escuro=async f=>{$('esc').classList.add('on');await espera(.45);f();Mt=null;await espera(.25);$('esc').classList.remove('on')};
const meta=(t,s='')=>{$('mt').textContent=t;$('ms').textContent=s};
const regra=t=>`<p class="rg">${t}</p>`;
const FN=['Conhecer','Base','Contar','Conciliar','Trânsito','Ajustar'];
function fase(i){E.f=i;grava();$('fs').innerHTML=(E.m===3?FN0:E.m===2?FN3:E.m?FN2:FN).map((n,k)=>`<li class="${k<i?'ok':k===i?'on':''}">${n}</li>`).join('')}


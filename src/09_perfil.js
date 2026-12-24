/* ===== Quem está jogando: nome e personagem, valem para todas as fases ===== */
const PFK='treino-inventario-perfil',PF={sk:'',nome:''};try{Object.assign(PF,JSON.parse(localStorage.getItem(PFK))||{})}catch(e){}
const gravaPF=()=>{try{localStorage.setItem(PFK,JSON.stringify(PF))}catch(e){}};
/* ===== Carregamento sob demanda: cada fase baixa só quem aparece nela ===== */
const MOD={},FOTOE={},CARG={},SKIN=['eu','ela','eu_e','ela_e','marta','marta_e'],skI=()=>PF.sk==='f'?'ela':'eu',skE=()=>PF.sk==='f'?'ela_e':'eu_e';
const um=c=>CARG[c]=CARG[c]||(c==='anim2'?trazSentar():umaPessoa(c).then(m=>{MOD[c]=m;if(!['lia','dudu','teo','eu_e','ela_e'].includes(c))FOTOE[c]=retrato(m);if(!SKIN.includes(c)){RP[c]=m;if(FOTOE[c])FOTOS[c]=FOTOE[c]}if(c==='oper'){RP.almo=RP.conf=m;FOTOS.almo=FOTOS.conf=FOTOE.oper}if(c==='davi'){RP.maq=RP.port=m;FOTOS.maq=FOTOS.port=FOTOE.davi}if(st==='menu')veste(0)})).catch(e=>{delete CARG[c];throw e});
const PRONTO={},traz=async(l,prog_)=>{let n=0;await Promise.all(l.map(c=>um(c).then(()=>{PRONTO[c]=1;prog_?.(++n/l.length)})))};
async function trazSentar(){await base();const j=await(await pegaP('anim2.json')).json();await abreAnim(j.m,j.b64);Object.assign(PJ.anim,j.m)}
const depois=l=>traz(l).catch(e=>console.warn('segundo plano: '+e.message));
/* espera o que a fase precisa, com aviso na tela e nova tentativa se a internet falhar. Devolve falso se a pessoa saiu antes */
let vez=0;
async function garante(l,txt){const id=++vez;if(l.every(c=>PRONTO[c]))return true;const d=$('carga');d.hidden=false;const diz_=p=>{if(id===vez)$('cgt').textContent=`${txt} ${Math.round(p*100)}%`};diz_(0);$('cgb').hidden=true;
 for(;;){try{await traz(l,diz_);break}catch(e){if(id!==vez)return false;$('cgt').textContent='A conexão falhou no meio do caminho.';$('cgb').hidden=false;await new Promise(r=>$('cgb').onclick=r);$('cgb').hidden=true;diz_(0)}}if(id!==vez)return false;d.hidden=true;return true}
/* um retrato 3x4 de quem fala */
const retrato=(R,z)=>{if(z)return corpoInteiro(R,z);const n=240,c=document.createElement('canvas');c.width=c.height=n;const y=R.b[0][2][1]*1.79,e=[.26,y+.03,.92],k=1/tan(.23),V=look(e,[0,y-.035,0]),PM=[k,0,0,0,0,k,0,0,0,0,-1.02,-1,0,0,-.2,0];cv.width=cv.height=n;W=0;anima(R,{x:0,z:0,h:0},0);R.x=null;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,n,n);gl.enable(gl.DEPTH_TEST);gl.clearColor(.82,.88,.93,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);pintaGente({VP:mul(PM,V),S:T(99,99,99),e,eco:2,L:norm([.5,.7,.9])},R,I4());c.getContext('2d').drawImage(cv,0,0);if(!manual&&st)desenha(performance.now(),0);return c.toDataURL('image/jpeg',.9)};
const corpoInteiro=(R,{w=480,h=620})=>{const c=document.createElement('canvas');c.width=w;c.height=h;cv.width=w;cv.height=h;W=0;const e=[.62,1.3,3.1],V=look(e,[.02,R.s==='marta'?1.1:1.14,0]),k=1/tan(.25),PM=[k*h/w,0,0,0,0,k,0,0,0,0,-1.02,-1,0,0,-.2,0];for(let i=0;i<30;i++)anima(R,{x:0,z:0,h:0},.05);R.x=null;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.enable(gl.DEPTH_TEST);gl.clearColor(.80,.87,.93,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);pintaGente({VP:mul(PM,V),S:T(99,99,99),e,eco:0,L:norm([.5,.7,.9])},R,I4());c.getContext('2d').drawImage(cv,0,0);return c.toDataURL('image/jpeg',.88)};
/* troca a roupa: 1 escritório, 0 inventário */
function veste(e){const a=MOD[e?skE():skI()],m=MOD[e?'marta_e':'marta'],f=FOTOE[e?'marta_e':'marta'];if(a){RP.eu=a;a.x=null;if(FOTOE[a.c])FOTOS.eu=FOTOE[a.c]}if(m){RP.marta=m;m.x=null}if(f)FOTOS.marta=f}
/* mistura as duas roupas, peça por peça. Os dois modelos têm o mesmo esqueleto */
function vestePecas(cap,col){const E_=MOD[skE()],I_=MOD[skI()];if(!E_||!I_)return;const de=(R,f)=>R.P.filter(p=>f(p.p)).map(p=>({...p,v:R.v})),cab=q=>q==='head'||q==='opacity';RP.eu={...E_,P:[...de(cap?I_:E_,cab),...de(col?I_:E_,q=>q==='body'),...(cap?de(I_,q=>q==='helmet'):[])]}}
/* a mesma pessoa em outro lugar, com movimento próprio */
const irmao=R=>({...R,O:new Float32Array(672),q:R.b.map(()=>[0,0,0,1]),G:R.b.map(()=>[0,0,0,1]),X:R.b.map(()=>[0,0,0]),t:Math.random()*4,sn:.5,x:null});
/* primeira tela */
function telaQuem(v){document.body.classList.remove('novo');$('quem').hidden=!v;$('menu').hidden=!!v;if(!v)return;$('nome').value=$('nome').value||PF.nome||le()?.nome||'';if(PF.sk)document.querySelectorAll('#quem input[name=sk]').forEach(i=>i.checked=i.value===PF.sk);const i=onde();$('qok').textContent=i||TRI[0].le()?.f>0?'Pronto':'Começar';confQ()}
const escolhido=()=>document.querySelector('#quem input[name=sk]:checked')?.value||'',confQ=()=>{$('qok').disabled=!nomeS()||!escolhido();$('qav').textContent=!nomeS()?'Escreva seu nome para continuar.':!escolhido()?'Escolha um personagem.':''};
$('nome').addEventListener('input',confQ);document.querySelectorAll('#quem input[name=sk]').forEach(i=>i.addEventListener('change',()=>{confQ();PF.sk=escolhido();adianta()}));
$('nome').addEventListener('keydown',e=>{if(e.key==='Enter'&&!$('qok').disabled)$('qok').click()});
$('qok').onclick=()=>{audio();PF.nome=nomeS();PF.sk=escolhido();gravaPF();telaQuem(0);menu();const i=onde(),q=TRI[i]?.le();if(!i&&!(q&&q.f>0))segue();else adianta()};
$('trocar').onclick=()=>{audio();telaQuem(1)};
/* enquanto a pessoa lê o menu, já vai baixando a próxima fase */
const adianta=()=>{const i=onde(),sk=PF.sk;depois(i?['marta',...(sk?[skI()]:[]),...(i<4?['oper','davi']:[])]:['rec','marta_e',...(sk?[skE()]:[])])};


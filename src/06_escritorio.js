/* ===================== FASE 1: ESCRITÓRIO =====================
   Recepção e salão, desenhados a partir das fotos. Só é montado quando a fase abre.
   PO é a lista de postos: k pessoa, x/z da cadeira, s lado (1: de costas para o corredor à direita da mesa) */
const EZ=1300,PO=[{k:'lia',x:-3.13,z:-7.0,s:1,t:0},{k:'dudu',x:2.42,z:-5.6,s:-1,t:1},{k:'teo',x:2.42,z:-9.8,s:-1,t:3},{k:'rec2',x:4.70,z:-8.4,s:1,t:2}];
let Es=null,texE=null,stE=[],segueE=0,frio=0,epiC=0,mapaE=null,poucoE=0;
Object.assign(FR,{elg:[20,20,1000,250],epv:[20,290,1200,720],ejn:[1240,20,780,420],eve:[1240,460,500,420],ebr:[20,1700,600,340],ecr:[640,1700,600,340],earm:[1260,1700,420,110],emu:[20,1030,900,430],eto:[1760,460,270,520],epl:[940,1030,500,130],eqd:[940,1180,500,280],eex:[1460,1030,120,120],ela:[1600,1000,420,460]});for(let i=0;i<6;i++)FR['et'+i]=[20+i*335,1480,325,205];
function pintaE(){const C=document.createElement('canvas');C.width=C.height=2048;const c=C.getContext('2d');let q=31,LW=0;const R=()=>(q=q*16807%2147483647)/2147483647,cl=(k,f)=>{const[x,y,w,h]=FR[k];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);LW=w;f(w,h);c.restore()},
  t=(s,x,y,z,f,a='left',p=700,mx=9e3)=>{c.font=`${p} ${z}px "Saira Condensed","Arial Narrow",sans-serif`;c.fillStyle=f;c.textAlign=a;c.textBaseline='middle';const m=min(mx,a==='center'?2*min(x,LW-x)-20:a==='right'?x-20:LW-x-16),u=c.measureText(s).width;if(u>m){c.save();c.translate(x,y);c.scale(m/u,m/u);c.fillText(s,0,0);c.restore()}else c.fillText(s,x,y)},b=(x,y,w,h,f,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
  lg=(x,y,w,o=1)=>{if(LOGO.naturalWidth){c.globalAlpha=o;c.drawImage(LOGO,x,y,w,w*LOGO.naturalHeight/LOGO.naturalWidth);c.globalAlpha=1}},folha=(x,y,r,a,f)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=f;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(r*.55,-r*.5,0,-r);c.quadraticCurveTo(-r*.55,-r*.5,0,0);c.fill();c.restore()};
 cl('elg',(w,h)=>{b(0,0,w,h,'#eef0ef');lg(w*.05,(h-w*.9*.234)/2,w*.9)});
 // telão: 3 por 3 telas, com a mensagem da área
 cl('epv',(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#eaf5fb');g.addColorStop(1,'#d5ecdf');b(0,0,w,h,g);lg(56,48,270);t('Gestão de Inventários',w-56,84,48,'#1b3a72','right',600);
  t('Cerca de R$ 9 bilhões',56,262,132,'#0b7a43');t('em estoques validados, em toda a companhia',60,372,52,'#1b3a72','left',600);
  const cx=[190,460,740,1010],y=560;for(const x of cx){c.fillStyle='#ffffff';c.beginPath();c.arc(x,y,104,0,7);c.fill()}
  c.fillStyle='#c9a06a';for(const[a,e]of[[-46,30],[8,30],[-19,-30]]){b(cx[0]+a,y+e-26,50,56,'#e9e6dc',4);c.beginPath();c.ellipse(cx[0]+a+25,y+e-26,25,9,0,0,7);c.fillStyle='#cfc9ba';c.fill();c.beginPath();c.ellipse(cx[0]+a+25,y+e-26,8,3,0,0,7);c.fillStyle='#8c6b43';c.fill()}
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)b(cx[1]-62+j*42,y-42+i*30,38,26,i%2?'#dfe4e6':'#eef0ef',3),c.strokeStyle='#8d979c',c.lineWidth=2,c.strokeRect(cx[1]-62+j*42,y-42+i*30,38,26);
  c.fillStyle='#5a6d86';for(let i=0;i<8;i++){c.save();c.translate(cx[2],y);c.rotate(i*PI/4);c.fillRect(-11,-62,22,30);c.restore()}c.beginPath();c.arc(cx[2],y,44,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(cx[2],y,18,0,7);c.fill();
  b(cx[3]-34,y+18,68,46,'#b8713f',6);b(cx[3]-4,y-34,8,56,'#4b7a3a');folha(cx[3],y-8,62,-.9,'#38a05a');folha(cx[3],y-8,62,.9,'#2c8b4c');folha(cx[3],y-26,58,0,'#4fb56d');
  ['Papel','Celulose','Peças','Mudas'].forEach((s,i)=>t(s,cx[i],y+132,42,'#1b3a72','center',600));
  c.fillStyle='#9fb4bf88';for(const k of[1,2]){c.fillRect(w*k/3-2,0,4,h);c.fillRect(0,h*k/3-2,w,4)}});
 // janelas com persiana e cidade
 cl('ejn',(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#cfe0ee');g.addColorStop(1,'#eaf1f5');b(0,0,w,h,g);for(let i=0;i<16;i++){const a=R()*w,l=40+R()*70,e=90+R()*200;b(a,h-e,l,e,['#aebccb','#9fb0c1','#bfcbd6'][i%3]);c.fillStyle='#dfe8ef';for(let y=h-e+12;y<h;y+=18)for(let x=a+7;x<a+l-8;x+=14)c.fillRect(x,y,7,9)}b(0,0,w,h*.52,'#f1f3f3');for(let y=0;y<h*.52;y+=9){c.fillStyle='#dcdfe0';c.fillRect(0,y,w,1.5)}for(let i=0;i<=4;i++)b(i*w/4-7,0,14,h,'#39434d');b(0,h-10,w,10,'#39434d')});
 // parede verde com neon
 cl('eve',(w,h)=>{b(0,0,w,h,'#17321f');for(let i=0;i<2600;i++){const l=.35+R()*.65;folha(R()*w,R()*h+16,14+R()*18,R()*6.3,`rgb(${38*l|0},${92*l|0},${46*l|0})`)}for(const[s,y]of[['JUNTOS e',150],['MISTURADOS',240]]){c.shadowColor='#3dff8e';c.shadowBlur=34;t(s,w/2,y,76,'#5cffa0','center',600);c.shadowBlur=12;t(s,w/2,y,76,'#e2ffee','center',600)}c.shadowBlur=0});
 // painel da floresta, ao fundo do salão
 cl('emu',(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bfe0ee');g.addColorStop(.5,'#e9f3df');g.addColorStop(1,'#5b8a45');b(0,0,w,h,g);for(let i=0;i<70;i++){const x=R()*w,z=.4+R()*.6;b(x,40+60*(1-z),5+9*z,h,`rgb(${190*z|0},${182*z|0},${160*z|0})`)}for(let i=0;i<900;i++)folha(R()*w,R()*h*.5,12+R()*20,R()*6.3,`rgba(${50+R()*50|0},${110+R()*60|0},50,.75)`);b(0,h-96,w,96,'#ffffffe6');lg(30,h-78,250);t('Renovar a vida a partir da árvore',w-30,h-48,42,'#0b6a3c','right',600,540)});
 cl('eto',(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4f8fa');g.addColorStop(1,'#cfe7f2');b(0,0,w,h,g);lg(26,150,w-52);t('Bom dia!',w/2,300,56,'#1b3a72','center');t('Que bom ter você aqui',w/2,352,27,'#3a5274','center',600)});
 cl('epl',(w,h)=>{b(0,0,w,h,'#13233f');t('INVENTÁRIOS CORPORATIVOS',w/2,h*.4,46,'#fff','center');t('Equipe de análise e controle',w/2,h*.74,30,'#ffc81e','center',600)});
 cl('eqd',(w,h)=>{b(0,0,w,h,'#fbfcfc');t('Valores do time',24,34,34,'#1b3a72');[['Acuracidade','','#ffc81e'],['Confiabilidade','','#8fd0a4'],['Transparência','','#9cc6ea']].forEach(([a,d,f],i)=>{b(24,66+i*66,w-48,54,f,8);t(a,44,94+i*66,32,'#13233f');t(d,w-44,94+i*66,28,'#13233f','right',600)})});
 cl('eex',(w,h)=>{b(0,0,w,h,'#c4211b');b(6,6,w-12,h-12,'#c4211b');c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(9,9,w-18,h-18);b(48,40,28,56,'#fff',8);b(54,24,16,18,'#fff')});
 // telão das regionais, TV do cronograma e placa do armário
 cl('ebr',(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#eaf5fb');g.addColorStop(1,'#cfe4f0');b(0,0,w,h,g);lg(24,24,130);t('Nossas',28,140,58,'#1b3a72');t('equipes',28,196,58,'#1b3a72');t('5 regionais, um time só',28,250,25,'#3a5274','left',600);c.fillStyle='#9fb4bf66';for(const k of[1,2]){c.fillRect(w*k/3-1,0,2,h);c.fillRect(0,h*k/3-1,w,2)}});
 cl('ecr',(w,h)=>{b(0,0,w,h,'#f8fafb');b(0,0,w,54,'#13233f');t('Cronograma anual de inventários',20,29,34,'#fff');const m='JFMAMJJASOND';for(let i=0;i<12;i++){t(m[i],56+i*44.5,80,22,'#4b5870','center',600);b(34+i*44.5,98,1.5,226,'#dfe4e8')}[['#1b4f9c',0,2],['#0b7a43',1,3],['#ffc81e',3,2],['#c4551a',5,3],['#6b3a8c',7,2],['#0f8a96',9,3]].forEach(([f,a,n],i)=>b(38+a*44.5,108+i*36,n*44.5-8,24,f,6))});
 cl('earm',(w,h)=>{b(0,0,w,h,'#13233f');t('ARMÁRIO DO TIME',w/2,h/2+2,56,'#ffc81e','center')});
 // armários
 cl('ela',(w,h)=>{b(0,0,w,h,'#7d858c');const f=['#ee7a1e','#d5d9db','#aeb5ba','#e9ecec'];for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=i*w/8+2,y=j*h/8+2;b(x,y,w/8-4,h/8-4,f[(R()*4)|0],2);b(x+w/8-14,y+22,4,12,'#4c555c')}});
 // telas dos computadores
 const cab=(w,s,f)=>{b(0,0,w,205,'#f6f8fa');b(0,0,w,34,f);t(s,12,18,23,'#fff')};
 cl('et0',w=>{cab(w,'Ajustes de inventário','#1b4f9c');for(let i=0;i<6;i++){b(10,44+i*26,w-20,22,i%2?'#e8edf2':'#fff');t(['Centro A','Centro B','Centro C','Centro D','Centro E','Centro F'][i],18,55+i*26,17,'#13233f','left',600);t(['−2','−1','−3','+4','−1','−6'][i],150,55+i*26,18,'#a3271c');b(w-78,47+i*26,60,16,i===2?'#ffc81e':'#52a86d',5)}});
 cl('et1',w=>{cab(w,'Morosidade','#0b7a43');[150,96,60,38,74].forEach((v,i)=>{b(28+i*58,192-v*.92,42,v*.92,['#52a86d','#9cc55a','#ffc81e','#ee9a2e','#c4401f'][i],3)});b(18,192,w-36,2,'#5a6672')});
 cl('et2',w=>{cab(w,'Reclassificação contábil','#6b3a8c');for(const[x,s]of[[14,'Conta A'],[w-134,'Conta B']]){b(x,50,120,136,'#fff',6);b(x,50,120,28,'#e4dcec',6);t(s,x+60,65,20,'#3b2350','center')}for(let i=0;i<3;i++){b(26,92+i*28,80,14,'#c9b9d8',3);b(w-122,92+i*28,80,14,i===1?'#52a86d':'#c9b9d8',3)}c.strokeStyle='#ee7a1e';c.lineWidth=7;c.beginPath();c.moveTo(142,126);c.lineTo(178,126);c.moveTo(168,114);c.lineTo(181,126);c.lineTo(168,138);c.stroke()});
 cl('et3',w=>{cab(w,'Mudas no campo','#2c8b4c');for(let j=0;j<3;j++)for(let i=0;i<9;i++){const x=28+i*34,y=92+j*46;b(x-2,y-12,4,20,'#6a4a2c');folha(x,y-8,24,-.8,'#38a05a');folha(x,y-8,24,.8,'#2c8b4c');folha(x,y-14,24,0,'#4fb56d')}});
 cl('et4',w=>{cab(w,'Saldo TPEC','#8c1f3a');for(let i=0;i<5;i++){b(10,46+i*31,w-20,26,i%2?'#f1e6e9':'#fff');b(18,52+i*31,14,14,'#c4211b',3);b(42,54+i*31,90+i*14%60,10,'#77818c',3);b(w-90,54+i*31,64,10,'#13233f',3)}});
 cl('et5',w=>{cab(w,'E-mail','#13233f');for(let i=0;i<6;i++){b(10,44+i*26,w-20,22,i?'#fff':'#dbe8f6');b(18,50+i*26,70,9,'#4b5870',3);b(100,50+i*26,110+i*37%80,9,'#9aa5b2',3)}});
 texE=gl.createTexture();usaTex(texE);gl.activeTexture(gl.TEXTURE6);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,C);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);
 for(const[a,e]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAX_LEVEL,5]])gl.texParameteri(gl.TEXTURE_2D,a,e);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.activeTexture(gl.TEXTURE0);C.width=C.height=1}

function montaE(){if(Es)return;const S=seed;seed=515;pintaE();Es={};const BR=0xeef0ef,CZ=0x8fa0b4,LR=0xe0701c,AM=0xf0a81c,PT=0x23272c,GF=0x3b4148,H=2.9;stE=[];
 const st=(x,z,sx,sz)=>stE.push({cx:x,cz:EZ+z,hx:sx/2,hz:sz/2,h:0}),pl=(b,x0,z0,x1,z1,y,c,m,s=1)=>b.poly([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[(x0+x1)/2,y-s,(z0+z1)/2],hex(c),m);
 Es.piso=new Mesh(b=>{pl(b,-9,-27,9,-1,0,0x8a9095,25);pl(b,-7,-1,7,12.5,0,0x7a5f49,27);
  // faixa clara e curva no piso da recepção
  const P_=[];for(let i=0;i<=18;i++){const u=i/18;P_.push([lerp(-7,7,u),2.0+1.1*sin(u*4.2+.6)])}for(let i=0;i<18;i++){const[a,z]=P_[i],[d,y]=P_[i+1];b.poly([[a,.006,-1],[d,.006,-1],[d,.006,y],[a,.006,z]],[a,-1,0],hex(0xa9abaa),25)}});Es.piso.sol=1;
 Es.teto=new Mesh(b=>{pl(b,-9,-27,9,-1,H,0xe9ebeb,26,-1);pl(b,-7,-1.1,7,12.5,3.75,0x2a313c,0,-1);
  // forro branco curvo sobre o balcão e a parede da logo
  const disco=(cx,cz,rx,rz,y,h,n=40)=>{const p=i=>{const a=i/n*2*PI;return[cx+cos(a)*rx,cz+sin(a)*rz]};for(let i=0;i<n;i++){const[a,z]=p(i),[d,w]=p(i+1);b.poly([[cx,y,cz],[a,y,z],[d,y,w]],[cx,y+1,cz],hex(0xe9edf0),0);b.poly([[a,y,z],[d,y,w],[d,y+h,w],[a,y+h,z]],[cx,y,cz],hex(0xdfe4e8),0)}};disco(6.2,6.4,4.4,4.6,3.02,.3);disco(-4.6,-.6,4.4,2.5,3.1,.25);
  // luminárias: redondas, embutidas e lineares penduradas
  for(const[x,z,r]of[[4.5,6.6,.62],[3.6,3.3,.48]]){b.cyl(x,2.86,z,r,.3,1,0xf4f5f4,{n:30});b.cyl(x,2.705,z,r*.84,.012,1,0xffffff,{n:30,m:2});b.cyl(x,2.98,z,.02,.2,1,0x9aa3aa)}
  for(const[x,z]of[[-6,.6],[-4.6,.9],[-3.2,.7],[-1.9,.2]])b.cyl(x,3.094,z,.09,.012,1,0xffffff,{n:16,m:2});
  for(const[x,z,a,l,y]of[[-5,8.9,.35,2.4,3.1],[-2.2,7.4,-.5,2.6,3.2],[-4.4,5.4,.9,2.0,3.3],[-.6,9.9,.2,2.6,3.05],[-.2,5.2,-.25,2.4,3.25],[-2.4,3.4,.5,2.2,3.35],[1.0,2.2,-.6,2.0,3.3],[1.4,8.0,1.1,1.9,3.2],[2.6,.6,.15,2.0,3.35],[5.4,.5,-.3,2.0,3.3]]){b.box(x,y,z,l,.055,.055,0xffffff,{r:RY(a),m:2});b.box(x,y+.045,z,l+.05,.05,.07,0x1b1f25,{r:RY(a)});for(const s of[-1,1])b.box(x+cos(a)*s*l*.42,(y+3.75)/2,z-sin(a)*s*l*.42,.012,3.75-y,.012,0x9aa3aa)}
  for(let z=0;z<12;z+=1.9)b.box(0,3.62,z,14,.09,.16,0x363e4a);b.cyl(-1,3.5,6,.11,12,2,0x3f4855,{n:12});b.cyl(-6,3.52,6,.08,12,2,0x4a5462,{n:10});
  // ar-condicionado do salão
  for(const[x,z,a]of[[8.55,-6,0],[8.55,-15,0],[-8.55,-11,0]]){b.box(x,2.55,z,.75,.3,1.7,0xe2e5e4,{b:.05});b.box(x-.38*sign(x),2.47,z,.02,.06,1.5,0x59636b)}
  for(let i=0;i<6;i++){b.cyl(0,H-.03,-3.4-i*4.4,.07,.05,1,0xf4f5f4,{n:12});b.cyl(0,H-.07,-3.4-i*4.4,.03,.05,1,0xc4211b,{n:8})}});Es.teto.sol=1;
 Es.par=new Mesh(b=>{const w=(x0,z0,x1,z1,y0,y1,c,m=0)=>b.box((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,abs(x1-x0)||.14,y1-y0,abs(z1-z0)||.14,c,{m});
  // recepção
  w(-7.07,-1,-7.07,12.5,0,3.75,BR);w(7.07,-1,7.07,12.5,0,3.75,BR);w(-7.1,12.57,7.1,12.57,0,3.75,0xdadedf);w(-9,-1,-.35,-1,0,3.75,BR);w(2.75,-1,9,-1,0,3.75,BR);w(-.35,-1,2.75,-1,2.5,3.75,BR);
  for(const x of[-.35,2.75])b.box(x,1.25,-1,.1,2.5,.24,0x39434d);b.box(1.2,2.5,-1,3.2,.1,.24,0x39434d);qd(b,[1.2,2.8,-.91],[1.0,0,0],[0,.26,0],'epl',[0,0,1],17);qd(b,[1.2,2.7,-1.09],[-.7,0,0],[0,.18,0],'epl',[0,0,-1],17);
  qd(b,[-3.6,1.95,-.92],[1.75,0,0],[0,.4375,0],'elg',[0,0,1],17);qd(b,[4.95,1.8,-.9],[1.95,0,0],[0,1.35,0],'eve',[0,0,1],28);b.box(4.95,1.8,-.93,3.98,2.78,.04,0x1b2a20);
  // telão
  b.box(-6.93,1.72,5.5,.14,3.0,4.9,0x14171b);qd(b,[-6.85,1.72,5.5],[0,0,-2.33],[0,1.4,0],'epv',[1,0,0],28);
  // janelas e bancada de madeira
  qd(b,[6.98,1.95,5.4],[0,0,5.2],[0,1.15,0],'ejn',[-1,0,0],28);b.box(6.7,.45,5.4,.6,.9,10.4,0xa8794e,{m:27});b.box(6.66,.93,5.4,.7,.06,10.5,0xc39a6b);for(let i=0;i<6;i++)b.box(6.66,1.0,1.6+i*1.3,.5,.09,.8,[0xd9622b,0x2f6fae,0xe9b81c,0x8c2f4a,0x2f8a5a,0xd9622b][i],{b:.04});
  // porta de entrada em vidro
  b.box(0,1.2,12.48,2.6,2.4,.05,0x9fb8c4,{m:4});for(const x of[-1.35,0,1.35])b.box(x,1.25,12.44,.08,2.5,.1,0x39434d);b.box(0,2.5,12.44,2.8,.1,.1,0x39434d);
  // salão: parede direita azul com faixa laranja, esquerda branca com armários, fundo com painel
  w(9.07,-27,9.07,-1,0,1.95,CZ);w(9.07,-27,9.07,-1,1.95,H,LR);w(-9.07,-27,-9.07,-1,0,H,BR);w(-9,-27.07,9,-27.07,0,H,BR);b.box(8.98,1.95,-14,.05,.05,26,0x6d7d91);
  for(let i=0;i<3;i++){const z=-15.4-i*3.2;b.box(-8.75,.95,z,.5,1.9,3.1,0x6f787f);qd(b,[-8.49,.95,z],[0,0,-1.53],[0,.93,0],'ela',[1,0,0],17)}
  qd(b,[-8.94,1.62,-7.4],[0,0,-2.6],[0,1.05,0],'emu',[1,0,0],17);b.box(-9,1.62,-7.4,.04,2.2,5.3,0x39434d);
  for(const x of[-5.2,0,5.2]){qd(b,[x,1.55,-26.92],[2.2,0,0],[0,1.12,0],'ejn',[0,0,1],28);b.box(x,1.55,-27,4.6,2.4,.1,0x39434d)}
  // porta, copiadora, lixeiras, água, extintor, hidrante
  b.box(8.96,1.05,-9.2,.08,2.1,.95,0x22262b);b.box(8.92,1.05,-9.55,.05,.12,.04,0xc9d0d4);b.box(8.98,1.08,-9.2,.06,2.26,1.12,0x6d7d91);b.box(8.94,1.05,-9.2,.08,2.1,.95,0x22262b);
  b.box(8.5,.42,-6.4,.68,.84,.72,0xe4e7e7,{b:.03});b.box(8.5,.98,-6.4,.66,.28,.7,0x3a4249,{b:.03});b.box(8.45,1.18,-6.4,.6,.12,.66,0xe4e7e7,{b:.03});b.box(8.18,1.03,-6.2,.03,.12,.2,0x4c9be0,{m:2});
  [0x2f6fae,0xc4211b,0x2f8a5a].forEach((c,i)=>{b.box(8.68,.42,-7.35-i*.42,.4,.84,.38,c,{b:.04});b.box(8.66,.86,-7.35-i*.42,.42,.08,.4,PT,{b:.02})});
  for(let i=0;i<2;i++){b.cyl(8.7,.24,-10.35-i*.36,.15,.42,1,0x3f7fc4,{n:16,m:4});b.cyl(8.7,.48,-10.35-i*.36,.06,.1,1,0xdfe6ea,{n:12})}
  b.cyl(8.86,1.12,-11.4,.085,.46,1,0xc4211b,{n:16});b.cyl(8.86,1.39,-11.4,.03,.1,1,PT,{n:10});qd(b,[8.98,1.78,-11.4],[0,0,.15],[0,.15,0],'eex',[-1,0,0],17);
  b.box(8.78,.95,-13.2,.44,1.5,.85,0xb3231d,{b:.03});b.box(8.55,1.2,-13.2,.02,.5,.5,0xe9ecec);b.box(8.55,.65,-13.2,.02,.34,.6,0x8c1815);
  b.cyl(8.72,1.95,-14.5,.085,1.95,1,0xb3231d,{n:16});b.cyl(8.72,.5,-14.5,.085,1.0,1,0x2456a6,{n:16});for(const s of[-1,1]){b.cyl(8.72,1.25,-14.5+s*.22,.06,.4,2,0xe9b81c,{n:12});b.cyl(8.72,1.25,-14.5+s*.44,.1,.05,2,0xe9b81c,{n:14})}
  // colunas amarelas
  for(const[x,z]of[[-4.2,-12.6],[3.6,-12.6],[-4.2,-21.4],[3.6,-21.4]]){b.box(x,H/2,z,.72,H,.72,AM,{b:.02});b.box(x,.09,z,.76,.18,.76,0x565e66)}
  b.box(-3.8,1.62,-12.6,.07,.86,1.48,0x14171b,{b:.015});qd(b,[-3.76,1.62,-12.6],[0,0,-.71],[0,.4,0],'ecr',[1,0,0],28);qd(b,[3.22,1.62,-12.6],[0,0,.33],[0,.185,0],'eqd',[-1,0,0],17);
  for(const[a,z,d,y]of[[-9,-26.95,9,-26.95],[-9,-1.12,-.4,-1.12],[2.8,-1.12,9,-1.12]])w(a,z,d,y,0,.09,0x565e66)});Es.par.sol=1;
 /* móveis da recepção */
 Es.rec=new Mesh(b=>{const V=0x2f4038,G=0x39404a,bx=(x,y,z,w,h,d,c)=>b.box(x,y,z,w,h,d,c,{b:.045});
  for(const[x,z,c]of[[-4.8,4.4,V],[-3.75,4.4,G],[-2.7,4.4,G]])bx(x,.23,z,1.0,.46,1.35,c);b.box(-4.8,.47,4.4,.9,.025,1.2,0x9a7350);
  for(const[x,z,c,h]of[[-5.2,1.1,V,.46],[-4.1,1.1,V,.46],[-3.0,1.3,G,.46],[-2.0,1.0,G,.44]])bx(x,h/2,z,1.0,h,1.0,c);bx(-4.65,.68,.55,2.1,.5,.22,V);b.cyl(-2.95,.58,1.3,.035,.22,1,0x9cc6ea,{n:12,m:4});
  // totem laranja
  bx(-.95,.03,.35,.95,.06,.6,0xc4551a);b.box(-.95,1.05,.3,.78,2.0,.16,0xd9601d,{b:.03});qd(b,[-.95,1.16,.385],[.31,0,0],[0,.6,0],'eto',[0,0,1],28);b.cyl(-6.6,.36,.0,.09,.5,1,0xc4211b,{n:16});b.cyl(-6.6,.66,.0,.03,.1,1,PT,{n:8});
  // balcão branco curvo
  const n=26,p=(i,r)=>{const a=lerp(PI*.62,PI*1.42,i/n);return[6.4+cos(a)*r*1.0,6.2+sin(a)*r*1.15]};for(let i=0;i<n;i++){const A=p(i,3.0),B=p(i+1,3.0),C=p(i+1,2.3),D=p(i,2.3),Q=(u,v,y0,y1)=>b.poly([[u[0],y0,u[1]],[v[0],y0,v[1]],[v[0],y1,v[1]],[u[0],y1,u[1]]],[6.4+(u===A?0:-9),.5,6.2],hex(0xf1f3f3),0);const lo=p(i,2.86),lp=p(i+1,2.86);b.poly([[lo[0],0,lo[1]],[lp[0],0,lp[1]],[B[0],1.04,B[1]],[A[0],1.04,A[1]]],[6.4,.5,6.2],hex(0xeceff0),0);b.poly([[A[0],1.04,A[1]],[B[0],1.04,B[1]],[C[0],1.04,C[1]],[D[0],1.04,D[1]]],[6.4,0,6.2],hex(0xf8f9f9),0);b.poly([[D[0],0,D[1]],[C[0],0,C[1]],[C[0],1.04,C[1]],[D[0],1.04,D[1]]],[p(i,3.5)[0],.5,p(i,3.5)[1]],hex(0xd6dbdd),0)}
  for(const[i,c]of[[7,0xc77a52],[9,0xe9e6dc]]){const[x,z]=p(i,2.65);b.cyl(x,1.1,z,.07,.12,1,c,{n:14});for(let k=0;k<9;k++){const a=k*.7;b.sph(x+cos(a)*.05,1.2+k%3*.03,z+sin(a)*.05,.04,[0x4d8a4c,0x3b7040][k%2],{n:7,k:5,s:[.7,1.5,.7]})}}
  {const[x,z]=p(15,2.62);b.box(x,1.05,z,.42,.02,.3,0x2b3036,{r:RY(PI/2)});b.box(x-.14,1.19,z,.02,.28,.44,0x2b3036)}
  // poltronas amarelas e mesinhas
  for(const[x,z,a]of[[5.3,1.0,.5],[5.5,10.6,2.4]]){b.m=mul(T(x,0,z),RY(a));{const Q=(u,v)=>[sin(u)*(.34+.12*v),.44+v*(.40-.12*abs(u)/1.9),-cos(u)*(.34+.14*v)*.95];for(let i=0;i<16;i++)for(let k=0;k<4;k++){const a=lerp(-1.9,1.9,i/16),d=lerp(-1.9,1.9,(i+1)/16),A=[Q(a,k/4),Q(d,k/4),Q(d,(k+1)/4),Q(a,(k+1)/4)];b.poly(A,[0,.7,-2*cos(a)-.0],hex(0xe3b01f),0);b.poly(A,[sin(a)*9,.6,-cos(a)*9],hex(0xd6a31a),0)}}b.cyl(0,.43,.02,.4,.09,1,0xecbb2a,{n:22});for(const[c,d]of[[-.25,-.22],[.25,-.22],[-.25,.26],[.25,.26]])b.cyl(c,.2,d,.014,.42,1,0xc9d0d4);b.m=I4()}
  b.cyl(6.0,.42,1.7,.3,.03,1,0xf4f5f4,{n:24});b.cyl(6.0,.2,1.7,.025,.42,1,0x9aa3aa)});
 /* armário do time: o que se leva para o campo, com uns intrusos no meio */
 Es.arm=new Mesh(b=>{const X=-6.75,Z=-1.38,MD=0xb98a58,M2=0x9c7146,MET=0xaeb5ba;b.box(X,1.08,Z+.25,2.1,2.16,.03,MD);for(const x of[-1.04,0,1.04])b.box(X+x,1.08,Z,.04,2.16,.54,M2);for(const y of[.04,2.15])b.box(X,y,Z,2.12,.05,.56,M2);for(const y of[.62,1.12,1.6])b.box(X+.52,y,Z,1.0,.03,.5,MD);b.box(X-.52,1.72,Z,1.0,.03,.5,MD);b.cyl(X-.52,1.58,Z,.014,.98,0,MET,{n:10});
  qd(b,[X,2.36,Z-.24],[-.72,0,0],[0,.19,0],'earm',[0,0,-1],17);b.box(X,2.36,Z-.22,1.48,.41,.03,0x0d1830);
  // coletes no cabide
  for(let i=0;i<3;i++){const x=X-.82+i*.3;b.box(x,1.1,Z-.02,.07,.62,.38,0x14204a,{b:.03});b.box(x,1.0,Z-.02,.076,.055,.386,0xd3ee48);b.box(x,.93,Z-.02,.076,.04,.386,0xd9dbd6);cano(b,[[x,1.40,Z-.16],[x,1.5,Z-.02],[x,1.40,Z+.12]],.008,MET);b.cyl(x,1.535,Z-.02,.006,.08,1,MET,{n:6})}
  // capacetes, coletores, boné, fone, botinas, chinelo
  const cap=(x,y,z)=>{b.sph(x,y,z,.135,0xf4f5f4,{n:18,k:9,half:1,s:[.95,1,1.12],m:4});b.box(x,y+.012,z-.125,.22,.016,.11,0xf4f5f4,{b:.007})};cap(X-.76,1.74,Z-.04);cap(X-.3,1.74,Z-.04);
  for(const u of[-.2,.02]){b.box(X+.52+u,1.70,Z-.06,.085,.16,.05,0x23272c,{b:.012});b.box(X+.52+u,1.72,Z-.087,.066,.09,.004,0x7ec4e8);b.box(X+.52+u,1.65,Z-.087,.06,.035,.004,0xf0a81c)}
  b.sph(X+.3,1.14,Z,.10,0xd9601d,{n:16,k:8,half:1,s:[1,1.05,1.05]});b.box(X+.3,1.148,Z-.13,.15,.012,.13,0xc4551a,{b:.005});
  cano(b,Array.from({length:9},(_,i)=>{const a=i/8*PI;return[X+.76+cos(a)*.09,1.2+sin(a)*.11,Z]}),.011,0x23272c);for(const u of[-1,1])b.cyl(X+.76+u*.09,1.2,Z,.042,.04,0,0x3a4249,{n:14});
  for(const u of[-.82,-.62,-.4,-.2]){b.box(X+u,.13,Z-.05,.1,.07,.27,0xc08a4a,{b:.03});b.box(X+u,.21,Z+.04,.095,.14,.12,0xb27c3e,{b:.025});b.box(X+u,.085,Z-.05,.105,.02,.28,0x2b2622)}
  for(const u of[.36,.5]){b.box(X+u,.645,Z-.04,.085,.02,.24,0x2f8ac4,{b:.008});cano(b,[[X+u-.035,.66,Z],[X+u,.69,Z-.07],[X+u+.035,.66,Z]],.008,0x1b4f7a)}});
 /* cadeira de escritório, notebook e mesa: uma malha para cada, repetida */
 const cad=c=>new Mesh(b=>{b.box(0,.47,.02,.48,.09,.46,c,{b:.04});b.box(0,.415,.02,.4,.03,.38,PT);b.box(0,.8,-.27,.44,.5,.075,c,{b:.035,r:RX(-.13)});b.box(0,.56,-.26,.07,.3,.03,PT,{r:RX(-.1)});for(const s of[-1,1]){b.box(s*.275,.68,-.01,.06,.03,.27,PT,{b:.012});b.box(s*.275,.57,-.05,.035,.22,.05,PT)}b.cyl(0,.27,0,.028,.3,1,0x4b5259,{n:12});for(let i=0;i<5;i++){const a=i/5*2*PI+.3;b.box(sin(a)*.15,.095,cos(a)*.15,.045,.035,.3,PT,{r:RY(a),b:.01});b.cyl(sin(a)*.29,.035,cos(a)*.29,.034,.05,0,0x17191c,{n:10})}});
 Es.cad=[cad(0x2a2e33),cad(0x6d747b)];
 Es.nb=new Mesh(b=>{b.box(0,.012,0,.36,.02,.25,0x2b2f34,{b:.006});b.box(0,.0235,-.045,.31,.003,.12,0x121417);for(let i=0;i<4;i++)b.box(0,.0255,-.085+i*.027,.30,.002,.019,0x32373d);b.box(0,.0235,.07,.09,.002,.05,0x3a4046);b.box(0,.145,-.165,.36,.24,.012,0x2b2f34,{r:RX(-.24),b:.005})});
 Es.tela=[0,1,2,3,4,5].map(i=>new Mesh(b=>{b.m=mul(T(0,.145,-.165),RX(-.24));qd(b,[0,.004,.0085],[.166,0,0],[0,.108,0],'et'+i,[0,0,1],28);b.m=I4()}));
 // fileiras de mesas: tampo claro, pés, e a divisória fica para depois por ser transparente
 const FL=[[-4.2,-4.6,-11.9],[-4.2,-13.4,-20.6],[3.6,-4.6,-11.9],[3.6,-13.4,-20.6]];
 Es.mes=new Mesh(b=>{for(const[x,a,z]of FL){const l=a-z,m=(a+z)/2;b.box(x,.735,m,1.5,.035,l,0xeff0ec,{b:.008});b.box(x,.68,m,1.3,.06,l-.2,0xcfd3d3);for(const u of[a-.06,m+.5,z+.06])for(const s of[-1,1])b.box(x+s*.68,.36,u,.05,.72,.05,0xdfe2e2);b.box(x,.5,m,.03,.36,l-.3,0xd9dcdc);
   b.box(x,.77,m,.05,.03,l,0x8a9299);
   // coisas em cima da mesa
   for(let i=0;i<5;i++){const u=a-.7-i*1.4;for(const s of[-1,1]){const k=rnd(),px=x+s*(.42+rnd()*.12),pz=u+.52*(rnd()<.5?1:-1);if(k<.3){b.cyl(px,.8,pz,.036,.09,1,[0xf4f5f4,0xd9622b,0x2f6fae][rnd()*3|0],{n:14});b.box(px+.045,.8,pz,.02,.045,.01,0xf4f5f4)}else if(k<.6){for(let q=0;q<3;q++)b.box(px-s*.05,.757+q*.004,pz,.21,.004,.29,q%2?0xf9faf9:0xe9ecee,{r:RY(rnd()*.4)});b.box(px,.772,pz,.012,.01,.14,0x1b4f9c,{r:RY(.8)})}else if(k<.72){b.cyl(px,.86,pz,.032,.21,1,[0xb3231d,0x2c8b4c,0x39434d][rnd()*3|0],{n:14})}else if(k<.8){b.cyl(px,.8,pz,.05,.1,1,0xe9e6dc,{n:12});for(let q=0;q<8;q++)b.sph(px+cos(q)*.04,.9+q%3*.035,pz+sin(q)*.04,.034,0x47804a,{n:6,k:4,s:[.7,1.6,.7]})}}}}});
 Es.reg=new Mesh(b=>qd(b,[-6.83,1.72,5.5],[0,0,-2.33],[0,1.4,0],'ebr',[1,0,0],28));Es.reg.sol=1;
 Es.div=new Mesh(b=>{for(const[x,a,z]of FL)for(let i=0;i<5;i++){const u=a-.73-i*1.46;b.box(x,.95,u,.014,.36,1.36,0xff8a14)}});
 Es.cap=new Mesh(b=>{b.sph(0,0,0,.14,0xf4f5f4,{n:18,k:9,half:1,s:[.95,1,1.15],m:4});b.box(0,.012,.13,.23,.016,.12,0xf4f5f4,{b:.007});b.box(0,.12,0,.035,.045,.26,0xe9ecec,{b:.01})});
 /* colisões */
 for(const[x,a,z]of FL)st(x,(a+z)/2,2.75,a-z+.1);for(const[x,z]of[[-4.2,-12.6],[3.6,-12.6],[-4.2,-21.4],[3.6,-21.4]])st(x,z,.8,.8);st(-4.7,-1,8.7,.3);st(5.9,-1,6.3,.3);st(-3.75,4.4,3.2,1.4);st(-3.6,.95,4.3,1.4);st(-.95,.3,.95,.55);st(4.6,6.2,2.6,6.6);st(-8.75,-18.6,.6,9.8);st(8.6,-8.6,.9,8);st(-6.75,-1.38,2.2,.7);
 seed=S}

function cenarioE(now){const M=T(0,0,EZ),lb=camAtual[2]>EZ-1.2,ve=(x,y,z,r)=>vis(x,y,EZ+z,r);put(Es.piso,M);put(Es.teto,M);put(Es.par,M);if(lb||ve(0,1,4,4))put(Es.rec,M);put(Es.mes,M);
 const cadeira=(x,z,h,c)=>{if(ve(x,.5,z,.8))put(Es.cad[c],mul(T(x,0,EZ+z),RY(h)))},nb=(x,z,s,t)=>{if(!ve(x,.8,z,.6))return;const N=mul(T(x,.755,EZ+z),RY(s*PI/2));put(Es.nb,N);put(Es.tela[t],N)};
 for(const[x,z0]of[[-4.2,-5.6],[-4.2,-14.4],[3.6,-5.6],[3.6,-14.4]])for(let i=0;i<5;i++)for(const s of[-1,1]){const z=z0-i*1.4+(x>0&&z0>-9?0:0),n=(i*7+(s>0?3:0)+(x>0?5:0)-z0|0),p=PO.findIndex(q=>abs(q.x-x-s*1.13)<.08&&abs(q.z-z)<.1);
   if(p>=0){cadeira(PO[p].x+s*.05,z,-s*PI/2,p&1);nb(x+s*.46,z,s,PO[p].t)}else{cadeira(x+s*(1.05+(n%3)*.12),z+((n*5)%7-3)*.03,-s*PI/2+((n*3)%9-4)*.13,n&1);if(n%4)nb(x+s*.44,z,s,5)}}
 put(Es.cap,mul(T(-3.75,.755,EZ-7.95),RY(1.2)));if(mapaE)put(Es.reg,M);if(ve(-6.7,1,-1.4,1.8))put(Es.arm,M);
 const fala=k=>st==='fala'&&quemFala===k;
 if(RP.rec&&!RP.rec2)RP.rec2=irmao(RP.rec);if(PJ.anim.eu_senta)for(const p of PO){if(!RP[p.k]||!ve(p.x,1,p.z,1.2))continue;const a=Math.atan2(P.x-p.x,P.z-(EZ+p.z)),h=-p.s*PI/2,o=hypot(P.x-p.x,P.z-EZ-p.z)<1.9;gente3(p.k,{x:p.x+p.s*.02,z:EZ+p.z,h,senta:1,digita:1,olha:o?clamp(wrap(a-h),-1.1,1.1):0})}
 if(RP.rec&&lb)gente3('rec',{x:5.05,z:EZ+7.1,h:-1.75,olha:clamp(wrap(Math.atan2(P.x-5.05,P.z-EZ-7.1)+1.75),-.9,.9),fala:fala('rec')})}
const divisoriaE=()=>put(Es.div,T(0,0,EZ),[.86,.30,.0,2.4]);
const salaE=z=>z<EZ-1?[-8.8,8.8,EZ-26.7,EZ-1.2]:[-6.8,6.8,EZ-.8,EZ+12.2];
function cameraE(dt,fov,off,port){const s=sin(camA),c=cos(camA),[x0,x1,z0,z1]=salaE(P.z),vao=x=>x>.0&&x<2.4;let D=port?3.0:2.8;
 while(D>.9){const x=P.x-s*D,z=P.z-c*D,o=x>x0&&x<x1&&z>z0&&z<z1,k=(P.z-(EZ-1))*(z-(EZ-1))<0,q=P.x+(x-P.x)*(P.z-(EZ-1))/((P.z-z)||1e-3);if(o||k&&vao(q)&&abs(x)<6.6||abs(P.z-EZ+1)<.5&&vao(P.x)&&abs(x)<6.6)break;D-=.12}
 const e=[P.x-s*D,1.98,P.z-c*D],t=[P.x+s*1.5,1.28+(port?.12:0),P.z+c*1.5];if(camE){camE=camE.map((v,i)=>damp(v,e[i],9,dt));camT=camT.map((v,i)=>damp(v,t[i],12,dt))}else{camE=e;camT=t}return{e:camE,t:camT,fov:fov*PI/180,off:port&&st==='fala'?.2:off}}
const guiaE=m=>{const o=[[P.x,P.z]],a=P.z>EZ-1,b=m.z>EZ-1;if(a!==b){if(a?P.z>EZ+.5:P.z<EZ-2.4)o.push([1.2,EZ-(a?.2:1.9)]);o.push([1.2,EZ-(a?1.9:.2)])}const l=o[o.length-1];if(b&&l[1]>EZ+6&&m.z<EZ+3)o.push([1.4,EZ+6]);o.push([m.x,m.z]);return o};
/* a analista anda junto, um passo atrás */
function passoE(dt){if(!segueE||!Mt)return;const s=sin(P.h),c=cos(P.h),A=P.z<EZ-1,B=Mt.z<EZ-1;if(A!==B){mpos=[1.6,EZ-1+(abs(Mt.x-1.6)>.5&&abs(Mt.z-EZ+1)>.9?(B?-1:1):(A?-1.1:1.1))];return}
 let x=P.x-c*1.05+s*.55,z=P.z+s*1.05+c*.55;if(A){if(x<-2||x>1.4){x=P.x+c*1.05+s*.55;z=P.z-s*1.05+c*.55}x=clamp(x,-2,1.4);z=clamp(z,EZ-26,EZ-1.6)}else x=clamp(x,-1.8,2.4);if(hypot(x-P.x,z-P.z)<.8)return;if(hypot(x-mpos[0],z-mpos[1])>(VA>.3?.15:.9))mpos=[x,z]}

/* ---- roteiro ---- */
const FN0=['Chegada','Regionais','Cronograma','Papéis','Amanhã'],REG=[
 {n:'São Paulo',uf:['SP'],p:[[279,291]],t:'É a nossa casa, onde você está agora. Daqui sai a equipe do inventário de amanhã.'},
 {n:'Aramuc',uf:['ES','BA'],p:[[339,254],[347,237]],t:'É como a gente chama <b>Aracruz</b> (ES) e <b>Mucuri</b> (BA) juntas: uma equipe para as duas.'},
 {n:'Três Lagoas',uf:['MS'],p:[[225,264]],t:'No Mato Grosso do Sul, bem na divisa com São Paulo.'},
 {n:'Ribas',uf:['MS'],p:[[204,260]],t:'Ribas do Rio Pardo, também no Mato Grosso do Sul.'},
 {n:'Maranhão',uf:['MA'],p:[[267,111]],t:'É a nossa equipe mais ao norte do país.'}];
const deitado=()=>innerWidth>=innerHeight,TOPE={porta:t=>{const k=sua(clamp(t/7,0,1));return[[lerp(1.2,.4,k),1.9,EZ+lerp(11.8,10.2,k)],[lerp(-1.4,-2.2,k),1.45,EZ+2]]},
 oi:t=>[[-1.0+sin(t*.2)*.1,1.62,EZ+(deitado()?8.7:9.3)],[-2.1,deitado()?1.35:1.2,EZ+7.3]],
 painel:t=>deitado()?[[-2.2,1.7,EZ+7.2-t*.03],[-6.8,1.7,EZ+5.6]]:[[1.0-t*.04,1.7,EZ+5.5],[-6.8,1.5,EZ+5.5]],
 mapa:()=>deitado()?[[-1.35,1.45,EZ+5.5],[-6.8,1.18,EZ+5.5]]:[[-1.75,1.72,EZ+4.5],[-6.8,1.72,EZ+4.5]],
 salao:t=>{const k=sua(clamp(t/9,0,1));return[[-.35,2.2,EZ-lerp(1.6,4.4,k)],[-.35,1.05,EZ-14]]},
 tv:()=>deitado()?[[-1.75,1.6,EZ-12.4],[-3.8,1.38,EZ-12.6]]:[[-1.0,1.62,EZ-12.5],[-3.8,1.55,EZ-12.6]],
 armario:()=>deitado()?[[-6.0,1.55,EZ-5.0],[-6.65,1.0,EZ-1.6]]:[[-6.2,1.5,EZ-5.5],[-6.6,1.02,EZ-1.6]],
 fim:t=>[[-5.6,1.6,EZ-5.4],[-6.8,1.15,EZ-2]]};
const camE_=f=>cena3(f),frioE=(x,z,h,mx,mz,mh)=>{if(!frio)return;frio=0;Object.assign(P,{x,z:EZ+z,h});camA=h;camE=null;Mt={x:mx,z:EZ+mz,h:mh};mpos=[mx,EZ+mz]},vaiE=async(id,x,z,t,s,auto)=>{cine=null;camE=null;segueE=1;meta(t,s);let f=0;pend=[{id,x,z:EZ+z,r:1.6,auto,y:2.1,dica:()=>1,f:()=>f=1}];await ate(()=>f);pend=[];segueE=0},
 paraE=()=>{const s=sin(P.h),c=cos(P.h);mpos=[Mt.x,Mt.z]};
/* painel de jogo dentro da caixa de fala: ligar(ok, elemento) monta os toques */
const quadroE=(quem,html,ligar)=>viva(ok=>{st='fala';quemFala='';teclas=[];tFala=performance.now();$('fi').hidden=true;$('fq').textContent=quem;$('ft').innerHTML=html;$('fo').innerHTML='';$('fala').hidden=false;$('fala').scrollTop=0;document.body.classList.add('cf');ligar(v=>{$('fala').hidden=true;document.body.classList.remove('cf');st='joga';ok(v)},$('ft'))}),
 botaoE=(t,f)=>{const b=document.createElement('button');b.className='sg';b.textContent=t;b.onclick=f;$('fo').replaceChildren(b);teclas=[b];b.scrollIntoView({block:'nearest'});return b};

async function e0(){fase(0);limpa();frio=0;segueE=0;Object.assign(P,{x:.2,z:EZ+10.8,h:PI});camA=PI;camE=null;mpos=[-2.2,EZ+7.3];Mt={x:-2.2,z:EZ+7.3,h:1};meta('');
 camE_(TOPE.porta);await diz('rec',`Bom dia${nm()}! Que bom ter você na Suzano. O time de <b>Inventários</b> está à sua espera, ali perto do telão.`);
 cine=null;camE=null;meta('Fale com a analista','Ela está perto do telão');let f=0;pend.push({id:'marta',x:-2.2,z:EZ+7.3,r:2.3,b:'Conversar',y:2.2,dica:()=>1,f:()=>f=1});await ate(()=>f);pend=[];
 camE_(TOPE.oi);await diz('marta',`Oi${nm()}! Eu sou analista de <b>Inventários</b>. Hoje você conhece a nossa área.`);
 camE_(TOPE.painel);await diz('marta','Você sabia que a gente valida <b>cerca de R$ 9 bilhões</b> em estoques, em toda a companhia?');
 await decide('eguard','marta','Agora pense: como garantir que cada item está <b>mesmo</b> onde deveria estar?',[['Confiar no saldo do sistema',0,'O sistema só sabe o que alguém registrou. Se um lançamento ficou para trás, ele mostra errado.'],['Ir até o estoque e comparar com o sistema',1,'É isso que a gente faz! O estoque físico e o saldo contábil têm que caminhar <b>lado a lado</b>.'],['Perguntar para quem cuida do estoque',0,'Ajuda, mas não basta. A validação precisa ser <b>independente</b>, com evidência.']])}

/* o mapa é desenhado por cima do telão, acompanhando a câmera */
const mapaP=(x,y)=>projP([-6.82,1.72+(197-y)*.0066,EZ+4.42-(x-196)*.0066]);let mapaK='';
function pintaMapa(){const S=$('med'),m=mapaE,k=camAtual.map(v=>v.toFixed(3)).join()+innerWidth+m.s+m.v.join();if(k===mapaK&&!S.hasAttribute('hidden'))return;mapaK=k;S.removeAttribute('hidden');const f=v=>v.toFixed(1),sel=REG[m.s],e=clamp(innerWidth/390,.9,1.5),
  cam=u=>MAPA[u].map(a=>{let d='';for(let i=0;i<a.length;i+=2)d+=(i?'L':'M')+mapaP(a[i],a[i+1]).map(f).join(' ');return d+'Z'}).join('');
 let h=Object.keys(MAPA).map(u=>`<path d="${cam(u)}" class="uf${sel&&sel.uf.includes(u)?' on':''}"/>`).join('');
 REG.forEach((r,i)=>{const q=r.p.map(p=>mapaP(...p));if(q[1])h+=`<path d="M${q.map(p=>p.map(f).join(' ')).join('L')}" class="lg"/>`;for(const[x,y]of q)h+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f((i===m.s?7.5:5)*e)}" class="pn${i===m.s?' on':m.v[i]?' ok':''}"/>`;const[x,y]=q[0];h+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(13*e)}" class="tq" data-r="${i}"/>`});
 if(sel){const[x,y]=mapaP(...sel.p[sel.p.length-1]),L=sel.n.length*9.4*e+22,X=clamp(x,L/2+6,innerWidth-L/2-6),Y=y-30*e;h+=`<rect x="${f(X-L/2)}" y="${f(Y-14*e)}" width="${f(L)}" height="${f(28*e)}" rx="8" class="lr"/><text x="${f(X)}" y="${f(Y+6*e)}" class="lt" style="font-size:${f(18*e)}px">${sel.n}</text>`}S.innerHTML=h}
async function e1(){fase(1);limpa();segueE=0;frioE(-1.1,8.4,-2.4,-2.2,7.3,.6);mapaE={s:-1,v:REG.map(()=>0)};camE_(TOPE.mapa);
 await diz('marta','E ninguém faz isso de um lugar só. A gente tem equipe em <b>cinco regionais</b>.',['Ver no mapa']);
 await quadroE('Nossas equipes',`<p id="rgt">Toque nas regionais para conhecer cada uma.</p><div class="chi">${REG.map((r,i)=>`<button data-r="${i}">${r.n}</button>`).join('')}</div>`,(ok,D)=>{const B=[...D.querySelectorAll('.chi button')],toca=i=>{mapaE.s=i;mapaE.v[i]=1;B.forEach((b,k)=>b.className=k===i?'on':mapaE.v[k]?'ok':'');$('rgt').innerHTML=REG[i].t;sfx('bip');if(mapaE.v.every(Boolean)&&!$('fo').firstChild)botaoE('Continuar',()=>{$('med').onclick=null;ok()})};B.forEach((b,i)=>b.onclick=()=>toca(i));$('med').onclick=e=>{const r=e.target.dataset?.r;if(r)toca(+r)}});
 mapaE.s=-1;await diz('marta','Cinco equipes, <b>um time só</b>. Juntas, elas cobrem de matéria-prima, peças e madeira até o produto acabado, no Brasil e no exterior.');mapaE=null}

/* cronograma: escolher por valor, histórico de ajustes e curva ABC */
const CRO=[{n:'Papel acabado',v:90,a:14,c:'A',ok:1},{n:'Aparas',v:3,a:2,c:'C'},{n:'Peças e equipamentos',v:60,a:11,c:'A',ok:1},{n:'Insumos',v:12,a:4,c:'B'}];
async function e2(){fase(2);limpa();mapaE=null;frioE(-1.1,8.4,PI,-2.2,7.3,.6);await vaiE('salao',1.0,-2.6,'Vá até o salão','A analista vai com você',()=>P.z<EZ-1.9);
 camE_(TOPE.salao);await diz('marta','Aqui a gente <b>planeja</b>, <b>executa</b> e cuida das regras dos inventários. No fim, valida a linha de <b>estoques no balanço</b> da empresa.');
 await diz('marta','E tem controle o ano inteiro: material parado, reclassificação contábil, depósito de sinistro. Vem, vou te mostrar como a gente se planeja.');
 await vaiE('tv',-2.0,-12.5,'Vá até a TV','O cronograma está na coluna amarela',()=>P.z<EZ-11.3);camE_(TOPE.tv);
 await diz('marta','Não dá para contar tudo ao mesmo tempo. A gente prioriza por três critérios: <b>valor</b>, <b>histórico de ajustes</b> e <b>curva ABC</b>. Curva A é o que concentra mais valor.');
 let k=0;for(;;){const s=await quadroE('Monte o cronograma',`<p>Escolha <b>dois</b> estoques para entrar primeiro.</p><div class="cro">${CRO.map((c,i)=>`<button data-i="${i}" aria-pressed="false"><b>${c.n}</b><span>Valor <i>R$ ${c.v} mi</i></span><em style="--p:${max(4,c.v/90*100)}%"></em><span>Ajustes no ano <i>${c.a}</i></span><em class="aj" style="--p:${c.a/14*100}%"></em><span>Curva <i class="cv">${c.c}</i></span></button>`).join('')}</div>`,(ok,D)=>{const S=[],B=[...D.querySelectorAll('.cro button')];B.forEach((b,i)=>b.onclick=()=>{const j=S.indexOf(i);if(j>=0)S.splice(j,1);else{if(S.length===2)S.shift();S.push(i)}B.forEach((q,n)=>q.setAttribute('aria-pressed',S.includes(n)));sfx('bip');if(S.length===2)botaoE('Confirmar',()=>ok(S));else{$('fo').innerHTML='';teclas=[]}})});
  const bom=s.every(i=>CRO[i].ok);if(!('ecro'in E.dec))E.dec.ecro=bom?1:0;sfx(bom?'ok':'erro');if(bom)break;const x=CRO[s.find(i=>!CRO[i].ok)];await diz('marta',`<b class="ruim">Repare:</b> ${x.n} é curva ${x.c}, com menos valor e poucos ajustes. Tem outro com mais valor <b>e</b> mais ajustes esperando.`,['Tentar de novo'])}
 await diz('marta','Isso! Mais valor, mais ajustes e curva A entram antes. Assim nasce o <b>Cronograma Anual</b>.');
 await diz('marta','Ele é divulgado para toda a companhia pelo <b>Comunica Suzano</b>. E, todo mês, os gestores dos próximos estoques recebem um e-mail.')}

const PAP=[['Faz o inventário <b>oficial</b>, do cronograma',0,'O oficial é nosso: a gente planeja, conta e valida.'],['Faz o inventário <b>rotativo</b>, ao longo do ano',1,'O rotativo é da operação, no dia a dia do estoque.'],['<b>Organiza e identifica</b> o material no estoque',1,'Quem cuida do estoque todo dia é a área operacional.'],['Valida os <b>estoques no balanço</b> da empresa',0,'Essa é nossa, com base em evidência física.']];
async function e3(){fase(3);limpa();mapaE=null;frioE(-1.6,-12.5,-PI/2,-1.2,-11.4,-2);camE_(TOPE.tv);
 await diz('marta','Agora, uma dúvida que todo mundo tem: <b>quem faz o quê</b>? Eu digo a tarefa, e você diz de quem é.',['Começar']);let er=0;
 await quadroE('Quem faz o quê?','<div id="pap"></div>',(ok,D)=>{let i=0;const vai=()=>{const[t,c,x]=PAP[i];$('fo').innerHTML='';teclas=[];$('pap').innerHTML=`<p class="pn4">${PAP.map((_,k)=>`<i class="${k<i?'ok':k===i?'on':''}"></i>`).join('')}</p><p class="tf">${t}</p><div class="dois"><button data-v="0">Inventários</button><button data-v="1">Área operacional</button></div><p id="pre" aria-live="polite"></p>`;let foi=0;const B=[...$('pap').querySelectorAll('.dois button')];B.forEach((b,v)=>b.onclick=()=>{if(foi)return;const bom=v===c;if(!bom){er=1;sfx('erro');b.className='no';b.disabled=true;$('pre').innerHTML='Ainda não. Pense em quem está no estoque todo dia.';if(v===1)$('pre').innerHTML='Ainda não. Essa pede independência.';return}foi=1;sfx('ok');b.className='si';$('pre').innerHTML=x;botaoE(i<3?'Próxima':'Continuar',()=>{if(++i<4)vai();else ok()})})};vai()});
 E.dec.epap=er?0:1;await diz('marta','É uma parceria: a operação cuida do estoque <b>todo dia</b>, e a gente valida com <b>independência</b>.')}

const EPI=[['Capacete',1],['Boné',0,'Boné não protege. No campo, é <b>capacete</b>.'],['Colete',1],['Fone de ouvido',0,'Com fone, você não ouve a empilhadeira chegando.'],['Coletor',1],['Botina',1],['Chinelo',0,'No galpão tem carga pesada. O pé precisa de proteção.']];
async function e4(){fase(4);limpa();mapaE=null;depois([skI()]);frioE(-1.6,-12.5,0,-1.2,-11.4,0);await vaiE('arm',-6.0,-3.0,'Vá até o armário do time','Fica perto da entrada do salão',()=>hypot(P.x+6.4,P.z-EZ+2.8)<2);
 if(!await garante([skI()],'Separando o seu uniforme…'))return;await escuro(()=>{Object.assign(P,{x:-6.55,z:EZ-2.6,h:PI+.12});mpos=[-7.32,EZ-2.3]});Mt={x:-7.32,z:EZ-2.3,h:PI-.35};cine={t0:tempo,anda:1,furo:0,f:TOPE.armario};
 await diz('marta','Amanhã o trabalho é em campo, então vamos separar o seu material. Escolha o que você <b>precisa levar</b>.',['Escolher']);let er=0,cap=0,col=0;
 await quadroE('O que vai com você?',`<div class="chi epi">${EPI.map((q,i)=>`<button data-i="${i}">${q[0]}</button>`).join('')}</div><p id="pre" aria-live="polite">Faltam 4 itens.</p>`,(ok,D)=>{let n=0;D.querySelectorAll('.epi button').forEach((b,i)=>b.onclick=()=>{if(b.disabled)return;const q=EPI[i];b.disabled=true;if(!q[1]){er=1;b.className='no';sfx('erro');$('pre').innerHTML=q[2];return}b.className='ok';n++;sfx('ok');if(i===0)cap=1;if(i===2)col=1;if(i===4)epiC=1;if(i===0||i===2)vestePecas(cap,col);$('pre').innerHTML=n<4?`${q[0]} no lugar! ${4-n===1?'Falta 1 item':`Faltam ${4-n} itens`}.`:'<b>Uniforme completo!</b>';if(n===4){sfx('win');botaoE('Pronto',()=>ok())}})});
 E.dec.eepi=er?0:1;await diz('marta',`Ficou ótimo${nm()}! Agora sim. <b>Amanhã nós vamos para o nosso primeiro inventário</b>.`,['Até amanhã!']);epiC=0;E.f=5;grava();
 mostraFim(DEC0,FN0,'Primeiro dia concluído. Amanhã tem inventário!','O que você leva de hoje',['A área valida <b>cerca de R$ 9 bilhões</b> em estoques.','São <b>cinco regionais</b>: São Paulo, Aramuc, Três Lagoas, Ribas e Maranhão.','O <b>Cronograma Anual</b> prioriza valor, histórico de ajustes e curva ABC.','A operação faz o <b>rotativo</b> e cuida do estoque. A gente faz o <b>oficial</b> e valida o balanço.','No campo: <b>capacete, colete, botina e coletor</b>.'])}
const DEC0={eguard:['Soube como validar o estoque','Não soube como validar de primeira'],ecro:['Montou o cronograma pelos critérios certos','Errou a prioridade do cronograma'],epap:['Separou os papéis sem errar','Trocou o papel de alguma área'],eepi:['Escolheu só o material certo','Pegou item que não vai para o campo']};
async function jogaE(i){run++;esp=[];const id=run;if(!await garante(['rec','marta_e',skE()],'Chegando ao escritório…')||id!==run)return;depois(['lia','dudu','teo','anim2',skI()]);st='joga';Mt=null;luzM=null;P.auto=null;$('fala').hidden=$('menu').hidden=$('fim').hidden=true;$('esc').classList.add('on');document.body.classList.remove('cf');document.body.classList.add('jg');
 pcOn(0);callOn(0);limpa();fase(i);meta('');await new Promise(r=>setTimeout(r,calmo?0:380));if(id!==run)return;
 veste(1);montaE();usaTex(texE);loc=3;CAR=null;PON=null;foco=-1;bobs=[];tempo=0;camE=null;cine=null;mapaE=null;epiC=0;segueE=0;frio=1;$('esc').classList.remove('on');const G=[e0,e1,e2,e3,e4];for(let k=i;k<5&&id===run;k++)await G[k]()}


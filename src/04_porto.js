/* ===================== FASE 4: PORTO DE SANTOS =====================
   A celulose chega de trem, fica em quadras no armazém e sai de navio. Tudo é desenhado por código e só é montado quando a fase abre.
   QD é a lista de quadras: L comprimento, P profundidade, H altura (em unidades), f(i,j,k) diz onde há unidade, s saldo do sistema */
const PTZ=-520,UX=1.45,UZ=1.0,UY=1.75,DX=1.51,DZ=1.05,AR={x:40,z0:-590,z1:-450,h:15};
const QD=[
 {n:'Quadra 1',L:10,P:3,H:3,x:-16.5,z:-479,s:82,q:90,lt:'A401',mt:'JSP',f:()=>1,d:'Pilha cheia: três medidas bastam.'},
 {n:'Quadra 2',L:8,P:4,H:3,x:-6.5,z:-479,s:94,q:94,lt:'A402',mt:'RSP',f:(i,j,k)=>!(k===2&&j===1&&(i===3||i===4)),d:'Faltam <b>2 unidades no miolo do topo</b>. Só dá para ver de cima.'},
 {n:'Quadra 3',L:10,P:3,H:3,x:-16.5,z:-505,s:84,q:80,lt:'A403',mt:'JSP',f:(i,j,k)=>k<2||i<8&&!(j===2&&i>1&&i<6&&!qdOk),d:'O topo tem um degrau de 6 e um vão de 4: 90 menos 10.'},
 {n:'Quadra 4',L:8,P:3,H:2,x:-6.5,z:-505,s:48,q:52,lt:'A407',mt:'LSP',f:(i,j,k)=>k<2,d:'São 48 da pilha, mais <b>4 unidades em cima</b>.'}];
let Pt=null,texF=null,texP=null,qdOk=0,foco=-1,PON=null,poEmp=null,carga4=1;
const usaTex=t=>{gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,t);gl.activeTexture(gl.TEXTURE0)},noArm=(x,y,z)=>abs(x)<AR.x&&z>AR.z0&&z<AR.z1&&y<AR.h;
Object.assign(FR,{pt0:[1360,595,480,580],pt1:[0,1190,480,580],pmg:[480,1190,440,440],pc0:[920,1190,300,210],pc1:[1220,1190,300,210],plh:[920,1410,512,128],psc:[1440,1410,512,110],pte:[920,1545,768,150],pnv:[1300,1700,512,110],pcam:[1300,1815,512,110],phd:[1850,1700,120,120]});
for(let l=0;l<5;l++)for(let v=0;v<2;v++){const k=l*2+v;FR['ps'+l+v]=[k%6*340,(k/6|0)*595,340,595]}for(let i=0;i<4;i++)FR['pq'+i]=[480+i*205,1640,200,250];
/* MAT: materiais que a pessoa pode responder; MATL: material de cada lote pintado */
const MAT=['JSP','RSP','LSP','EP'],MATL=['JSP','RSP','JSP','LSP','EP'],flF=(i,j,k)=>(i*5+j*3+k*2)%3===0?1:0,LOTE=['A401','A402','A403','A407','A398'],FARDO=[];
/* face impressa do fardo, como na foto: marca gravada no papel, fábrica, código e código de barras. e: 0 marca à esquerda, 1 à direita */
const marcaF=(()=>{let M;return()=>{if(M)return M;const L=LOGO,a=L.naturalWidth||1000,b=L.naturalHeight||234;M=document.createElement('canvas');M.width=a;M.height=b;const x=M.getContext('2d');if(L.naturalWidth)x.drawImage(L,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#262b33';x.fillRect(0,0,a,b);return M}})();
function impresso(c,x,y,w,h,e,lote,n,R){const mat=MATL[LOTE.indexOf(lote)];const s=w/340,X=u=>x+(e?1-u:u)*w,tx=(t,px,py,z,p=700,f='#2c3139')=>{c.font=`${p} ${z*s}px "Saira Condensed","Arial Narrow",sans-serif`;c.fillStyle=f;c.textAlign='left';c.textBaseline='middle';c.fillText(t,px,py)};
 const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#dcdcda');g.addColorStop(.08,'#f1f1ef');g.addColorStop(.7,'#ebebe9');g.addColorStop(.9,'#dededc');g.addColorStop(1,'#a9aaa9');c.fillStyle=g;c.fillRect(x,y,w,h);
 const l=c.createLinearGradient(x,0,x+w,0);l.addColorStop(0,'#5a5c5d99');l.addColorStop(.035,'#5a5c5d00');l.addColorStop(.965,'#5a5c5d00');l.addColorStop(1,'#5a5c5d99');c.fillStyle=l;c.fillRect(x,y,w,h);
 // aba do papel: uma dobra quase reta, com a sombra embaixo
 const d=(R()-.5)*.07,ya=y+h*(.74+d),yb=y+h*(.74-d);c.fillStyle='#d9dad8';c.beginPath();c.moveTo(x,ya);c.quadraticCurveTo(x+w*.5,(ya+yb)/2+h*.03,x+w,yb);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.globalAlpha=.55;c.fill();c.globalAlpha=1;c.strokeStyle='#94969a';c.lineWidth=1.5*s;c.beginPath();c.moveTo(x,ya);c.quadraticCurveTo(x+w*.5,(ya+yb)/2+h*.03,x+w,yb);c.stroke();
 for(let i=0;i<7;i++){c.globalAlpha=.10+R()*.12;c.strokeStyle=R()<.5?'#fff':'#8d8f92';c.lineWidth=(1+R()*2)*s;const a=x+R()*w,b=y+R()*h;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+(R()-.5)*60*s,b+(R()-.5)*26*s,a+(R()-.5)*110*s,b+(R()-.5)*44*s);c.stroke()}c.globalAlpha=1;
 // impressão
 const px=e?x+w*.60:x+w*.075,lw=w*.335,M=marcaF(),lh=lw*M.height/M.width;c.globalAlpha=.9;c.drawImage(M,px,y+h*.12,lw,lh);tx('biopulp',px+lw*.36,y+h*.12+lh+8*s,25);tx('100% PLANTED EUCALYPTUS • MADE IN BRAZIL',px,y+h*.12+lh+24*s,6.4,600);tx(mat,e?px+lw*.78:px,y+h*.62,22,600);tx('D05'+lote+n,e?px-16*s:px+lw*.45,y+h*.61,12.8,600);
 const bx=e?x+w*.16:x+w*.66,by=y+h*.46;c.fillStyle='#2c3139';let q=0;while(q<82*s){const t=(1+(R()*3|0))*s;c.fillRect(bx+q,by,t,29*s);q+=t+(1+(R()*2|0))*s}c.fillRect(e?bx+92*s:bx-14*s,by+8*s,1.2*s,14*s);c.globalAlpha=1;
 // arame fino e marcas de manuseio
 c.strokeStyle='#6d7174';c.lineWidth=1.3*s;c.beginPath();c.moveTo(X(.25),y);c.quadraticCurveTo(X(.25)+2*s,y+h/2,X(.25),y+h);c.stroke();for(let i=0;i<4;i++){const a=x+R()*w,b=y+h*(.6+R()*.35);c.globalAlpha=.5;c.fillStyle='#b9bab8';c.beginPath();c.ellipse(a,b,(2+R()*4)*s,(1.5+R()*3)*s,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(a-1*s,b-3*s,3*s,1.4*s)}c.globalAlpha=1}
const cinta=(c,x,y,h,s)=>{const g=c.createLinearGradient(x-4*s,0,x+4*s,0);g.addColorStop(0,'#3f464b');g.addColorStop(.45,'#7b858b');g.addColorStop(1,'#33393d');c.fillStyle='#0003';c.fillRect(x+3*s,y,5*s,h);c.fillStyle=g;c.fillRect(x-3.6*s,y,7.2*s,h)};
function pintaP(){const C=document.createElement('canvas');C.width=C.height=2048;const c=C.getContext('2d');let q=77;const R=()=>(q=q*16807%2147483647)/2147483647,cl=(k,f)=>{const[x,y,w,h]=FR[k];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);f(w,h);c.restore()},
  T_=(t,x,y,z,f,m=9e3)=>{c.font=`700 ${z}px "Saira Condensed","Arial Narrow",sans-serif`;c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,m)};
 // unidade: 8 fardos. Na face impressa, 1 de largura por 4 de altura; na ponta, 2 dobrados por 4
 for(let l=0;l<5;l++)for(let v=0;v<2;v++)cl('ps'+l+v,(w,h)=>{const f=h/4;for(let e=0;e<4;e++){impresso(c,0,e*f,w,f,v,LOTE[l],String(12+l*3+v).padStart(3,'0'),R);
   if(R()<(l===4?.4:.16)){const a=R()<.5?0:w,b=e*f+f*(.55+R()*.4);c.fillStyle='#cfcabb';c.beginPath();c.moveTo(a,b-16);for(let k=0;k<7;k++)c.lineTo(a+(a?-1:1)*(6+R()*20),b-14+k*5);c.lineTo(a,b+18);c.fill();c.strokeStyle='#8f8b80';c.lineWidth=1;c.stroke()}
   c.fillStyle='#3a3d3f';c.fillRect(0,(e+1)*f-2.2,w,2.2)}cinta(c,w/2,0,h,1);c.fillStyle='#33363888';c.fillRect(0,0,2,h);c.fillRect(w-2,0,2,h)});
 for(let v=0;v<2;v++)cl('pt'+v,(w,h)=>{const f=h/4,q=w/2;for(let e=0;e<4;e++)for(let a=0;a<2;a++){const x=a*q,y=e*f,g=c.createLinearGradient(0,y,0,y+f);g.addColorStop(0,'#d8d8d6');g.addColorStop(.12,'#efefed');g.addColorStop(.8,'#e2e2e0');g.addColorStop(1,'#a4a5a4');c.fillStyle=g;c.fillRect(x,y,q,f);
   const lh=(p,cor,al)=>{c.globalAlpha=al;c.fillStyle=cor;c.beginPath();p.forEach((k,i)=>i?c.lineTo(x+k[0]*q,y+k[1]*f):c.moveTo(x+k[0]*q,y+k[1]*f));c.fill();c.globalAlpha=1},d=(R()-.5)*.08;
   lh([[0,0],[.22,.32],[.20,.78],[0,1]],'#b9bab9',.6);lh([[1,0],[.80,.30],[.82,.76],[1,1]],'#c4c5c4',.55);lh([[.10,0],[.90,0],[.80,.60+d],[.22,.66-d]],'#f7f7f5',.75);
   c.strokeStyle='#8e9091';c.lineWidth=1.8;c.beginPath();c.moveTo(x+q*.90,y);c.lineTo(x+q*.80,y+f*(.60+d));c.quadraticCurveTo(x+q*.5,y+f*(.70+d),x+q*.22,y+f*(.66-d));c.lineTo(x+q*.10,y);c.stroke();c.fillStyle='#8a8c8d';c.globalAlpha=.35;c.fillRect(x+q*.24,y+f*(.665),q*.55,3.5);c.globalAlpha=1;
   c.strokeStyle='#54585b';c.lineWidth=1.4;c.beginPath();c.moveTo(x+q*.16,y);c.lineTo(x+q*.17,y+f);c.moveTo(x+q*.86,y);c.lineTo(x+q*.85,y+f);c.stroke();
   if(R()<.12){c.fillStyle='#c9c3b2';c.beginPath();const a0=x+q*(.3+R()*.4),b0=y+f*(.3+R()*.4);for(let k=0;k<9;k++){const t=k/9*2*PI,m=8+R()*14;c.lineTo(a0+cos(t)*m,b0+sin(t)*m)}c.fill();c.strokeStyle='#f7f7f4';c.lineWidth=3;c.stroke()}
   c.fillStyle='#3a3d3f';c.fillRect(x,y+f-2.2,q,2.2);c.fillStyle='#33363899';c.fillRect(x+(a?0:q-2),y,2,f)}});
 for(let v=0;v<2;v++)cl('pc'+v,(w,h)=>{c.fillStyle='#ececea';c.fillRect(0,0,w,h);for(let i=0;i<50;i++){c.globalAlpha=.05+R()*.09;c.fillStyle='#9fa1a2';c.fillRect(R()*w,R()*h,20+R()*60,2+R()*7)}c.globalAlpha=1;c.strokeStyle='#84888a';c.lineWidth=1.5;for(const u of[.1,.4,.6,.9]){c.beginPath();c.moveTo(w*u,0);c.lineTo(w*u,h);c.stroke()}c.fillStyle='#565d62';c.fillRect(0,h/2-3,w,6);c.strokeStyle='#5f6365';c.lineWidth=3;c.strokeRect(1,1,w-2,h-2);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke()});
 // ampliação de um fardo de cada quadra, para comparar o código na investigação
 for(const l of[2,3]){const K=document.createElement('canvas');K.width=680;K.height=298;const k=K.getContext('2d');impresso(k,0,0,680,298,0,LOTE[l],String(12+l*3).padStart(3,'0'),R);cinta(k,340,0,298,2);FARDO[l]=K.toDataURL('image/jpeg',.86)}
 cl('plh',(w,h)=>{const L=LOGO,W2=w*.94,H2=W2*L.naturalHeight/L.naturalWidth;c.fillStyle='#fff';c.fillRect(0,0,w,h);if(L.naturalWidth)c.drawImage(L,(w-W2)/2,(h-H2)/2,W2,H2)});
 const pl=(k,a,b,f)=>cl(k,(w,h)=>{c.fillStyle=f;c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(7,7,w-14,h-14);T_(a,w/2,b?h*.38:h*.54,b?h*.42:h*.5,'#fff',w-40);if(b)T_(b,w/2,h*.76,h*.2,'#e9f1f8',w-40)});
 pl('pte','TERMINAL DE CELULOSE','PORTO DE SANTOS · MARGEM ESQUERDA','#0a6b3c');pl('psc','SALA DE CONTROLE','PONTES ROLANTES','#13233f');pl('pcam','PEDESTRE: USE A FAIXA','','#1b4f9c');
 cl('pnv',(w,h)=>{T_('EUCALIPTO',w/2,h*.55,92,'#f3f4f2',w-10)});cl('phd',(w,h)=>{c.fillStyle='#c4211b';c.fillRect(0,0,w,h);T_('H',w/2,h*.55,96,'#fff')});
 QD.forEach((d,i)=>cl('pq'+i,(w,h)=>{c.fillStyle='#fdfdf8';c.fillRect(0,0,w,h);c.fillStyle='#13233f';c.fillRect(0,0,w,56);T_('QUADRA',w/2,30,46,'#fff');T_(i+1,w/2,124,130,'#16181a');c.fillStyle='#e9b81c';c.fillRect(0,h-56,w,56);T_('LOTE '+d.lt,w/2,h-26,40,'#16181a',w-12)}));
 cl('pmg',w=>{const tons=[[20,38,22],[27,50,28],[37,64,34],[50,80,42],[68,98,52]];for(let p=0;p<5;p++)for(let i=0;i<430;i++){const a=R()*7,r=sqrt(R())*w*(.34+.11*sin(a*5+1)*sin(a*3)-p*.02),t=tons[p],m=.85+R()*.3;c.fillStyle=`rgb(${t.map(v=>v*m|0)})`;c.beginPath();c.ellipse(w/2+cos(a)*r,w*.54+sin(a)*r*.86-p*7,7+R()*9,4+R()*5,R()*3,0,7);c.fill()}});
 texP=gl.createTexture();usaTex(texP);gl.activeTexture(gl.TEXTURE6);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,C);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);
 for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAX_LEVEL,6]])gl.texParameteri(gl.TEXTURE_2D,a,b);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.activeTexture(gl.TEXTURE0);C.width=C.height=1}
/* pilha de unidades: só pinta as faces que aparecem. et(i,j,k) devolve a etiqueta da quadra */
const pilha=(b,L,P_,H_,f,v=0,et)=>{const o=(i,j,k)=>i>=0&&j>=0&&k>=0&&i<L&&j<P_&&k<H_&&f(i,j,k)?1:0,g=0x565a58;
 for(let i=0;i<L;i++)for(let j=0;j<P_;j++){let n=0;while(o(i,j,n))n++;for(let k=0;k<H_;k++){if(!o(i,j,k))continue;const t=typeof v==='function'?v(i,j,k):v,fl=flF(i,j,k),x=(j-(P_-1)/2)*DX+(rnd()-.5)*.022,z=(i-(L-1)/2)*DZ+(rnd()-.5)*.022,y=k*UY+UY/2,u=[0,UY/2-.012,0];
   for(const s of[-1,1]){if(!o(i,j+s,k)){qd(b,[x+s*UX/2,y,z],[0,0,-s*UZ/2],u,'ps'+t+fl,[s,0,0],17)}
    if(!o(i+s,j,k)){qd(b,[x,y,z+s*UZ/2],[s*UX/2,0,0],u,'pt'+fl,[0,0,s],17)}}
   if(!o(i,j,k+1)){const p0=b.d.length;qd(b,[x,y+UY/2-.004,z],[UX/2,0,0],[0,0,-UZ/2],'pc'+fl,[0,1,0],17);if(et&&L>4&&k<2)for(let q=p0+8;q<b.d.length;q+=10)b.d[q]=(2-k)*.3}}
  if(n)b.box((j-(P_-1)/2)*DX,n*UY/2-.03,(i-(L-1)/2)*DZ,UX-.07,n*UY-.08,UZ-.07,g)}};

function montaP(){if(Pt)return;const S=seed;seed=909;pintaP();Pt={};const CI=0x8d9498,CE=0x5d656a,AM=0xe9b81c,BR=0xeceeec,PR=18;
 /* armazém: piso, paredes de chapa com frestas claras, colunas, vigas das pontes e cobertura */
 const W=AR.x,Z0=AR.z0-PTZ,Z1=AR.z1-PTZ,ZC=(Z0+Z1)/2,LZ=Z1-Z0,CX=[-24,1,26],PO=[-15,7]; // portão x de/até
 Pt.piso=new Mesh(b=>{b.poly([[-W,.0,Z0],[W,0,Z0],[W,0,Z1],[-W,0,Z1]],[0,-1,0],hex(0x74736f),1);
  for(const s of[-1,1])b.box(-26.4+s*1.9,.006,ZC,.14,.012,LZ-22,0xd9b52a,{m:9});for(let i=0;i<9;i++)b.box(-7.6+i*.95-.9,.008,Z1-13.5,.5,.012,3.6,0xf1f1ea,{m:9});for(const z of[Z1-10.6,Z1-16.4])b.box(8,.006,z,58,.012,.12,0xd9b52a,{m:9});
  QD.forEach(d=>{const w=d.P*DX+1,l=d.L*DZ+1;for(const s of[-1,1]){b.box(d.x+s*w/2,.007,d.z-PTZ,.1,.012,l,0xe9b81c,{m:9});b.box(d.x,.007,d.z-PTZ+s*l/2,w,.012,.1,0xe9b81c,{m:9})}});
  // marcas de pneu
  for(let i=0;i<16;i++){const x=-18+rnd()*50,z=Z1-8-rnd()*12,r=2+rnd()*3,a=rnd()*6;for(let k=0;k<12;k++){const t=a+k*.13;b.box(x+cos(t)*r,.004,z+sin(t)*r,.16,.004,r*.135,0x55534f,{r:RY(-t)})}}});Pt.piso.sol=1;
 Pt.par=new Mesh(b=>{const pr=(x0,x1,z,y0=0)=>b.box((x0+x1)/2,(y0+AR.h)/2,z,x1-x0,AR.h-y0,.3,BR,{m:3});pr(-W,W,Z0);pr(-W,PO[0],Z1);pr(PO[1],W,Z1);pr(PO[0],PO[1],Z1,6.4);for(const s of[-1,1])b.box(s*W,AR.h/2,ZC,.3,AR.h,LZ,BR,{m:3});
  for(let z=Z0+7;z<Z1;z+=14)for(const s of[-1,1]){b.box(s*(W-.35),AR.h/2,z,.5,AR.h,.5,CE);b.box(s*(W-.17),7.5,z+7,.06,12,.5,0xeaf6ff,{m:2});b.box(s*(W-.17),2.2,z+3.5,.06,3.4,2.4,0xcfe0ea,{m:2})}
  for(const x of[PO[0]-.2,PO[1]+.2])b.box(x,3.2,Z1,.5,6.6,.6,0xe9b81c);b.box((PO[0]+PO[1])/2,6.6,Z1,PO[1]-PO[0]+.9,.5,.6,0xe9b81c)});Pt.par.sol=1;
 Pt.col=new Mesh(b=>{for(let z=Z0+7;z<Z1-3;z+=14)for(const x of CX){b.box(x,6.9,z,.16,13.8,.75,CI);for(const s of[-1,1])b.box(x+s*.33,6.9,z,.09,13.8,.75,CI);for(let k=0;k<4;k++){b.box(x,.16+k*.24,z,1.5,.22,1.7,k%2?0x1d1f21:0xe9b81c)}
   b.box(x+.42,5,z,.09,10,.09,0x8c1f3a);if((z|0)%28===0)qd(b,[x,3.6,z+.40],[.24,0,0],[0,.24,0],'phd',[0,0,1],17)}
  // placas das quadras, presas nas pilhas de concreto
  QD.forEach((d,i)=>{const z=d.z-PTZ+d.L*DZ/2+1.1,x=d.x-d.P*DX/2-.55;b.box(x,1.1,z,.08,2.2,.08,CE);b.box(x,.12,z,.5,.24,.5,0xe9b81c);b.box(x,2.5,z,.98,.98,.11,CE);qd(b,[x,2.5,z+.062],[.46,0,0],[0,.46,0],'pq'+i,[0,0,1],17);qd(b,[x,2.5,z-.062],[-.46,0,0],[0,.46,0],'pq'+i,[0,0,-1],17)});
  // sala de controle das pontes, envidraçada
  const X=13,Z=Z1+7;b.box(X,.1,Z,8,.2,6,CE);b.box(X,3.3,Z,8.2,.25,6.2,BR);for(const[x,z]of[[-4,-3],[4,-3],[-4,3],[4,3]])b.box(X+x*.98,1.7,Z+z*.98,.18,3.2,.18,CE);b.box(X,.7,Z-3,8,1.1,.12,BR);b.box(X+4,1.7,Z,.12,3.1,6,BR);b.box(X,1.7,Z+3,8,3.1,.12,BR);
  b.box(X-.6,1,Z-1.9,5.4,.08,.95,0x39424a);for(let i=0;i<4;i++){b.box(X-2.6+i*1.35,1.62,Z-2.2,1.2,.75,.06,0x15191d);b.box(X-2.6+i*1.35,1.62,Z-2.16,1.1,.65,.02,[0x2f6f9f,0x3a7f58,0x2f6f9f,0x6f6a3a][i],{m:2})}for(const s of[-.5,.5]){b.box(X-.6+s,1.08,Z-1.65,.2,.1,.2,0x1d1f21);b.cyl(X-.6+s,1.22,Z-1.65,.02,.2,1,0x1d1f21);b.sph(X-.6+s,1.34,Z-1.65,.045,0xc4211b)}
  b.box(X-.6,.5,Z-.7,.55,.1,.55,0x23272a,{b:.03});b.box(X-.6,.95,Z-.42,.55,.8,.1,0x23272a,{b:.03});qd(b,[X,3.85,Z+3.02],[2.4,0,0],[0,.52,0],'psc',[0,0,1],17);qd(b,[X-4.12,3.75,Z],[0,0,2.4],[0,.52,0],'psc',[-1,0,0],17);b.box(X-4.02,3.75,Z,.08,1.1,4.9,CE);b.box(X,3.85,Z+2.96,4.9,1.1,.06,CE);
  // aviso da faixa
  b.box(-2.2,1.2,Z1-11,.08,2.4,.08,CE);qd(b,[-2.2,2.3,Z1-10.95],[1,0,0],[0,.25,0],'pcam',[0,0,1],17);b.box(-2.2,2.3,Z1-11,2.05,.55,.05,CE)});Pt.col.gr=1;
 Pt.vig=new Mesh(b=>{for(const x of CX){b.box(x,10,ZC,.75,1.5,LZ-1,CI);b.box(x,10.8,ZC,.14,.14,LZ-1,0x4a4f52);for(let z=Z0+2;z<Z1;z+=2.4)for(const s of[-1,1])b.box(x+s*.385,10,z,.03,1.46,.07,0x747c80)}
  for(let z=Z0+7;z<Z1-3;z+=14){b.box(0,12.9,z,2*W-1,.7,.4,CE);b.box(0,13.9,z,2*W-1,.25,.3,CE);for(let x=-38;x<38;x+=4)b.box(x,13.4,z,.1,1.1,.1,CE,{r:RZm(x%8?.7:-.7)})}
  for(let x=-37;x<38;x+=5.2)b.box(x,14.3,ZC,.14,.3,LZ,0x4d5559);for(const x of[-30,-8,14,33])b.box(x,12.3,ZC,.12,.12,LZ,0x8c1f3a);
  b.box(0,14.75,ZC,2*W,.12,LZ,0x5b6468,{m:3});for(let z=Z0+5;z<Z1;z+=9.3)for(let x=-34;x<36;x+=9.6)b.box(x,12.2,z,.42,.08,2.4,0xffffff,{m:2})});Pt.vig.sol=1;
 // fora: cobertura branca, letreiro, chão, pera ferroviária, contêineres, cais e água
 Pt.cob=new Mesh(b=>{b.box(0,AR.h+.1,ZC,2*W+1,.3,LZ+1,0xf4f5f4,{m:3});for(let i=0;i<5;i++)for(const s of[-1,1])b.box(s*19,AR.h+.9,Z0+14+i*28,26,1.2,1.4,0xe3e6e6);for(let z=Z0+7;z<Z1;z+=14)for(const s of[-1,1])b.box(s*(W+.2),AR.h/2,z,.25,AR.h,.9,0xb9c3c8);for(let x=-34;x<W;x+=8.5)b.box(x,AR.h/2+3.6,Z1+.2,.9,AR.h-7.2,.2,0xb9c3c8);
  qd(b,[22,10.2,Z1+.34],[13,0,0],[0,3.25,0],'plh',[0,0,1],17);qd(b,[-24,10.2,Z1+.34],[11,0,0],[0,2.15,0],'pte',[0,0,1],17);b.box(-4,7.4,Z1+3.4,25,.3,7,0xe3e6e6);for(const x of[-15.6,8.2])b.box(x,3.7,Z1+(x>0?1.2:6.4),.3,7.4,.3,CE);
  b.cyl(34,8,Z1+9,3.4,16,1,0xf2f3f1,{n:26});b.cyl(34,16.4,Z1+9,3.6,.7,1,0xd9b52a,{n:26})});Pt.cob.sol=1;
 const pera=t=>{// volta do trilho em torno do armazém
  const a=t*2*PI;return[cos(a)*68,ZC+sin(a)*104]};
 Pt.chao=new Mesh(b=>{const lj=(x0,z0,x1,z1,c,m,y=-.02)=>b.poly([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[0,y-1,0],hex(c),m);lj(-100,-330,150,125,0x74736e,24,-.06);
  for(const[x0,z0,x1,z1]of[[-62,75,-20,96],[12,82,46,102],[44,-60,62,40],[-62,-80,-46,40]])lj(x0,z0,x1,z1,0x6f8a48,11,-.02);lj(-16,Z1,8,130,0x5c5d5e,24,-.015);lj(-100,104,150,113,0x55565a,24,-.03);for(let i=0;i<24;i++)b.box(-94+i*10.4,-.01,108.5,4,.01,.2,0xf0efe8);
  b.box(150.2,-1.4,-105,1.2,3,452,0x9b958a);for(const[x,z,w,l]of[[25,125.5,250,1],[-100.3,-102,1,455],[25,-330.4,250,1]])b.box(x,-1.4,z,w,3,l,0x8a7f6a,{m:10});
  for(let i=0;i<150;i++){const p=pera(i/150),q=pera((i+1)/150),a=Math.atan2(q[0]-p[0],q[1]-p[1]),l=hypot(q[0]-p[0],q[1]-p[1]);b.box(p[0],.02,p[1],4.4,.12,l+.6,0x8f8577,{r:RY(a),m:11});for(const s of[-.8,.8])b.box(p[0]+cos(a)*s,.16,p[1]-sin(a)*s,.12,.16,l+.2,0x6a5a50,{r:RY(a)})}
  // vagões na pera
  for(let i=0;i<46;i++){const t=.02+i*.0208;if(t>.985)break;const p=pera(t),q=pera(t+.001),a=Math.atan2(q[0]-p[0],q[1]-p[1]);const g=i%5===2;b.box(p[0],2.1,p[1],2.9,2.9,11,g?0x1c8a4c:i%3?0xf0f1ee:0xd8b56a,{r:RY(a),b:.35,m:3});b.box(p[0],.55,p[1],2.5,.35,11.3,0x2b2f33,{r:RY(a)})}
  // contêineres
  const CC=[0xb23a2a,0x2b5f9e,0x2f7d4f,0xc7762a,0x8f949a,0x6b2b3a,0xd8d9d6];for(let i=0;i<9;i++)for(let j=0;j<12;j++){const n=1+(rnd()*4|0);for(let k=0;k<n;k++)b.box(-82+i*14.5+(i>4?6:0),1.3+k*2.6,-318+j*8.6+(j%2),12,2.5,2.45,CC[rnd()*7|0],{m:3})}
  // viaduto do armazém ao cais
  for(let i=0;i<11;i++){const x=46+i*9;b.box(x,5.2,-92,9.2,.8,9,0xb3afa6);for(const s of[-1,1]){b.box(x,6,-92+s*4.4,9.2,.9,.25,0xc9c5bb);b.cyl(x,2.4,-92+s*3,.55,4.8,1,0xa8a49b,{n:12})}}
  // cais e carretas
  lj(112,-330,150,125,0x86837b,24,.02);for(const x of[118,134,146])b.box(x,.04,-105,.2,.02,440,0xe9d37a);for(let i=0;i<30;i++)b.cyl(148.8,.5,-320+i*15,.3,.9,1,0xd9b52a,{n:10})});Pt.chao.sol=1;
 Pt.agua=new Mesh(b=>b.poly([[-1400,-2.4,-1400],[1400,-2.4,-1400],[1400,-2.4,1400],[-1400,-2.4,1400]],[0,-9,0],hex(0x1d4a5c),23));Pt.agua.sol=1;
 Pt.mor=new Mesh(b=>{for(let i=0;i<34;i++){const a=i/34*2*PI,r=700+rnd()*160,h=26+rnd()*44;b.sph(cos(a)*r,-10,sin(a)*r,1,0x35523f,{n:14,k:7,half:1,s:[190+rnd()*110,h*(sin(a)<.2?1:.4),150]})}for(const[x,z,w,l]of[[-260,-120,150,380],[-190,260,170,130],[330,200,160,260]])b.poly([[x-w/2,-2,z-l/2],[x+w/2,-2,z-l/2],[x+w/2,-2,z+l/2],[x-w/2,-2,z+l/2]],[0,-9,0],hex(0x3f5a33),11)});Pt.mor.sol=1;
 Pt.mg=new Mesh(b=>{const m=(x,z,s)=>{const t=rnd()*3;for(const e of[0,1.05,2.1])qd(b,[x,s*.72-1.6,z],[cos(t+e)*s,0,sin(t+e)*s],[0,s*.86,0],'pmg',v=>norm([(v[0]-x)*.3,1.4,(v[2]-z)*.3]))};
  for(let i=0;i<230;i++)m(-103-rnd()*18,-322+i*1.94,2.6+rnd()*2.6);for(let i=0;i<86;i++)m(-98+i*2.7+(i>32&&i<40?-900:0),129+rnd()*9,3+rnd()*2.4);for(let i=0;i<240;i++)m(-334+rnd()*148,-306+rnd()*376,4.5+rnd()*3);for(let i=0;i<70;i++)m(-270+rnd()*160,200+rnd()*120,5+rnd()*3);for(let i=0;i<60;i++)m(260+rnd()*150,80+rnd()*240,5+rnd()*3)});Pt.mg.sol=1;
 /* vagão aberto, com a lona recolhida nas pontas */
 Pt.vag=new Mesh(b=>{b.box(0,.72,0,3.0,.24,12.6,0x33393d);for(const z of[-4.4,4.4]){b.box(0,.42,z,2.0,.36,2.1,0x23282c);for(const s of[-1,1])for(const q of[-.7,.7])b.cyl(s*.78,.42,z+q,.4,.12,0,0x4a5054,{n:16})}
  for(const s of[-1,1]){const n=9;for(let k=0;k<5;k++){const z=s*(4.4+k*.42);for(let i=0;i<n;i++){const a=i/(n-1)*PI,c=(i+1)/(n-1)*PI;if(i===n-1)break;const p=(t,q)=>[cos(t)*1.66,2.1+sin(t)*1.2,q],A=[p(a,z),p(c,z),p(c,z+s*.36),p(a,z+s*.36)];b.poly(A,[0,1.8,z],hex(k%2?0x4a4744:0x3b3936),0)}for(const x of[-1,1])b.box(x*1.66,1.45,z+s*.18,.08,1.3,.38,0x1f4fa0)}b.box(0,1.9,s*6.35,3.2,2.4,.1,0x2f3336)}});
 Pt.vagC=new Mesh(b=>{b.m=T(0,.86,0);pilha(b,7,2,1,()=>1,0);b.m=I4()});Pt.vagV=new Mesh(b=>{b.m=T(0,.86,-1.5);pilha(b,4,2,1,()=>1,0);b.m=I4()});
 Pt.tri=new Mesh(b=>{for(const s of[-.8,.8])b.box(-33.5+s,.03,ZC,.1,.05,LZ,0x5a5552);b.box(-33.5,.008,ZC,3.2,.012,LZ,0x66635f)});Pt.tri.sol=1;
 /* quadras do inventário e pilhas de fundo */
 Pt.q=QD.map((d,i)=>[0,1].map(v=>{if(v&&i<2)return null;const a=qdOk;qdOk=v;const m=new Mesh(b=>pilha(b,d.L,d.P,d.H,d.f,i,1));qdOk=a;return m}));
 Pt.l4=new Mesh(b=>pilha(b,4,1,1,()=>1,2,1));
 const fun=[[13,3,3],[11,2,3],[14,3,2],[10,3,4]].map(([L,P_,H_],w)=>new Mesh(b=>pilha(b,L,P_,H_,(i,j,k)=>k<H_-1||i<L-1-w,(i,j,k)=>(i*7+j*3+k)%5?4:0)));
 Pt.fun=[];for(const z of[-531,-553,-575])for(const x of[-17,-7])Pt.fun.push([fun[(Pt.fun.length*3+1)%4],x,z]);for(const z of[-481,-503,-527,-551,-575])for(const x of[7,13.4,20,32])if(rnd()<.9)Pt.fun.push([fun[(Pt.fun.length*7+2)%4],x,z]);
 /* ponte rolante: vigas, carro, balancim com garras e cabo */
 Pt.pB=new Mesh(b=>{for(const s of[-1,1]){b.box(0,.6,s*1.5,25,1.3,.7,AM,{b:.05,m:PR});b.box(0,1.75,s*2.0,24,.05,.05,AM);b.box(0,2.2,s*2.0,24,.05,.05,AM);for(let x=-12;x<=12;x+=2)b.box(x,1.7,s*2.0,.05,1,.05,AM)}for(const s of[-1,1]){b.box(s*12.4,.15,0,.8,.7,5.4,AM,{b:.05,m:PR});for(const q of[-2,2])b.cyl(s*12.4,-.05,q,.3,.3,0,0x2b2f33,{n:16})}qd(b,[0,.62,1.862],[2,0,0],[0,.5,0],'plh',[0,0,1],17);qd(b,[0,.62,-1.862],[-2,0,0],[0,.5,0],'plh',[0,0,-1],17)});
 Pt.pT=new Mesh(b=>{b.box(0,1.45,0,2.6,.35,3.6,0x2f3438);b.box(-.5,1.95,0,1.1,.75,1.8,AM,{b:.06,m:PR});b.cyl(.6,1.95,0,.42,2.2,2,0x5c6468,{n:18});b.box(.4,2,1.4,1.4,.6,.6,0xb9c0c2)});
 Pt.pS=new Mesh(b=>{b.box(0,.62,0,.5,.34,4.7,AM,{b:.05,m:PR});b.box(0,.98,0,.7,.5,1.6,0x2f3438,{b:.05});for(let i=0;i<4;i++){const z=(i-1.5)*DZ;b.box(0,.38,z,1.78,.16,.3,0x2f3438);for(const s of[-1,1]){b.box(s*.82,-.18,z,.07,1.15,.7,0xc9a21a,{m:PR});b.box(s*.77,-.62,z,.05,.3,.7,0x2b2f33)}}});
 Pt.cab=new Mesh(b=>{for(const x of[-.22,.22])for(const z of[-.5,.5])b.box(x,.5,z,.035,1,.035,0x1d1f21)});
 /* navio e guindastes de bordo */
 Pt.nav=new Mesh(b=>{const est=[[-92,.55,1],[-86,.9,1],[-70,1,1],[50,1,1],[68,.86,1],[80,.58,1.05],[90,.2,1.12],[94,.02,1.15]],HB=13,Az=0x1c3a5e,Vm=0x9c2f25;
  const an=[[-2.6,.93],[1.4,.98],[1.4,.98],[9.2,1]];for(let i=0;i<est.length-1;i++)for(const s of[-1,1]){const[z,w,h]=est[i],[Z,W2,H2]=est[i+1];for(const[a,c,cor]of[[an[0],an[1],Vm],[an[2],an[3],Az]]){const p=(q,zz,ww,hh)=>[s*HB*ww*q[1],q[0]>5?q[0]*hh:q[0],zz];b.poly([p(a,z,w,h),p(a,Z,W2,H2),p(c,Z,W2,H2),p(c,z,w,h)],[0,3,(z+Z)/2],hex(cor),18)}b.poly([[0,9.2*h,z],[s*HB*w,9.2*h,z],[s*HB*W2,9.2*H2,Z],[0,9.2*H2,Z]],[0,0,(z+Z)/2],hex(0x7b3a30),0);b.poly([[s*HB*w,9.2*h,z],[s*HB*W2,9.2*H2,Z],[s*HB*W2,9.2*H2+1.1,Z],[s*HB*w,9.2*h+1.1,z]],[0,9.5,(z+Z)/2],hex(0xe9ecea),0)}
  b.poly([[-HB*.55,-2.6,-92],[HB*.55,-2.6,-92],[HB*.55,9.2,-92],[-HB*.55,9.2,-92]],[0,3,0],hex(Az),18);
  for(let i=0;i<5;i++){const z=-46+i*25;for(const s of[-1,1]){b.box(s*8.6,10.2,z,.4,2,17,0xb9bfc0);b.box(0,10.2,z+s*8.4,17.4,2,.4,0xb9bfc0);b.box(0,13.4,z+s*9.2,17,5.2,.6,0x3d7a58,{b:.05})}b.box(0,9.35,z,17,.1,16.6,0x15181a)}
  // ponte de comando
  for(const[w,y,z,l,h]of[[22,11.7,-76,16,5],[20,16.2,-77,13,4],[19,20,-77.5,11,3.6],[24,23.4,-78,8,3.2]]){b.box(0,y,z,w,h,l,0xf3f4f2,{b:.1});b.box(0,y+.4,z+l/2+.02,w-1.6,1,.06,0x18222b,{m:4});for(const s of[-1,1])b.box(s*(w/2+.02),y+.4,z,.06,1,l-1.6,0x18222b,{m:4})}b.box(0,22,-86,5,9,5,0x1c8a4c,{b:.2});b.box(0,25.6,-86,5.1,1.2,5.1,0xf3f4f2);b.cyl(0,29,-78,.15,9,1,0xe9ecea);
  for(const s of[-1,1])qd(b,[s*(HB*.86+.35),6.8,74],[0,0,-s*7.5],[0,1.5,0],'pnv',[s,0,0],17)});Pt.nav.sol=1;
 Pt.gbT=new Mesh(b=>{b.cyl(0,7.5,0,1.5,15,1,0xf0f1ec,{n:18});b.box(0,15.5,0,3.6,2,3.6,AM,{b:.15,m:PR});b.box(.0,17.4,.6,2.4,2.4,2.4,AM,{b:.15,m:PR});b.box(0,17.6,1.85,1.8,1.2,.06,0x18222b,{m:4})});
 Pt.gbL=new Mesh(b=>{for(const s of[-1,1])cano(b,[[s*1.2,0,1.6],[s*.35,7.5,22]],.22,AM,PR,8);for(let i=1;i<8;i++)b.box(0,i*.95,1.6+i*2.6,2.4-i*.24,.14,.14,AM);cano(b,[[0,3.6,.2],[0,7.6,22]],.04,0x1d1f21)});
 Pt.car=new Mesh(b=>{b.box(0,1.15,-1.2,3.0,.25,12,0x3a4148);b.box(0,.75,5.2,1.1,.3,5.4,0x23282c);b.box(0,1.0,4.9,2.2,.3,1.6,0x3a4148);b.box(0,1.9,6.6,2.4,2.1,2.2,0xf0f1ee,{b:.15,m:PR});b.box(0,2.35,7.72,2.1,.9,.05,0x18222b,{m:4});for(const z of[-5.6,-4.4,3.9,6.8])for(const s of[-1,1])b.cyl(s*1.05,.5,z,.5,.4,0,0x17181a,{n:16});b.m=T(0,1.28,-1.4);pilha(b,9,2,1,()=>1,4);b.m=I4()});
 stP=QD.map(d=>({cx:d.x,cz:d.z,hx:d.P*DX/2+.05,hz:d.L*DZ/2+.05,h:0}));const s=(x,z,sx,sz)=>stP.push({cx:x,cz:PTZ+z,hx:sx/2,hz:sz/2,h:0});for(const[m,x,z]of Pt.fun)stP.push({cx:x,cz:z,hx:2.4,hz:7.5,h:0});for(let z=Z0+7;z<Z1-3;z+=14)for(const x of CX)s(x,z,1.5,1.7);s(-33.5,ZC,3.4,LZ);s((-W+PO[0])/2,Z1,W+PO[0],.6);s((W+PO[1])/2,Z1,W-PO[1],.6);s(13,Z1+4,8,.3);s(13,Z1+10,8,.3);s(17,Z1+7,.3,6);s(12.4,Z1+5.1,5.4,1);
 seed=S}
let stP=[],opera=1,opV=1,opT=0; // opera: 1 terminal trabalhando, 0 tudo parado para o inventário

/* ---- o que aparece em cada quadro ---- */
const ponteM=(x,z,y,cg,bal=0,cx=-11.5)=>{put(Pt.pB,T(cx,10.87,z));put(Pt.pT,T(x,10.87,z));const M=mul(T(x,y,z),mul(RZm(bal),RX(bal*.4)));put(Pt.pS,M);put(Pt.cab,[1,0,0,0,0,12.3-y-1.1,0,0,0,0,1,0,x,y+1.1,z,1]);if(cg)put(Pt.l4,mul(M,T(0,-UY+.28,0)))};
const empP=(x,z,h,cg)=>{const N=mul(T(x,0,z),mul(RY(h),[1.35,0,0,0,0,1.35,0,0,0,0,1.35,0,0,0,0,1]));for(const m of[flBody,flTeto,flMast,flMast2])put(m,N);put(flCl,mul(N,T(0,.15,0)));for(const[m,k]of[[flCE,1],[flCD,-1]])put(m,mul(N,T(k*.36,.65,.55)));for(const s of[-1,1]){put(flWF,mul(N,T(s*.46,.34,0)));put(flWR,mul(N,T(s*.42,.27,-1.35)))}if(cg)put(Pt.un1,mul(T(x+sin(h)*1.75,.25,z+cos(h)*1.75),RY(h+PI/2)))};
function cenarioP(now){const E_=camAtual,f=foco,den=f>=0||noArm(...E_),t=opT,M=T(0,0,PTZ);put(Pt.piso,M);put(Pt.par,M);if(!Pt.un1)Pt.un1=new Mesh(b=>pilha(b,1,1,1,()=>1,4));
 if(!den||E_[2]>AR.z1-40){for(const m of[Pt.chao,Pt.agua,Pt.mg,Pt.mor])put(m,M);if(!den){put(Pt.cob,M);put(Pt.nav,T(165,0,PTZ-85));const s=sua(clamp(abs((t/9)%2-1)*1.5-.25,0,1));
   for(let i=0;i<4;i++){const z=PTZ-85-33.5+i*25,g=i===1?lerp(-1.62,-.1,s):-.35-i*.12;put(Pt.gbT,T(165,9.2,z));const G=mul(T(165,9.2+16.5,z),RY(g));put(Pt.gbL,G);if(i===1){const p=tp(G,[0,7.5,22]),y=lerp(4+abs(s-.0)*0,12,sin(clamp(s,0,1)*PI))+lerp(0,2,s);put(Pt.pS,mul(T(p[0],y,p[2]),RY(g)));put(Pt.l4,mul(T(p[0],y-UY+.28,p[2]),RY(g)));put(Pt.cab,[1,0,0,0,0,max(1,p[1]-y-1.1),0,0,0,0,1,0,p[0],y+1.1,p[2],1])}}
   for(const z of[-118,-70,-36])put(Pt.car,T(140,.02,PTZ+z));put(Pt.car,mul(T(66+(t*5)%50,5.62,PTZ-94),RY(PI/2)))}}
 if(!den&&hypot(E_[0],E_[2]-AR.z1)>75)return;
 if(f<0){put(Pt.vig,M);put(Pt.col,M);put(Pt.tri,M);for(let i=0;i<10;i++){const z=-583+i*13.4;if(vis(-33.5,2,z,9)){put(Pt.vag,T(-33.5,.06,z));put(i===8?Pt.vagV:Pt.vagC,T(-33.5,.06,z))}}
  for(const[m,x,z]of Pt.fun)if(vis(x,3,z,10))put(m,T(x,0,z));opV>.02||opera?ponteM(13.5+sin(t*.30)*8,-520+sin(t*.21)*46,6.6+sin(t*.4)*1.8,1,sin(t*2)*.01,13.5):ponteM(13.5,-572,8.4,0,0,13.5);
  for(const[x,z,h,c]of[[-27.5,-540,PI*.5,1],[24,-466,PI,0],[27.5,-466.5,PI,0]])empP(x,z,h,c);if(poEmp)empP(poEmp.x,poEmp.z,poEmp.h,1)}
 QD.forEach((d,i)=>{if((f<0||f===i)&&vis(d.x,3,d.z,10)){put(Pt.q[i][qdOk&&i>1?1:0],T(d.x,0,d.z));if(i===3&&carga4)put(Pt.l4,T(d.x,2*UY,d.z-.0+(3.5-3.5)*DZ))}});
 if(f<0){const p=PON;p?ponteM(p.x,p.z,p.y,p.cg,p.bal):opV>.02||opera?ponteM(-11.5+sin(t*.34+1)*6,-490+cos(t*.27)*22,7.2+sin(t*.45)*1.0,1,sin(t*2.3)*.012):ponteM(-11.5,-572,8.4,0)}}
function cameraP(dt,fov,off,port){if(PON&&PON.on){const p=PON,e=[p.x*.86-1.6,12.4,p.z+(port?12.5:11)],t=[p.x*.94-.7,port?3.6:4.2,p.z-1.5];if(camE){camE=camE.map((v,i)=>damp(v,e[i],7,dt));camT=camT.map((v,i)=>damp(v,t[i],8,dt))}else{camE=e;camT=t}return{e:camE,t:camT,fov:fov*PI/180,off:port&&st==='fala'?.2:off}}
 const s=sin(camA),c=cos(camA);let D=port?4.2:3.9;const na=()=>{const x=P.x-s*D,z=P.z-c*D;return stP.some((o,i)=>i<QD.length+Pt.fun.length&&abs(x-o.cx)<o.hx+.35&&abs(z-o.cz)<o.hz+.35)||noArm(P.x,1,P.z)&&!noArm(x,1,z)&&(x<-14.5||x>6.5)&&z<AR.z1+1};while(D>1.2&&na())D-=.2;
 const e=[P.x-s*D,2.35-(3.9-min(D,3.9))*.1,P.z-c*D],t=[P.x+s*1.5,1.3+(port?.25:0),P.z+c*1.5];if(camE){camE=camE.map((v,i)=>damp(v,e[i],9,dt));camT=camT.map((v,i)=>damp(v,t[i],12,dt))}else{camE=e;camT=t}return{e:camE,t:camT,fov:fov*PI/180,off:port&&st==='fala'?.2:off}}
const guiaP=m=>[[P.x,P.z],...rotaP([P.x,P.z],[m.x,m.z]),[m.x,m.z]];
/* caminho pelas ruas entre as quadras */
const rotaP=(a,b)=>{const RX_=[-22,-11.6,-2.2],RZ_=[-468.5,-492,-516.5],cruza=(p,q)=>stP.some(o=>{for(let k=1;k<24;k++){const x=lerp(p[0],q[0],k/24),z=lerp(p[1],q[1],k/24);if(abs(x-o.cx)<o.hx+.3&&abs(z-o.cz)<o.hz+.3)return 1}return 0});if(!cruza(a,b))return[];
 const N=[a,b];for(const x of RX_)for(const z of RZ_)N.push([x,z]);for(const z of[-479,-505])for(const x of RX_)N.push([x,z]);const D=N.map(()=>1e9),pv=[],ok=[];D[0]=0;for(;;){let u=-1;N.forEach((_,i)=>{if(!ok[i]&&D[i]<1e9&&(u<0||D[i]<D[u]))u=i});if(u<0||u===1)break;ok[u]=1;N.forEach((n,i)=>{if(ok[i])return;const d=D[u]+hypot(n[0]-N[u][0],n[1]-N[u][1]);if(d<D[i]-.01&&!cruza(N[u],n)){D[i]=d;pv[i]=u}})}const o=[];let i=pv[1];while(i>0){o.unshift(N[i]);i=pv[i]}return o};
let rotaG={k:'',o:[]};

/* ---- ponte rolante: o analógico leva a ponte e o carro; o botão pega e solta ---- */
function movePonte(x,y,dt){const p=PON;if(p.tr)x=y=0;p.vx=damp(p.vx,x*5,2.6,dt);p.vz=damp(p.vz,-y*6,2.4,dt);const a=pend.find(q=>q.dica());if(a&&!p.tr){const dx=a.x-p.x,dz=a.z-p.z,d=hypot(dx,dz);if(d<2.2){const k=(1-hypot(x,y)*.75)*(1-d/2.6);p.x+=dx*k*3.2*dt;p.z+=dz*k*3.2*dt}}
 p.x=clamp(p.x+p.vx*dt,-21,-2);p.z=clamp(p.z+p.vz*dt,-580,-458);p.bal=damp(p.bal,clamp(p.vx*.016,-.09,.09),3,dt)+sin(tempo*2.1)*.0015;P.x=p.x;P.z=p.z;P.v=0}
const desce=async y=>{PON.tr=1;const a=PON.y,T_=max(1.1,abs(y-a)*.32);let t0=tempo;await ate(()=>{const k=clamp((tempo-t0)/T_,0,1);PON.y=lerp(a,y,sua(k));return k>=1})};
function passoP(dt){opV=damp(opV,opera,1.4,dt);if(!opera&&opV<.02)opV=0;opT+=dt*opV;if(poEmp&&poEmp.v){poEmp.x+=sin(poEmp.h)*poEmp.v*dt;poEmp.z+=cos(poEmp.h)*poEmp.v*dt;if(abs(poEmp.x)>36)poEmp=null}motor()}

/* ---- roteiro ---- */
const FN3=['Chegada','Contagem','Conciliação','Ponte','Fechamento'];
const TOP={aereo:t=>{const a=.95-t*.022,p=innerHeight>innerWidth,r=(205-min(40,t*2.4))*(p?1.22:1);return[[sin(a)*r+18,(92-min(26,t*1.8))*(p?1.2:1),PTZ+cos(a)*r+20],[p?-12:24,0,PTZ-14]]},
 porta:t=>[[-9+t*.12,2.6,-431.5],[-3.2,1.7,-446]],
 trem:t=>{const k=sua(clamp(t/10,0,1));return[[-25.6,3.6,lerp(-466,-486,k)],[-33.2,1.5,lerp(-478,-503,k)]]},
 ponte:t=>[[-19+t*.25,4.2,-519],[12,8.4,-541]],
 geral:t=>{const a=.35+t*.03;return[[-23+sin(a)*4,10.8,-458],[6,2,-520]]},
 navio:t=>{const a=t*.03;return[[116-a*20,17+a*6,PTZ-20+a*20],[163,8,PTZ-86]]},
 lado:t=>[[126,5.5,PTZ-128+t*1.2],[158,12,PTZ-92]],
 fora:t=>[[-9.5+t*.3,2.7,-440.5],[-9.5,6.2,-478]],vagao:()=>[[-27.6,2.7,-472.5],[-33.3,1.5,-476.2]],q4:()=>[[-1.6,4.9,-502.6],[-6.2,3.9,-505.4]]};
const camP=f=>cena3(f);
async function h0(){fase(0);limpa();foco=-1;Object.assign(P,{x:-4.2,z:-436,h:PI});camA=PI;camE=null;mpos=[-6,-435];Mt={x:-6,z:-435,h:PI};npcs={port:{x:-3.2,z:-446,h:0}};meta('');
 camP(TOP.aereo);await diz('marta',`Chegamos${nm()}! Este é o <b>Porto de Santos</b>. O armazém branco guarda a celulose da Suzano antes de ela sair do país.`);
 await diz('marta','Está vendo a linha de trem em volta dele? É a <b>pera ferroviária</b>: o trem entra carregado, dá a volta e sai vazio, sem manobrar.');
 cine=null;camE=null;meta('Encontre o analista portuário','Ele está no portão do armazém');let f=0;pend.push({id:'port',x:-3.2,z:-446,r:2.7,b:'Conversar',y:2.4,dica:()=>1,f:()=>f=1});await ate(()=>f);mpos=[P.x-1.4,P.z+.5];
 await diz('port','Bem-vindos ao terminal! Eu sou o <b>analista portuário</b>. Vou mostrar a operação antes de vocês começarem.');
  camP(TOP.fora);await diz('port','Por enquanto a gente fica <b>do lado de fora</b>. Está vendo a ponte rolante trabalhando lá dentro? Com ela em movimento, <b>ninguém entra</b>. Enquanto isso, eu explico.',['Ver a operação']);
 camP(TOP.geral);await diz('port','Este é o armazém: cabem mais de <b>150 mil toneladas</b> de celulose. Cada bloco desses é uma <b>quadra</b>.');
 camP(TOP.trem);await diz('port','A celulose vem da fábrica <b>de trem</b>. Os vagões entram aqui dentro, a lona abre e a carga é descarregada.');
 camP(TOP.ponte);await diz('port','Quem empilha são as <b>pontes rolantes</b>. O operador fica na sala de controle, do lado de fora, e comanda tudo por joystick.');
 camP(TOP.navio);await diz('port','Quando o navio atraca, as carretas levam a carga pelo viaduto até o cais. O guindaste desce tudo no <b>porão</b>, e ela segue para o mundo.');
 cine=null;camE=null;await decide('hunid','port','A menor carga que a gente movimenta é a <b>unidade</b>: 8 fardos de 250 kg, 2 toneladas. Uma pilha de 10 unidades tem quanto?',[
  ['10 toneladas',0,'10 é o número de unidades. Cada uma pesa 2 toneladas.'],['20 toneladas',1,'Isso, 20 toneladas. Por isso errar uma unidade aqui já faz diferença.'],['80 toneladas',0,'80 é o número de fardos: 10 unidades de 8. Em peso, cada unidade tem 2 toneladas.']]);
 camP(TOP.fora);await decide('hentra','port','A ponte ainda está levando carga lá dentro. Já dá para entrar e ir adiantando a contagem?',[
  ['Sim, andando pela faixa',0,'A faixa protege da empilhadeira. Da carga suspensa, não: são toneladas passando por cima da sua cabeça.'],
  ['Sim, de capacete e colete',0,'Capacete não segura uma carga de várias toneladas. O EPI não substitui a área parada.'],
  ['Não. Só com a ponte parada',1,'Isso mesmo. Ponte em movimento, ninguém entra no armazém.'+regra('Só se entra no armazém com a ponte rolante parada.')]]);
 await decide('hcorte','marta','Então vamos preparar o inventário. O que precisa parar antes de começar?',[
  ['Só a ponte rolante',0,'Se o trem continua chegando e o navio continua carregando, o saldo muda no meio da contagem.'],
  ['Nada, a gente conta rápido',0,'Com carga entrando e saindo, a base e a contagem nunca vão falar do mesmo momento.'],
  ['O recebimento, o embarque e as pontes',1,'Perfeito. Para o <b>recebimento</b> do trem, para o <b>embarque</b> do navio e param as pontes. Aí sim eu tiro a base.'+regra('Para iniciar o inventário no porto, param o recebimento e o embarque.')]]);
 opera=0;meta('Parando a operação','Aguarde do lado de fora');await espera(2.6);sfx('ok');await escuro(()=>{opV=0;Object.assign(P,{x:-5.2,z:-444.5,h:PI});camA=PI;Mt={x:-7,z:-443.6,h:PI};mpos=[-7,-443.6];npcs={port:{x:-3,z:-445.6,h:-.4}}});cine=null;camE=null;
 await diz('port','Confirmado no rádio: trem parado, navio parado, <b>pontes desligadas</b>. São 10h. Podemos entrar.');await diz('marta','E a <b>base das 10h</b> já saiu. Daqui para a frente, nada entra e nada sai até a gente terminar.',['Entrar']);
 npcs.port.vai=[-3.4,-468.6];mpos=[-6.4,-467.8];f=0;meta('Entre no armazém','Vá pela faixa');pend.push({id:'dentro',x:-4.2,z:-468,r:2.1,auto:()=>P.z<-464,y:2.2,dica:()=>1,f:()=>f=1});await ate(()=>f)}
const pertoP=()=>{Object.assign(P,{x:-11.6,z:-467.5,h:PI});camA=PI;camE=null;Mt={x:-13.4,z:-468.4,h:PI};mpos=[-13.4,-468.4];npcs={port:{x:-9.4,z:-466.6,h:PI}}};
/* contagem guiada, um passo por vez: material, comprimento, altura, profundidade e topo. A linha na tela mostra o que contar */
let med=null,offV=0;
const offP=()=>min(.7,$('fala').offsetHeight/innerHeight+.02),
 vistaP=(i,v)=>{const d=QD[i],p=innerHeight>innerWidth,l=d.L*DZ,h=d.H*UY+(i===3?UY:0),w=d.P*DX,ty=tan((p?64:52)*PI/360),tx=ty*innerWidth/innerHeight,liv=max(.3,1-offP()-.16),D=(a,b)=>max(a/2/tx,b/2/(ty*liv))*1.1,xE=d.x+w/2;
 if(v===0){const m=marcaMat(i),q=p?1.75:1.9;return{e:[m[0]+q,m[1]+.12,m[2]-.22],t:[m[0],m[1]+.02,m[2]-.22]}}
 if(v===1||v===2){const q=D(l+1.3,h+2)+w/2,a=.17;return{e:[d.x+q*cos(a),h/2+q*sin(a),d.z],t:[d.x,h/2-.2,d.z]}}
 if(v===3){const q=D(w+1.4,h+2.2)+l/2,a=.24;return{e:[d.x+.01,h/2+q*sin(a),d.z+q*cos(a)],t:[d.x,h/2,d.z+l*.2]}}
 const q=p?D(w+1.4,l+1.6):D(l+1.6,w+1.6);return{e:p?[d.x,h+q,d.z+.6]:[d.x-.6,h+q,d.z],t:[d.x,h,d.z]}},
 // onde está impressa a sigla do material no fardo mostrado de perto
 marcaMat=i=>{const d=QD[i],a=d.L>>1,j=d.P-1,e=flF(a,j,0),u=e?.90:.115;return[d.x+(j-(d.P-1)/2)*DX+UX/2,UY*(1-1.62/4),d.z+(a-(d.L-1)/2)*DZ+UZ/2-u*UZ]};
/* pontos da linha e bloco pintado de amarelo: cresce uma unidade a cada toque no + */
const medeP=()=>{const{i,v,n}=med,d=QD[i],w=d.P*DX/2,l=d.L*DZ/2,H_=d.H*UY,x=d.x,z=d.z;
 if(v===0)return{alvo:marcaMat(i),t:'Leia aqui'};
 if(v===1)return{a:[x+w+.55,.03,z+l],b:[x+w+.55,.03,z-l],t:'Comprimento',lado:'b',cx:[x+w-UX/2,UY/2,z+l-n*DZ/2,UX+.09,UY+.05,n*DZ]};
 if(v===2)return{a:[x+w+.05,.03,z+l+.38],b:[x+w+.05,H_,z+l+.38],t:'Altura',lado:'d',cx:[x+w-UX/2,n*UY/2,z+l-DZ/2,UX+.09,n*UY,DZ+.05]};
 if(v===3)return{a:[x-w,.03,z+l+.55],b:[x+w,.03,z+l+.55],t:'Profundidade',lado:'b',cx:[x-w+n*DX/2,UY/2,z+l-UZ/2,n*DX,UY+.05,UZ+.09]};
 return{q:[[x-w,H_,z-l],[x+w,H_,z-l],[x+w,H_,z+l],[x-w,H_,z+l]],t:'Topo',lado:'c'}};
const projP=p=>{const m=VPc,k=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/k*.5+.5)*innerWidth,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/k*.5)*innerHeight]};
function pintaMed(){const S=$('med');if(mapaE&&loc===3&&st==='fala')return pintaMapa();if(!med||loc!==2||st!=='fala'){if(!S.hasAttribute('hidden'))S.setAttribute('hidden','');return}S.removeAttribute('hidden');const g=medeP(),f=v=>v.toFixed(1);let h='',c;
 const linha=(d,z='')=>`<path d="${d}" class="lo"/><path d="${d}" class="li" ${z}/>`;
 if(g.alvo){const[x,y]=projP(g.alvo),r=clamp(innerWidth*.075,26,40);h=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r*1.05)}" ry="${f(r*.72)}" class="lo"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r*1.05)}" ry="${f(r*.72)}" class="li"/>`;c=[x,y-r*.72-24]}
 else if(g.q){const q=g.q.map(projP);h=linha('M'+q.map(p=>p.map(f).join(' ')).join('L')+'Z','stroke-dasharray="10 7"');c=[(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,min(...q.map(p=>p[1]))-17]}
 else{const a=projP(g.a),b=projP(g.b),k=Math.atan2(b[1]-a[1],b[0]-a[0]),pt=(p,s)=>{const q=k+(s?PI:0);return`M${f(p[0]+cos(q+.5)*15)} ${f(p[1]+sin(q+.5)*15)}L${f(p[0])} ${f(p[1])}L${f(p[0]+cos(q-.5)*15)} ${f(p[1]+sin(q-.5)*15)}`};h=linha(`M${a.map(f).join(' ')}L${b.map(f).join(' ')}${pt(a,0)}${pt(b,1)}`);c=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(g.lado==='b')c[1]+=22;else c[0]+=50}
 const L=g.t.length*9.2+24,x=clamp(c[0],L/2+8,innerWidth-L/2-8),y=max(c[1],74);h+=`<rect x="${f(x-L/2)}" y="${f(y-15)}" width="${f(L)}" height="30" rx="8" class="lr"/><text x="${f(x)}" y="${f(y+6)}" class="lt">${g.t}</text>`;S.innerHTML=h}
const caixaMed=()=>{if(!med||st!=='fala')return;const g=medeP();if(!g.cx)return;Pt.cubo=Pt.cubo||new Mesh(b=>b.box(0,0,0,1,1,1,0xffffff));const[x,y,z,a,b,c]=g.cx;put(Pt.cubo,[a,0,0,0,0,b,0,0,0,0,c,0,x,y,z,1],[1,.72,.05,2.42])};
/* câmera desliza de uma vista para a outra */
function vaiVista(i,v){const a=vistaP(i,v),o=cine&&cine.cheio?{e:cine.e.slice(),t:cine.t.slice()}:null,t0=tempo,k=()=>calmo||!o?1:sua(clamp((tempo-t0)/.8,0,1));if(!o)offV=offP();cine={cheio:1,get e(){return o?o.e.map((q,n)=>lerp(q,a.e[n],k())):a.e},get t(){return o?o.t.map((q,n)=>lerp(q,a.t[n],k())):a.t}}}
const passoC=(i,v,html,ops,volta)=>viva(ok=>{st='fala';quemFala='';teclas=[];$('fi').hidden=true;$('fq').textContent=med?`${QD[i].n} · passo ${v+1} de 5`:'Resultado da contagem';$('ft').innerHTML=html;$('fo').innerHTML=(volta?'<div class="vl"><button class="op" data-r="-1">Voltar</button>':'<div class="vl">')+'</div>';const B=$('fo').firstChild;ops.forEach((o,k)=>{const b=document.createElement('button');b.className=ops.length>1?'op':'sg';b.textContent=o;b.dataset.r=k;if(ops.length>1){let g=$('fo').querySelector('.gr');if(!g){g=document.createElement('div');g.className='gr g'+ops.length;$('fo').insertBefore(g,B)}g.append(b)}else B.append(b)});if(!B.children.length)B.remove();
 $('fo').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(performance.now()-tFala<220)return;teclas=[];ok(+b.dataset.r)});tFala=performance.now();teclas=ops.length>1?[...$('fo').querySelectorAll('button:not([data-r="-1"])')]:[$('fo').querySelector('[data-r="0"]')];$('fala').hidden=false;$('fala').scrollTop=0;document.body.classList.add('cf');vaiVista(i,v)});
/* um contador só, grande */
const contador=(n,a,b,un)=>`<div class="ct"><button data-d="-1" aria-label="Menos um">−</button><b id="ctn">${n}</b><button data-d="1" aria-label="Mais um">+</button></div>`,
 ligaCt=(n,mn,mx,f)=>{const m=d=>{n=clamp(n+d,mn,mx);$('ctn').textContent=n;tone(1400,0,.04,.05);f(n)};$('ft').querySelectorAll('.ct button').forEach(b=>b.onclick=()=>m(+b.dataset.d))};
async function contaP(i){const d=QD[i],V=[1,1,1,0];let mt='',p=0;foco=i;cine=null;
 while(p<6){med={i,v:min(p,4),n:p===1?V[0]:p===2?V[2]:p===3?V[1]:0};
  if(p===0){const k=await passoC(i,0,'<h3>Qual é o material?</h3><p>Leia a sigla impressa no fardo e anote.</p>',MAT);mt=MAT[k];if(mt!==d.mt){E.dec.hmat=0;sfx('erro');med={i,v:0,n:0};await passoC(i,0,`<h3>Olhe de novo</h3><p>Você anotou <b>${mt}</b>. Leia a sigla dentro do círculo, embaixo da marca.</p>`,['Tentar de novo']);continue}sfx('ok');p=1;continue}
  if(p<4){const D=[0,2,1][p-1],T_=[['comprimento','Conte as unidades seguindo a linha, de uma ponta à outra.'],['altura',i===3?'Conte as camadas <b>cheias</b>, do chão até onde a linha termina.':'Conte as camadas, do chão até o topo.'],['profundidade','Agora de ponta: conte as colunas, da esquerda para a direita.']][p-1];
   const q=passoC(i,p,`<h3>Quantas no ${T_[0]}?</h3>`.replace('no altura','na altura').replace('no profundidade','na profundidade')+`<p>${T_[1]}</p>`+contador(V[D]),['Confirmar'],1);ligaCt(V[D],1,20,n=>{V[D]=n;med.n=n});const k=await q;if(k<0){p--;continue}sfx('ok');p++;continue}
  if(p===4){const k=await passoC(i,4,`<h3>Como está o topo?</h3><p>Visto de cima: tem lugar vazio ou unidade sobrando em cima?</p>`,['Está cheio','Falta','Sobra'],1);if(k<0){p--;continue}V[3]=0;if(k){const s=k===1?-1:1;let n=1;const q=passoC(i,4,`<h3>Quantas ${k===1?'faltam':'sobram'}?</h3><p>${k===1?'Conte os lugares vazios. Os mais escuros estão mais baixos.':'Conte só as que estão em cima da pilha.'}</p>`+contador(1),['Confirmar'],1);ligaCt(1,1,30,v=>n=v);const o=await q;if(o<0)continue;V[3]=s*n}sfx('ok');p=5;continue}
  med=null;const n=max(0,V[0]*V[1]*V[2]+V[3]),k=await passoC(i,4,`<h3>${d.n}: ${mt}</h3><div class="rs"><div><span>Comprimento</span><b>${V[0]}</b></div><i>×</i><div><span>Altura</span><b>${V[2]}</b></div><i>×</i><div><span>Profundidade</span><b>${V[1]}</b></div>${V[3]?`<i>${V[3]>0?'+':'−'}</i><div><span>${V[3]>0?'Sobram':'Faltam'}</span><b>${abs(V[3])}</b></div>`:''}</div><p class="tp"><b>${n} unidades</b> de ${mt}, ${n*2} toneladas</p>`,['Gravar contagem'],1);if(k<0){p=4;continue}E.q[i]={v:V,n,mt,top:1};break}
 med=null;$('fala').hidden=true;document.body.classList.remove('cf');st='joga';foco=-1;cine=null;camE=null;sfx('ok');grava()}
async function h1(){fase(1);limpa();med=null;foco=-1;qdOk=0;carga4=1;E.q={};delete E.dec.hmat;await escuro(pertoP);
 await diz('marta','Ninguém bipa unidade por unidade numa pilha dessas. A gente mede: <b>comprimento × altura × profundidade</b>.');
 await diz('marta','Primeiro, leia o <b>material</b> impresso no fardo: JSP, RSP, LSP ou EP. Depois, siga a <b>linha amarela</b>. Ela mostra o que contar em cada passo.',['Começar']);
 const n=()=>QD.filter((_,i)=>E.q[i]).length,m=()=>meta('Conte as quadras 1 a 4',`${n()} de 4 contadas`);m();const LU=[[-11.6,-478],[-2.2,-479],[-11.6,-504],[-2.2,-505]];
 QD.forEach((d,i)=>pend.push({id:'c'+i,x:LU[i][0],z:LU[i][1],r:3.2,b:'Contar',y:2.6,fica:1,dica:()=>!E.q[i],f:async()=>{await contaP(i);m()}}));mpos=[-13.2,-466.8];
await ate(()=>n()>=2&&st==='joga');await espera(.4);await decide('hnavio','port','Pessoal, chamaram do cais: o navio quer voltar a carregar <b>agora</b>. O que eu respondo?',[
  ['Pode levar, depois a gente acerta',0,'Se sair carga agora, a contagem não vai bater com a base das 10h, e ninguém vai saber por quê.'],
  ['Libera só das quadras que já contamos',0,'Para carregar, a ponte teria que ligar, com a gente aqui dentro. E a base das 10h deixaria de valer.'],
  ['Só quando o inventário terminar',1,'Certo! O embarque continua parado. Eu aviso o cais assim que vocês liberarem.']]);
 await ate(()=>n()===4&&st==='joga');pend=[];await escuro(pertoP);const er=QD.map((_,i)=>i).filter(i=>E.q[i].n!==QD[i].q);E.dec.hcont=er.length?0:1;if(!('hmat'in E.dec))E.dec.hmat=1;
 await diz('marta',er.length?`Fiz a <b>segunda contagem</b> enquanto isso. Não bateu em ${er.length===1?'uma quadra':er.length+' quadras'}:${er.map(i=>`<p><b>${QD[i].n}</b>: você ${E.q[i].n}, certo <b>${QD[i].q}</b>. ${QD[i].d}</p>`).join('')}`:'Fiz a <b>segunda contagem</b> enquanto isso, e as quatro quadras bateram. Contagem confirmada!',[er.length?'Conferir e corrigir':'Continuar']);QD.forEach((d,i)=>E.q[i]={v:E.q[i].v,n:d.q,mt:d.mt,top:1});grava()}
const tabP=(f,x)=>`<div class="tr q4"><p><b>Quadra</b><span>Sistema</span><i>Contado</i></p>${QD.map(f).join('')}</div>${x||''}`;
async function h2(){fase(2);limpa();foco=-1;qdOk=0;carga4=1;const e=['',''];await escuro(()=>{pertoP();npcs.conf={x:-28.2,z:-475.4,h:PI/2}});meta('Conciliação','Base das 10h × contagem');
 await diz('marta','Agora a base das 10h contra a nossa contagem.',['Abrir a base']);pcOn(1);okPC('OK',null);$('cf').hidden=true;$('aju').hidden=true;$('ptt').textContent='Conciliação: base × contagem';dicaPC('Toque nas quadras que <b>não batem</b>.');$('tela').innerHTML=tabP((d,i)=>`<button data-i="${i}"><b>${d.n} · ${d.mt}</b><span>${d.s}</span><i>${d.q}</i></button>`);stat('0 de 3 diferenças');let n=0;
 await viva(ok=>$('tela').querySelectorAll('.tr button').forEach(b=>b.onclick=()=>{if(b.className)return;const d=QD[b.dataset.i];if(d.s===d.q){sfx('nada');return stat(`${d.n}: ${d.s} e ${d.q}, está certo`,'er')}b.className='ma';n++;sfx('bip');stat(`${n} de 3 diferenças`,n===3?'bo':'');if(n===3)ok()}));await espera(.9);pcOn(0);
 await decide('hpista','marta','Na quadra 1 <b>sobram 8</b>. Na 3 <b>faltam 4</b>, e na 4 <b>sobram 4</b>. O que isso parece?',[
  ['Três perdas para ajustar',0,'Sobra não é perda. E repare: falta 4 de um lado e sobra 4 do outro.'],
  ['A 3 e a 4 têm a mesma causa. A 1 é outra história',1,'Também acho. Mesmo número, uma falta e a outra sobra: cara de carga guardada na quadra errada. A quadra 1 fica bem do lado do <b>trem</b>.'],
  ['Contamos errado de novo',0,'As duas contagens bateram. O físico é esse. Agora é achar o motivo.']]);
 const fi=()=>$('fic').innerHTML=['Quadra 1','Quadras 3 e 4'].map((l,i)=>`<li class="${e[i]?'ok':''}"><b>${l}</b><span>${e[i]||(i?'falta 4 e sobra 4':'sobram 8 unidades')}</span></li>`).join(''),poe=(i,t)=>{e[i]=t;fi();sfx('ok');meta('Siga as pistas',`${e.filter(Boolean).length} de 2 explicadas`)};fi();$('fic').hidden=false;meta('Siga as pistas','0 de 2 explicadas');mpos=[-13.2,-466.8];
 pend.push({id:'conf',x:-28.2,z:-475.4,r:2.8,b:'Conversar',y:2.4,fica:1,dica:()=>!e[0],f:async()=>{if(e[0])return;await diz('conf','A quadra 1? Fomos nós. Às 9h30, <b>antes da parada</b>, a gente descarregou <b>8 unidades</b> deste vagão e pôs lá.');camP(TOP.vagao);await diz('conf','A nota chegou, mas a <b>entrada</b> ainda não foi lançada. No sistema, essa carga ainda está <b>em trânsito</b>.');cine=null;camE=null;
  await decide('hmb5t','marta','Onde a gente confirma isso no SAP?',[['Na MB52',0,'A MB52 mostra o saldo que já é do centro. Essas 8 ainda não entraram, por isso sobram.'],['Na MB5T',1,'Isso, a <b>MB5T</b> mostra o que está vindo. Conferi aqui: 8 unidades, com a nota deste trem. Bateu.'],['Na LX02',0,'A LX02 mostra o que está em cada posição, segundo o sistema. Para ele, essas 8 ainda não chegaram.']]);poe(0,'chegaram de trem, sem entrada')}});
 pend.push({id:'q4',x:-2.2,z:-505,r:3,b:'Conferir',y:2.6,fica:1,dica:()=>!e[1],f:async()=>{if(e[1])return;cine={e:TOP.q4()[0],t:TOP.q4()[1]};await decide('hq4','marta',`Leia o que está <b>gravado no fardo</b>. O que tem de diferente nas 4 de cima?<div class="fd"><figure><img src="${FARDO[2]}" alt="Fardo de cima, código D05A403018"><figcaption>Em cima<b>JSP<br>D05A403018</b></figcaption></figure><figure><img src="${FARDO[3]}" alt="Fardo de baixo, código D05A407021"><figcaption>Embaixo<b>LSP<br>D05A407021</b></figcaption></figure></div>`,[['Nada, são iguais',0,'Compare a sigla: embaixo é <b>LSP</b>, lote A407. E em cima?'],['É JSP, lote A403: da quadra 3',1,'Achou! São as 4 que faltavam na <b>quadra 3</b>. A ponte pôs a carga na quadra vizinha.'],['Estão avariadas',0,'Estão inteiras. Compare a sigla e o código, letra por letra.']]);cine=null;camE=null;poe(1,'4 unidades na quadra errada')}});
 await ate(()=>e.every(Boolean)&&st==='joga');$('fic').hidden=true;pend=[]}
async function h3(){fase(3);limpa();foco=-1;qdOk=0;carga4=1;await escuro(()=>{Object.assign(P,{x:5.4,z:-442.6,h:PI/2});camA=PI/2;camE=null;Mt={x:3.8,z:-441,h:PI/2};mpos=[3.8,-441];npcs={port:{x:8,z:-443.4,h:-PI/2}}});
 await diz('port','São 8 toneladas, então quem devolve é a <b>ponte rolante</b>. Hoje eu deixo você operar, comigo do lado.');
await decide('hseg','port','Para mover a carga, a ponte vai ter que <b>ligar de novo</b>. O que vem antes?',[
  ['Ligo e passo bem alto, acima das pessoas',0,'Nunca. Carga suspensa pode cair, e não existe altura segura para passar sobre alguém.'],
  ['Todo mundo sai do armazém e a área fica isolada',1,'É isso. Já estamos do lado de fora, e o armazém está vazio. Agora pode ligar.'+regra('Nunca se passa carga suspensa por cima de ninguém.')],
  ['Buzino e já começo',0,'A buzina avisa, mas não isola nada. Alguém lá dentro pode não ouvir.']]);
 await diz('port',`${toque?'O <b>analógico</b> leva a ponte':'<b>W, A, S e D</b> levam a ponte'} para os lados, para a frente e para trás. Pare em cima da seta e aperte <b>${toque?'o botão':'E'}</b>.`,['Assumir a ponte']);
 await escuro(()=>{npcs={};mpos=[3.8,-441];PON={on:1,x:-11.5,z:-484,y:8.4,vx:0,vz:0,bal:0,cg:0,tr:0};camE=null});Mt=null;meta('Pegue as 4 unidades','Quadra 4, seta amarela');let f=0;const d3=QD[2],d4=QD[3],a4=[d4.x,d4.z],a3=[d3.x+DX,d3.z+(3.5-4.5)*DZ],yp=UY*3-.28;
 pend.push({id:'pega',x:a4[0],z:a4[1],r:.75,b:'Pegar',y:7.1,dica:()=>!f,f:async()=>{f=1;PON.x=a4[0];PON.z=a4[1];PON.vx=PON.vz=0;await desce(yp);PON.cg=1;carga4=0;sfx('ok');await espera(.3);await desce(8.4);PON.tr=0;f=2}});await ate(()=>f===2);
 meta('Leve até a quadra 3','Encaixe no vão do topo');pend=[{id:'solta',x:a3[0],z:a3[1],r:.7,b:'Soltar',y:7.1,dica:()=>f===2,f:async()=>{f=3;PON.x=a3[0];PON.z=a3[1];PON.vx=PON.vz=0;await desce(yp);PON.cg=0;qdOk=1;sfx('ok');await espera(.35);await desce(8.4);PON.tr=0;f=4}}];await ate(()=>f===4);
 E.dec.hponte=1;sfx('win');await espera(.4);await diz('port','Encaixe perfeito! Quadra 3 com <b>84</b> e quadra 4 com <b>48</b>, igual ao sistema. Ponte <b>desligada</b> de novo: já podemos voltar.');PON=null;grava()}
async function h4(){fase(4);limpa();foco=-1;PON=null;qdOk=1;carga4=0;await escuro(pertoP);meta('Feche o inventário','Diga o que fazer com cada diferença');
 await decide('hc1','marta','As 4 unidades voltaram para a quadra 3. Precisa de ajuste?',[['Sim, baixa em uma e entrada na outra',0,'O saldo do centro nunca esteve errado. Se você ajustar agora, aí sim ele fica errado.'],['Não. Era só o lugar, e já foi corrigido',1,'Isso. Erro de <b>posição</b> se resolve movendo a carga.']]);
 await decide('hc2','marta','E as <b>8 unidades</b> do trem, que estão aqui sem entrada?',[
  ['Ajusto como sobra de inventário',0,'Aí, quando lançarem a nota, o sistema soma de novo e fica com 8 a mais do que existe.'],
  ['Peço o lançamento da entrada da nota',1,'Perfeito. A carga tem dono e tem nota. Com a <b>entrada</b> lançada, o saldo vai de 82 para 90.'+regra('Sobra também se investiga. Muitas vezes é só uma entrada que não foi lançada.')],
  ['Mando as 8 de volta para o vagão',0,'A carga está certa e no lugar certo. O que falta é o registro.']]);
 await diz('port','Entrada lançada! Podem conferir.');pcOn(1);$('cf').hidden=true;$('aju').hidden=true;$('ptt').textContent='Resultado do inventário';dicaPC('Quatro quadras, quatro certas. <b>Nenhum ajuste de perda</b>.');const S=[90,94,84,48],tt=S.reduce((a,b)=>a+b);$('tela').innerHTML=tabP((d,i)=>`<button disabled><b>${d.n} · ${d.mt}</b><span>${S[i]}</span><i>${S[i]} ✓</i></button>`,`<p class="tp">Total: <b>${tt} unidades</b>, ${tt*2} toneladas de celulose</p>`);stat('Sistema e armazém batem','bo');sfx('win');await viva(ok=>{okPC('OK, enviar',ok);$('okb').focus()});okPC('OK',null);pcOn(0);
 opera=1;camP(TOP.navio);await diz('port','Inventário fechado: <b>recebimento e embarque liberados</b>! O navio voltou a carregar, e a nossa celulose vai para o <b>outro lado do oceano</b>.');camP(TOP.lado);await diz('marta',`Da floresta ao porto, você viu o caminho inteiro${nm()}. E, em cada parada, o inventário garante que o sistema conta a verdade.`,['Ver o resultado']);fimP()}
const DEC3={hunid:['Acertou o peso da unidade','Errou o peso da unidade'],hentra:['Esperou a ponte parar para entrar','Quis entrar com a ponte em movimento'],hcorte:['Parou recebimento e embarque antes de contar','Não parou toda a operação de primeira'],hnavio:['Manteve o embarque parado até o fim','Ia liberar carga durante a contagem'],hmat:['Leu o material certo em todas as quadras','Errou o material de alguma quadra'],hcont:['Contou certo as quatro quadras','Errou alguma quadra na contagem'],hpista:['Ligou a falta de uma quadra à sobra da outra','Não ligou as duas quadras de primeira'],hmb5t:['Lembrou da MB5T','Errou a transação do trânsito'],hq4:['Leu o lote gravado no fardo','Não viu o lote diferente de primeira'],hseg:['Tirou todo mundo antes de ligar a ponte','Ia ligar a ponte com gente por perto'],hponte:['Operou a ponte rolante','Não operou a ponte'],hc1:['Resolveu a posição sem ajustar','Quis ajustar um erro de posição'],hc2:['Pediu a entrada da nota','Errou o destino da sobra']};
function fimP(){E.f=5;grava();mostraFim(DEC3,FN3,'Porto contado. A celulose pode embarcar.','O que muda no porto',['<b>Ninguém entra</b> no armazém com a ponte rolante em movimento.','Para começar, param o <b>recebimento</b> e o <b>embarque</b>.','Antes de contar, leia o <b>material</b> no fardo: JSP, RSP, LSP ou EP.','Pilha se conta por <b>comprimento × altura × profundidade</b>, olhando o topo.','Falta de um lado e sobra do outro costuma ser <b>carga no lugar errado</b>.','<b>Sobra também se investiga</b>: pode ser entrada não lançada.'])}
async function jogaP(i){{run++;esp=[];const id=run;if(!await garante(['marta',skI(),'davi','oper'],'Chegando ao porto…')||id!==run)return}veste(0);run++;esp=[];st='joga';Mt=null;luzM=null;P.auto=null;$('fala').hidden=$('menu').hidden=$('fim').hidden=true;$('esc').classList.add('on');document.body.classList.remove('cf');document.body.classList.add('jg');
 pcOn(0);callOn(0);limpa();const id=run;await new Promise(r=>setTimeout(r,calmo?0:380));if(id!==run)return;montaP();usaTex(texP);loc=2;CAR=null;PON=null;poEmp=null;foco=-1;bobs=[];tempo=0;opera=opV=i?0:1;camE=null;cine=null;qdOk=i>3?1:0;carga4=i>3?0:1;pertoP();$('esc').classList.remove('on');const G=[h0,h1,h2,h3,h4];for(let k=i;k<5&&id===run;k++)await G[k]()}


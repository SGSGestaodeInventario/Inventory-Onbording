/* ===================== FASE 3: INVENTÁRIO FLORESTAL =====================
   Estrada de terra, eucaliptos, carro e módulo. Tudo é desenhado por código e só é montado quando a fase abre.
   ITENS é a lista do que se conta: n nome, c código, u unidade do sistema, q contagem certa, s saldo do sistema, d dica da etiqueta */
const ZB=300,LS=500,janS=s=>clamp((s-12)/45,0,1)*clamp((LS-30-s)/70,0,1),sua=k=>k*k*(3-2*k),
 pX=s=>{const k=sua(janS(s));return k*(15*sin(s/66)+6*sin(s/29+1))},pH=s=>{const k=sua(janS(s));return k*(1.5*sin(s/46)+.75*sin(s/21+2))},
 pT=s=>Math.atan2(pX(s+.5)-pX(s-.5),1),pI=s=>pH(s+.5)-pH(s-.5),MZ=ZB+LS;
const ITENS=[
 {id:'fa',n:'Filtro de óleo',c:'FH-2210',u:'peça',q:5,s:5,d:'Conte só as caixas com o código <b>FH-2210</b>.'},
 {id:'fb',n:'Filtro de combustível',c:'FH-2201',u:'peça',q:4,s:6,d:'Conte só as caixas com o código <b>FH-2201</b>.'},
 {id:'co',n:'Correia do motor',c:'CM-0418',u:'peça',q:5,s:5,d:'Cada correia fica em um gancho.'},
 {id:'cs',n:'Corrente do cabeçote',c:'CC-0075',u:'peça',q:30,s:30,d:'Cada caixa fechada tem <b>10 peças</b>.'},
 {id:'ro',n:'Rolamento',c:'RL-6310',u:'peça',q:6,s:6,d:'Olhe também a fileira de trás.'},
 {id:'ol',n:'Óleo hidráulico',c:'OH-0068',u:'litro',q:80,s:80,d:'Cada balde fechado tem <b>20 litros</b>.'},
 {id:'mo',n:'Motor diesel',c:'MD-0900',u:'peça',q:1,s:1,fora:1,d:'Está no pallet, ao lado do módulo.'},
 {id:'ma',n:'Mangueira hidráulica',c:'MH-0012',u:'metro',q:60,s:80,fora:1,d:'Cada rolo tem <b>20 metros</b>.'},
 {id:'ci',n:'Cilindro hidráulico',c:'CH-0310',u:'peça',q:2,s:2,fora:1,d:'Peça grande fica no chão, atrás do módulo.'}];
const BAIA=i=>-4.35+i*1.62,TL={x0:-5.7,x1:5.7,z0:24.4,z1:27.9,y:.3,h:2.55,px:-2.6};
const LUG={mo:[7.7,25.2],ma:[-7.7,25.6],ci:[1.2,30.2],vaga:[-12.5,11],maq:[15,17]};
let giraC=0,dirOn=false;const ped={a:0,f:0};let Fl=null,loc=0,CAR=null,stF=[],pos2=0,poAr=[],buracos=[],mangNova=0;
const dentroT=(x,z)=>loc===1&&x>TL.x0&&x<TL.x1&&z-MZ>TL.z0&&z-MZ<TL.z1,chaoY=(x,z)=>dentroT(x,z)?TL.y:loc===1&&abs(x-TL.px)<.62&&z-MZ<TL.z1?TL.y*clamp((z-MZ-TL.z0+.9)/.62,0,1):0;

/* ---- textura da fase: folhas, casca, mata ao fundo, placas e etiquetas ---- */
const FR={fo0:[0,0,512,512],fo1:[512,0,512,512],mata:[0,512,1024,768],casca:[1024,0,128,1024],cap:[1152,0,256,256],lv:[1408,0,256,256],lh:[1152,256,512,128],mod:[1152,384,512,160],q40:[1664,0,256,256],vg:[1664,256,256,256]};
ITENS.forEach((t,i)=>{FR['t'+i]=[i%4*256,1290+(i>>2)*132,256,128]});['cxA','cxB','cxC'].forEach((k,i)=>FR[k]=[1152+i*260,560,256,256]);FR.bal=[1152,830,512,190];FR.pl=[1664,830,256,84];FR.re=[16,1730,256,256];FR.inv=[1664,920,256,96];FR.fo2=[1200,1210,836,836];FR.bal2=[1184,854,192,142];
function pintaF(){const C=document.createElement('canvas');C.width=C.height=2048;const c=C.getContext('2d');let q=11;const R=()=>(q=q*16807%2147483647)/2147483647,cl=(k,f)=>{const[x,y,w,h]=FR[k];c.save();c.beginPath();c.rect(x+1,y+1,w-2,h-2);c.clip();c.translate(x,y);f(w,h);c.restore()},
  T_=(t,x,y,z,f,L_=9e3,a='center')=>{c.font=`700 ${z}px "Saira Condensed","Arial Narrow",sans-serif`;c.fillStyle=f;c.textAlign=a;c.textBaseline='middle';c.fillText(t,x,y,L_)};
 /* folha de eucalipto: comprida, curva e pendente */
 const folha=(x,y,l,a,cor,cv=.2,g=.1)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=cor;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*(cv+g),l*.45,l*cv*.25,l);c.quadraticCurveTo(l*(cv-g),l*.5,0,0);c.fill();c.restore()},
  tons=[[44,60,30],[62,82,38],[84,106,50],[110,130,64],[138,154,82],[166,176,108]];
 for(const k of['fo0','fo1','fo2'])cl(k,w=>{const e=w/512,N=[],n=k==='fo2'?22:15;for(let i=0;i<n;i++){const a=R()*7,r=sqrt(R())*w*.31;N.push([w/2+cos(a)*r,w*.44+sin(a)*r*.86,(34+R()*36)*e,R()])}
  // galhos finos, saindo do centro
  c.lineCap='round';for(const q of N){c.strokeStyle='#7d6f5b';c.lineWidth=(1.4+R()*2)*e;c.beginPath();c.moveTo(w/2,w*.60);c.quadraticCurveTo(lerp(w/2,q[0],.35),q[1]+w*.07,q[0],q[1]-q[2]*.35);c.stroke()}
  // cada cacho pende de cima: atrás escuro, na frente claro e mais ralo
  for(let p=0;p<6;p++)for(const q of N){const m=k==='fo2'?44:30;for(let i=0;i<m-p*3;i++){const a=R()*7,r=sqrt(R())*q[2]*(1.18-p*.07),alt=1-(sin(a)*r/q[2]+1)/2,t=tons[clamp(p+(alt>.62&&R()<.5?1:0)-(alt<.25?1:0),0,5)],v=.86+R()*.26,am=R()<.07?1.22:1;
   folha(q[0]+cos(a)*r,q[1]+sin(a)*r*.82-p*3*e,(17+R()*19)*e,(R()-.5)*1.5+cos(a)*-.35,`rgb(${t[0]*v*am+q[3]*10|0},${t[1]*v|0},${t[2]*v*(.92+q[3]*.14)|0})`,(R()-.5)*.5,.075+R()*.035)}}});
 cl('mata',(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#33492a');g.addColorStop(.5,'#1d2a18');g.addColorStop(.86,'#1c1d14');g.addColorStop(1,'#4b3522');c.fillStyle=g;c.fillRect(0,60,w,h);
  for(let p=0;p<3;p++)for(let i=0;i<46-p*9;i++){const x=R()*w,l=4+p*4+R()*4,b=[52,92,136][p]*(.85+R()*.3);const s=c.createLinearGradient(x,0,x+l,0);s.addColorStop(0,`rgb(${b*1.12|0},${b*1.06|0},${b*.95|0})`);s.addColorStop(1,`rgb(${b*.55|0},${b*.52|0},${b*.47|0})`);c.fillStyle=s;c.fillRect(x,40,l,h)}
  c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fillRect(0,0,w,70);c.globalCompositeOperation='source-over';
  for(let i=0;i<4200;i++){const y=abs(R()+R()-1)*h*.58,t=tons[min(5,(R()*3+(1-y/h/.6)*2.4)|0)];folha(R()*w,y,20+R()*24,(R()-.5)*1.6,`rgb(${t.map(v=>v*.86|0)})`,(R()-.5)*.4,.09)}});
 cl('casca',(w,h)=>{c.fillStyle='#c9c3b5';c.fillRect(0,0,w,h);for(let i=0;i<420;i++){const x=R()*w,y=R()*h;c.globalAlpha=.1+R()*.3;c.fillStyle=['#e2dccf','#8d8373','#cfc6b4','#77705f'][R()*4|0];c.fillRect(x,y,2+R()*9,40+R()*220)}c.globalAlpha=1;for(let i=0;i<130;i++){const y=h*(1-pow_(R())*.2);c.globalAlpha=.2+.35*(y/h);c.fillStyle=['#7a4d30','#8f5e3b','#5f3b26'][R()*3|0];c.fillRect(R()*w,y,3+R()*10,30+R()*90)}c.globalAlpha=1;const g=c.createLinearGradient(0,h*.88,0,h);g.addColorStop(0,'#7a543a00');g.addColorStop(1,'#7a543add');c.fillStyle=g;c.fillRect(0,0,w,h)});
 cl('cap',(w,h)=>{for(let i=0;i<150;i++){const x=w*.12+R()*w*.76,l=70+R()*150,t=i/150,a=(R()-.5)*90;c.strokeStyle=`rgb(${58+t*72+R()*24|0},${80+t*58|0},${34+t*24|0})`;c.lineWidth=2.5+R()*3;c.beginPath();c.moveTo(x,h);c.quadraticCurveTo(x+a*.2,h-l*.6,x+a,h-l);c.stroke()}});
 const L=LOGO,iw=L.naturalWidth,ih=L.naturalHeight,ic=iw*FlogoCorte;
 if(iw){cl('lv',(w,h)=>{const a=h*.56,b=ic*a/ih;c.drawImage(L,0,0,ic,ih,(w-b)/2,4,b,a);const W2=w*.94,H2=(iw-ic)&&W2*ih/(iw-ic);c.drawImage(L,ic,0,iw-ic,ih,(w-W2)/2,h*.6,W2,H2)});
  cl('lh',(w,h)=>{const W2=w*.92,H2=W2*ih/iw;c.drawImage(L,(w-W2)/2,(h-H2)/2,W2,H2)})}
 cl('mod',(w,h)=>{c.fillStyle='#0a6b3c';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(9,9,w-18,h-18);T_('MÓDULO FLORESTAL',w/2,h*.36,56,'#fff');T_('Inventário e visitas: fale com o almoxarife',w/2,h*.72,25,'#e6f4ea')});
 cl('q40',(w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.fill();c.strokeStyle='#c4211b';c.lineWidth=26;c.beginPath();c.arc(w/2,h/2,w*.4,0,7);c.stroke();T_('40',w/2,h/2-6,120,'#16181a');T_('km/h',w/2,h*.74,30,'#16181a')});
 cl('vg',(w,h)=>{c.fillStyle='#1b4f9c';c.fillRect(0,0,w,h);T_('P',w/2,h*.42,170,'#fff');T_('VISITANTES',w/2,h*.86,40,'#fff')});
 ITENS.forEach((t,i)=>cl('t'+i,(w,h)=>{c.fillStyle='#fdfdf8';c.fillRect(0,0,w,h);c.fillStyle='#0a6b3c';c.fillRect(0,0,w,14);T_(t.c,w/2,48,50,'#16181a');T_(t.n,w/2,84,27,'#16181a',w-16);T_('Unidade: '+t.u,w/2,111,24,'#0a5c33')}));
 [['cxA','#d9531e','FH-2210','ÓLEO'],['cxB','#e08a1c','FH-2201','COMBUSTÍVEL'],['cxC','#2c3f58','10 PEÇAS','CORRENTE']].forEach(([k,f,a,b])=>cl(k,(w,h)=>{c.fillStyle='#f4f1e8';c.fillRect(0,0,w,h);c.fillStyle=f;c.fillRect(0,0,w,62);c.fillRect(0,h-34,w,34);T_(b,w/2,33,40,'#fff',w-24);T_(a,w/2,h*.55,72,'#16181a',w-28)}));
 cl('bal',(w,h)=>{c.fillStyle='#1d5fae';c.fillRect(0,0,w,h);for(const x of[w*.25,w*.75]){c.fillStyle='#fff';c.fillRect(x-100,22,200,h-44);T_('20 L',x,h*.42,74,'#16181a');T_('ÓLEO HIDRÁULICO',x,h*.74,24,'#1d5fae',176)}});
 cl('re',(w,h)=>{T_('DE',w/2,h*.27,104,'#f4f4ee');T_('RÉ',w/2,h*.71,128,'#f4f4ee')});cl('pl',(w,h)=>{c.fillStyle='#f3f4f2';c.fillRect(0,0,w,h);c.fillStyle='#1b4f9c';c.fillRect(0,0,w,18);T_('TREINO',w/2,h*.62,56,'#16181a')});cl('inv',(w,h)=>{c.fillStyle='#17191b';c.fillRect(0,0,w,h);T_('COLHEITA',w/2,h*.53,58,'#f0b71c')});
 const t=texF=gl.createTexture();gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,C);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);
 for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAX_LEVEL,6]])gl.texParameteri(gl.TEXTURE_2D,a,b);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.activeTexture(gl.TEXTURE0);C.width=C.height=1}
const pow_=x=>x*x,FlogoCorte=.285;
const depF=prog(`layout(location=0)in vec3 a;layout(location=2)in vec3 c;uniform mat4 S,M;out vec2 q;void main(){q=c.xy;gl_Position=S*M*vec4(a,1.);}`,`uniform sampler2D fl;in vec2 q;void main(){if(texture(fl,q).a<.42)discard;}`);
/* painel com recorte da textura da fase. r e u: meia largura e meia altura; n: normal ou função do canto */
const qd=(b,o,r,u,k,n,mt=14)=>{const[a,y,w,h]=FR[k],uv=(i,j)=>[(a+2+(i+1)/2*(w-4))/2048,(y+2+(1-j)/2*(h-4))/2048,0],p=(i,j)=>{const v=[0,1,2].map(e=>o[e]+r[e]*i+u[e]*j);b.v3(tp(b.m,v),typeof n==='function'?n(v):norm(sub(tp(b.m,n),tp(b.m,[0,0,0]))),uv(i,j),mt)};p(-1,-1);p(1,-1);p(1,1);p(-1,-1);p(1,1);p(-1,1)};
/* superfície lisa a partir de fileiras de pontos (carroceria) */
const loft=(b,L,c,mt)=>{const N=L.length,M=L[0].length,g=(i,j)=>L[clamp(i,0,N-1)][clamp(j,0,M-1)],ns=(i,j,s)=>{const n=norm(cross(sub(g(i+1,j),g(i-1,j)),sub(g(i,j+1),g(i,j-1))));return[n[0]*s,n[1],n[2]]};
 for(const s of[1,-1])for(let i=0;i<N-1;i++)for(let j=0;j<M-1;j++)for(const[a,e]of[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]]){const p=g(a,e);let n=ns(a,e,1);if(n[0]*p[0]+n[1]*(p[1]-.6)+n[2]*p[2]*.3<0)n=n.map(v=>-v);b.v3(tp(b.m,[p[0]*s,p[1],p[2]]),[n[0]*s,n[1],n[2]],hex(typeof c==='function'?c(i,j):c),mt)}};

const toroM=(b,R,q,c,n=24,m=8)=>{c=hex(c);const o=tp(b.m,[0,0,0]),at=(i,j)=>{const a=i/n*2*PI,e=j/m*2*PI,k=R+cos(e)*q;return[tp(b.m,[cos(a)*k,sin(a)*k,sin(e)*q]),norm(sub(tp(b.m,[cos(a)*cos(e),sin(a)*cos(e),sin(e)]),o))]};for(let i=0;i<n;i++)for(let j=0;j<m;j++){const v=[at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)];for(const g of[0,1,2,0,2,3])b.v3(v[g][0],v[g][1],c,0)}};
function montaF(){if(Fl)return;pintaF();const S=seed;seed=4242;Fl={};
 // chão: a cor sai da distância até a estrada (C.x) e do pátio (C.y)
 Fl.chao=new Mesh(b=>{const lat=[-75,-34,-20,-13,-9,-6,-4,-2,0,2,4,6,9,13,20,34,75],P_=(s,l)=>{const t=pT(s),z=ZB+s-l*sin(t),x=pX(s)+l*cos(t),k=s-LS,pt=clamp(min(k+7,48-k,25-abs(l))/5,0,1);return[[x,pH(s),z],[min(1,abs(l)/40),pt,0]]};
  for(let s=-70;s<LS+90;s+=5)for(let i=0;i<lat.length-1;i++){const a=P_(s,lat[i]),c=P_(s,lat[i+1]),d=P_(s+5,lat[i+1]),e=P_(s+5,lat[i]);for(const q of[a,c,d,a,d,e])b.v3(q[0],[0,1,0],q[1],15)}});Fl.chao.sol=1;
 // trechos de mata: 16 m de eucaliptos, com x para dentro da mata
 Fl.tr=[0,1,2].map(()=>{const F=[],tronco=new Mesh(b=>{for(let r=0;r<4;r++)for(let i=0;i<6;i++){const x=r*2.9+rnd()*.5,z=-8+1.3+i*2.67+(rnd()-.5)*.6,H=24+rnd()*5,R=.15+rnd()*.07,lx=(rnd()-.5)*.9-(r?0:.35),lz=(rnd()-.5)*.8,g=r<1?11:r<2?7:5,sm=rnd(),cx_=(rnd()-.5)*.5;
    const at=(t,k)=>{const y=[-.4,.5,H*.5,H*.93][k],f=[1.45,1,.72,.22][k]*R;return[x+lx*(y/H)+cx_*[0,0,1,0][k]+cos(t)*f,y,z+lz*(y/H)+sin(t)*f]};
    for(let k=0;k<3;k++)for(let q=0;q<g;q++){const A=q/g*2*PI,B=(q+1)/g*2*PI;for(const[t,e,w]of[[A,k,q],[B,k,q+1],[B,k+1,q+1],[A,k,q],[B,k+1,q+1],[A,k+1,q]])b.v3(at(t,e),[cos(t),0,sin(t)],[w/g,[-.4,.5,H*.5,H*.93][e]/32,sm],22)}F.push([x+lx,z+lz,H,r])}}),
   copa=new Mesh(b=>{for(const[x,z,H,r]of F){const n=r===0?12:r===1?7:4,ce=[x,H*.72,z];for(let i=0;i<n;i++){const y=H*lerp(r?.6:.44,1,(i+.5)/n),w=lerp(2.7,1.5,i/n)*(1+rnd()*.35),a=rnd()*PI*2,d=(r?.5:.9)*rnd()*lerp(1.4,.5,i/n),o=[x+cos(a)*d-(r?0:.5),y,z+sin(a)*d],t=rnd()*PI,ti=(rnd()-.5)*.9;qd(b,o,[cos(t)*w,0,sin(t)*w],[-sin(t)*w*sin(ti)*.8,w*.85*cos(ti),cos(t)*w*sin(ti)*.8],r===0?(rnd()<.6?'fo2':'fo0'):rnd()<.5?'fo0':'fo1',v=>norm([v[0]-ce[0]-1.2,(v[1]-ce[1])*.35+2.2,v[2]-ce[2]]))}}
    for(let i=0;i<5;i++){const x=rnd()*2.4,z=(rnd()-.5)*15,w=.7+rnd()*.7,y=w*.55+rnd()*.3;for(const a of[0,1.05,2.1])qd(b,[x,y,z],[cos(a)*w,0,sin(a)*w],[0,w*.8,0],a>1?'fo0':'fo1',[-.3,.8,0])}
    qd(b,[11.4,12.2,0],[.4,0,9.2],[0,13,0],'mata',[-.6,.5,0]);
    for(let i=0;i<34;i++){const x=-2.9+rnd()*3.6,z=(rnd()-.5)*16,h=.22+rnd()*.34,t=rnd()*PI;for(const e of[0,PI/2])qd(b,[x,h*.92,z],[cos(t+e)*h*1.15,0,sin(t+e)*h*1.15],[0,h,0],'cap',[0,1,0])}});copa.fo=1;
   // versão leve, usada só para projetar a sombra: as duas primeiras fileiras, com poucas folhas grandes
   tronco.sb=new Mesh(b=>{for(const[x,z,H,r]of F)if(r<2)b.cyl(x,H*.45,z,.17,H*.9,1,0,{n:4,r2:.07})});copa.sb=new Mesh(b=>{for(const[x,z,H,r]of F)if(r<2)for(let i=0;i<4;i++){const w=lerp(2.9,2,i/3),a=i*2.4+x,y=H*lerp(.52,.95,i/3);qd(b,[x+cos(a)*.7,y,z+sin(a)*.7],[cos(a)*w,0,sin(a)*w],[-sin(a)*w*.75,w*.6,cos(a)*w*.75],i%2?'fo1':'fo0',[0,1,0])}});return[tronco,copa]});
 Fl.ch=[];const poeC=(v,x,y,z,t,sd,inc)=>Fl.ch.push({v,x:x+sd*cos(t)*5,y:y+12,z:z-sd*sin(t)*5,M:[sd*cos(t),0,-sd*sin(t),0,0,1,0,0,sin(t),inc,cos(t),0,x,y,z,1]});
 for(let s=-56,i=0;s<LS-10;s+=15.6,i++)for(const sd of[-1,1]){const t=pT(s),l=6.4*sd;poeC((i*2+(sd>0?1:0))%3,pX(s)+l*cos(t),pH(s),ZB+s-l*sin(t),t,sd,pI(s))}
 for(let i=0;i<4;i++)for(const sd of[-1,1])poeC((i+(sd>0))%3,sd*25,0,MZ+1+i*15,0,sd,0);
 for(let i=-2;i<=2;i++)poeC((i+3)%3,i*15,0,MZ+49,-PI/2,1,0);for(const sd of[-1,1])poeC(1,sd*16.2,0,MZ-8,PI/2,1,0);
 for(let i=-1;i<=1;i++)poeC(i+1,i*14,0,ZB-64,PI/2,1,0);
 // buracos da estrada
 buracos=[];for(let s=46,k=0;s<LS-45;k++){const n=k%4===3?2:1,l0=(rnd()*2-1)*1.7;for(let i=0;i<n;i++){const l=n>1?(i?1.5:-1.5):l0,r=.62+rnd()*.42,t=pT(s),q=s+i*2.6;buracos.push({s:q,l,r,x:pX(q)+l*cos(t),z:ZB+q-l*sin(t),y:pH(q),inc:pI(q),ag:rnd()<.45,b:0})}s+=lerp(21,13,s/LS)+rnd()*5}
 const cova=ag=>new Mesh(b=>{const an=[[1.28,.015,0xa87f54,.3],[1.0,.05,0xb98f62,.15],[.82,.03,0x6d4a2d,-.95],[.45,.022,0x4a311e,-.4],[0,.02,0x412b1a,0]],n=18,wb=i=>1+.12*sin(i*2.1)+.08*sin(i*3.7+1);for(let i=0;i<n;i++)for(let k=0;k<4;k++)for(const[e,j]of[[k,i],[k,i+1],[k+1,i+1],[k,i],[k+1,i+1],[k+1,i]]){const a=j/n*2*PI,w=wb(j%n),q=an[e];b.v3([cos(a)*q[0]*w,q[1],sin(a)*q[0]*w],norm([cos(a)*q[3],1,sin(a)*q[3]]),hex(q[2]),16)}
   if(ag)for(let i=0;i<n;i++){const a=i/n*2*PI,c=(i+1)/n*2*PI,w=.62;b.v3([0,.06,0],[0,1,0],hex(0x5d4a36),4);b.v3([cos(a)*w*wb(i),.06,sin(a)*w],[0,1,0],hex(0x5d4a36),4);b.v3([cos(c)*w*wb((i+1)%n),.06,sin(c)*w],[0,1,0],hex(0x5d4a36),4)}});Fl.cova=[cova(0),cova(1)];
 carroF();moduloF();seed=S}

/* ---- superfícies curvas: tudo sai de uma função F(a,b) => ponto, com a normal calculada nela ---- */
const cub=(X,Y)=>x=>{let i=0;const s=X[0]<X[X.length-1]?1:-1;while(i<X.length-2&&(x-X[i+1])*s>0)i++;const t=clamp((x-X[i])/(X[i+1]-X[i]),0,1),d=k=>k<=0||k>=X.length-1?(Y[min(k+1,Y.length-1)]-Y[max(k-1,0)])/(X[min(k+1,X.length-1)]-X[max(k-1,0)]):(Y[k+1]-Y[k-1])/(X[k+1]-X[k-1]),h=X[i+1]-X[i],t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*Y[i]+(t3-2*t2+t)*h*d(i)+(3*t2-2*t3)*Y[i+1]+(t3-t2)*h*d(i+1)},
 nF=(F,a,b,c=[0,.6,0])=>{const e=.004,p=F(a,b),n=norm(cross(sub(F(a+e,b),F(a-e,b)),sub(F(a,b+e),F(a,b-e))));return dot(n,sub(p,c))<0?n.map(v=>-v):n},
 sup=(b,p,n,c,mt)=>b.v3(tp(b.m,p),norm(sub(tp(b.m,n),tp(b.m,[0,0,0]))),c,mt),esp3=p=>[-p[0],p[1],p[2]],
 malha=(b,F,A,B,cor,mt,o={})=>{const G=A.map(a=>B.map(q=>{const p=F(a,q);return{p,n:nF(F,a,q,o.c)}}));if(o.aj)o.aj(G);for(const s of o.um?[1]:[1,-1])for(let i=0;i<A.length-1;i++)for(let j=0;j<B.length-1;j++){const q=[G[i][j],G[i+1][j],G[i+1][j+1],G[i][j+1]];if(q.some(v=>v.x))continue;const c=hex(typeof cor==='function'?cor((B[j]+B[j+1])/2,(A[i]+A[i+1])/2):cor),m=typeof mt==='function'?mt((B[j]+B[j+1])/2):mt;for(const k of[0,1,2,0,2,3])sup(b,s<0?esp3(q[k].p):q[k].p,s<0?esp3(q[k].n):q[k].n,c,m)}},
 faz=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),
 /* remendo de cantos arredondados que acompanha a curva: vidro, farol, grade. K: 4 cantos em (a,b) */
 rem=(b,F,K,off,cor,mt,o={})=>{const n=o.n||28,E=2/(o.q||7),r0=o.r0||0,r1=o.r1||1,R=r0?1:(o.k||4),c=hex(cor),sg=v=>sign(v)*pow(abs(v),E),at=(r,t)=>{const x=sg(cos(t))*r,y=sg(sin(t))*r,u=(x+1)/2,v=(y+1)/2,a=[0,1].map(i=>lerp(lerp(K[0][i],K[1][i],u),lerp(K[3][i],K[2][i],u),v)),p=F(...a),N=nF(F,...a,o.c);return[p.map((q,i)=>q+N[i]*off),N]};
  for(let i=0;i<n;i++)for(let j=0;j<R;j++){const x=lerp(r0,r1,j/R),y=lerp(r0,r1,(j+1)/R),t=(i+.5)/n*2*PI,u=(i+1.5)/n*2*PI,q=[at(x,t),at(x,u),at(y,u),at(y,t)];for(const s of o.um?[1]:[1,-1])for(const k of[0,1,2,0,2,3])sup(b,s<0?esp3(q[k][0]):q[k][0],s<0?esp3(q[k][1]):q[k][1],c,mt)}},
 /* friso ou vão entre chapas: uma fita fina sobre a superfície */
 fita=(b,F,L,w,off,cor,mt=0,um)=>{const c=hex(cor),P=[];for(let i=0;i<L.length-1;i++)for(let k=0;k<8;k++)P.push([0,1].map(e=>lerp(L[i][e],L[i+1][e],k/8)));P.push(L[L.length-1]);const V=P.map(q=>({p:F(...q),n:nF(F,...q)})),S=V.map((v,i)=>{const d=norm(sub(V[min(i+1,V.length-1)].p,V[max(0,i-1)].p)),l=norm(cross(d,v.n));return[-1,1].map(s=>v.p.map((q,e)=>q+l[e]*s*w/2+v.n[e]*off))});
  for(let i=0;i<S.length-1;i++)for(const s of um?[1]:[1,-1])for(const[a,e]of[[i,0],[i+1,0],[i+1,1],[i,0],[i+1,1],[i,1]])sup(b,s<0?esp3(S[a][e]):S[a][e],s<0?esp3(V[a].n):V[a].n,c,mt)},
 /* peça torneada no eixo x: perfil [x, raio] */
 torno=(b,L,n,cor,mt=0)=>{const c=hex(cor);for(let j=0;j<L.length-1;j++){const[x,r]=L[j],[y,q]=L[j+1],d=norm([r-q,y-x,0]),nn=t=>[d[0],d[1]*cos(t),d[1]*sin(t)];for(let i=0;i<n;i++){const t=i/n*2*PI,u=(i+1)/n*2*PI;for(const[X,R,T_]of[[x,r,t],[x,r,u],[y,q,u],[x,r,t],[y,q,u],[y,q,t]])sup(b,[X,cos(T_)*R,sin(T_)*R],nn(T_),c,mt)}}},
 cano=(b,L,r,cor,mt=0,n=8)=>{for(let i=0;i<L.length-1;i++){const o=b.m;b.m=mul(o,liga(L[i],L[i+1],1));b.cyl(0,0,.5,r,1,2,cor,{n,m:mt});b.m=o;if(i)b.sph(...L[i],r,cor,{n,k:5,m:mt})}};
const {pow}=Math;

/* ---- carro de frota: hatch compacto popular, de desenho próprio, branco ---- */
function carroF(){const W=0xf4f5f3,K=0x1d2023,GR=0x1f8f4e,PR=18,VI=19,LG=29,pt=(s,e)=>sign(s)*pow(abs(s),e);
 // contorno visto de cima: superelipse, sem quina nem emenda. t de 0 (frente) a 1 (traseira), espaçado por comprimento
 const tab=n=>{const P=[],M=900;let L=0,a=null;for(let i=0;i<=M;i++){const o=i/M*PI,x=.84*pt(sin(o),2/n),z=1.86*pt(cos(o),2/n);if(a)L+=hypot(x-a[0],z-a[1]);a=[x,z];P.push([L,o])}return t=>{const l=clamp(t,0,1)*L;let i=0,j=M;while(j-i>1){const m=i+j>>1;P[m][0]<l?i=m:j=m}return lerp(P[i][1],P[j][1],(l-P[i][0])/((P[j][0]-P[i][0])||1))}},
  plano=n=>{const f=tab(n);return(t,w,zf,zr)=>{const s=t<0?-1:t>1?-1:1,o=f(t<0?-t:t>1?2-t:t);return[s*w*pt(sin(o),2/n),(zf+zr)/2+(zf-zr)/2*pt(cos(o),2/n)]}},
  porZ=n=>(z,w,zf,zr)=>{const c=clamp(abs(z-(zf+zr)/2)/((zf-zr)/2),0,1);return w*pow(max(0,1-pow(c,n)),1/n)};
 const nb=5.2,ng=4.6,pB=plano(nb),qB=porZ(nb),pH=plano(ng),qH=porZ(ng);
 const V=[0,.08,.22,.4,.58,.74,.86,.94,1],w=cub(V,[.775,.815,.838,.846,.848,.842,.826,.800,.755]),zf=cub(V,[1.73,1.80,1.835,1.84,1.832,1.81,1.765,1.70,1.61]),zr=cub(V,[-1.62,-1.69,-1.72,-1.722,-1.715,-1.70,-1.68,-1.65,-1.60]),YB=.235,
  yT=z=>.940+.030*clamp((.9-z)/2.7,0,1)-.075*pow(clamp((z-.75)/1.2,0,1),1.7),
  B=(t,v)=>{v=clamp(v,0,1);const[x,z]=pB(t,w(v),zf(v),zr(v));return[x,lerp(YB,yT(z),v),z]},Bz=(z,v)=>{v=clamp(v,0,1);return[qB(z,w(v),zf(v),zr(v)),lerp(YB,yT(z),v),z]},vy=(z,y)=>(y-YB)/(yT(z)-YB);
 const Q=[0,.2,.45,.7,.88,1],gw=cub(Q,[.755,.735,.698,.650,.605,.550]),gy=cub(Q,[.910,1.03,1.195,1.345,1.425,1.462]),gf=cub(Q,[1.09,.90,.62,.35,.18,.02]),gr=cub(Q,[-1.67,-1.62,-1.545,-1.45,-1.375,-1.26]),
  H=(t,q)=>{q=clamp(q,0,1);const[x,z]=pH(t,gw(q),gf(q),gr(q));return[x,gy(q),z]},Hz=(z,q)=>{q=clamp(q,0,1);return[qH(z,gw(q),gf(q),gr(q)),gy(q),z]};
 const RO=[1.12,-1.13],RA=.365,YR=.30,TA=faz(0,1,132),VB=[...faz(0,.16,4),...faz(.16,.9,26).slice(1),.93,.96,.985,1];
 const tampa=(F,v,cr,p_=2)=>(t,s)=>{const p=F(clamp(t,0,1),v),k=1-clamp(s,0,1);return[p[0]*k,p[1]+cr*(1-pow(k,p_)),(p[2]-(-.1))*k-.1]};
 const HB=[...faz(0,.9,20),.93,.96,.98,1],lin=(K,v)=>{const u=clamp((v-K[0][1])/(K[3][1]-K[0][1]),0,1);return[lerp(K[0][0],K[3][0],u),lerp(K[1][0],K[2][0],u)]},dentro=(K,a,v,ma,mv)=>{if(v<K[0][1]+mv||v>K[2][1]-mv)return 0;const[x,y]=lin(K,v);return a>min(x,y)+ma&&a<max(x,y)-ma},
  PBR=[[-.143,.06],[.143,.06],[.134,.92],[-.134,.92]],VIG=[[-.132,.22],[.132,.22],[.120,.84],[-.120,.84]],J1=[[.66,.235],[-.13,.205],[-.13,.85],[.10,.85]],J2=[[-.20,.205],[-1.06,.24],[-.93,.84],[-.20,.85]],J3=[[-1.12,.20],[-1.50,.30],[-1.24,.80],[-1.09,.82]],
  BF=[[-.084,.555],[.084,.555],[.094,.765],[-.094,.765]],GRD=[[-.125,.10],[.125,.10],[.105,.275],[-.105,.275]],BT=[[0,2],[0,2],[0,2],[0,2]],DF=[[-.19,.03],[.19,.03],[.19,.17],[-.19,.17]];
 Fl.car=new Mesh(b=>{
  // carroceria: soleira escura, faixa verde fina e chapa branca
  malha(b,B,TA,VB,v=>v<.06?K:W,v=>v<.06?0:PR,{aj:G=>{for(const zc of RO){const d=p=>hypot(p[2]-zc,p[1]-YR),D=G.map(l=>l.map(g=>d(g.p)<RA&&g.p[0]>.55));G.forEach((l,i)=>l.forEach((g,j)=>{if(!D[i][j])return;let viz=0;for(const[a,e]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(D[i+a]&&D[i+a][j+e]===false)viz=1;if(viz){const k=RA/max(.01,d(g.p));g.p=[g.p[0],YR+(g.p[1]-YR)*k,zc+(g.p[2]-zc)*k]}else g.x=1}))}G.forEach((l,i)=>l.forEach((g,j)=>{const t=TA[i],v=VB[j];if(dentro(BF,t,v,.014,.03)||dentro(GRD,t,v,.016,.045)||dentro(BT,1-t,v,.014,.012)||dentro(DF,1-t,v,.016,.045))g.x=1}))}});
  malha(b,tampa(B,1,.05),TA,faz(0,1,10),W,PR,{c:[0,.2,0]});
  malha(b,H,TA,HB,W,PR,{aj:G=>G.forEach((l,i)=>l.forEach((g,j)=>{const t=TA[i],q=HB[j],z=g.p[2];if(dentro(PBR,t,q,.013,.06)||dentro(VIG,1-t,q,.013,.06)||z<1&&g.p[0]>.4&&(dentro(J1,z,q,.05,.06)||dentro(J2,z,q,.05,.06)))g.x=1}))});malha(b,tampa(H,1,.035),TA,faz(0,1,8),W,PR,{c:[0,.2,0]});b.box(0,.3,0,1.36,.16,2.7,0x0c0d0e);
  // caixas de roda e aba do para-lama, na cor do carro
  for(const s of[-1,1])for(const z of RO){const o=b.m;b.m=mul(o,mul(T(0,YR,z),[s,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));malha(b,(a,x)=>[x,sin(a)*(RA+.004),cos(a)*(RA+.004)],faz(-.12,PI+.12,30),[.44,.82],0x08090a,0,{um:1,c:[.6,2,0]});b.poly([[.45,-.02,RA],...faz(0,PI,16).map(a=>[.45,sin(a)*RA,cos(a)*RA]),[.45,-.02,-RA]],[0,.1,0],hex(0x08090a),0);
   const A=faz(-.17,PI+.17,56),pf=[[RA-.016,-.09],[RA-.014,.004],[RA-.004,.016],[RA+.016,.020],[RA+.036,.013],[RA+.052,-.004]],fp=(a,k)=>{const i=clamp(k,0,4.999),j=i|0,f=i-j,r=lerp(pf[j][0],pf[j+1][0],f),d=lerp(pf[j][1],pf[j+1][1],f),y=YR+sin(a)*r,zz=z+cos(a)*r;return[Bz(zz,clamp(vy(zz,y),0,1))[0]+d,sin(a)*r,cos(a)*r]};malha(b,fp,A,faz(0,5,15),W,PR,{um:1,c:[.5,0,0]});b.m=o}
  // vidros: para-brisa, vigia e laterais numa faixa contínua, com coluna fina entre as portas
  const jan=(F,Kn,um,q=9,mo=0x0c0e10)=>{rem(b,F,Kn,.004,mo,0,{um,r0:.86,r1:1.035,n:72,q});rem(b,F,Kn,.0062,0x0f151a,VI,{um,n:72,k:10,q})};
  jan((a,q)=>H(a,q),PBR,1);jan((a,q)=>H(1+a,q),VIG,1);
  jan(Hz,J1,0,9);jan(Hz,J2,0,9);rem(b,Hz,[[-.122,.14],[-.208,.14],[-.208,.88],[-.122,.88]],.003,0x0c0e10,0,{q:14});
  // vãos: portas, capô e tampa traseira
  const G=0x8b9092,por=(L,w_=.0055)=>fita(b,Bz,L,w_,.0024,G);por([[.86,.985],[.84,.75],[.80,.5],[.735,.32],[.70,.23]]);por([[-.165,.23],[-.165,.985]]);por([[-.64,.23],[-.71,.36],[-.83,.54],[-1.03,.74],[-1.08,.985]]);
  fita(b,B,[[-.2,.835],[.2,.835]],.006,.0045,G,0,1);for(const s of[1])fita(b,B,[[.2,.835],[.235,.90],[.255,1]],.006,.0045,G);
  fita(b,B,[[.905,1],[.905,.36],[.918,.32],[1,.32]],.006,.0045,G);rem(b,Bz,[[-1.14,.77],[-1.28,.77],[-1.28,.93],[-1.14,.93]],.0009,G,0,{r0:.955,r1:1.02,q:4,n:36});
  // vinco da lateral e friso de proteção
  fita(b,Bz,[[1.30,.70],[.4,.735],[-.8,.765],[-1.38,.80]],.010,.0022,0xd6d9d9,PR);
  // maçanetas embutidas, retrovisores, trilhos do teto, limpadores e antena
  for(const s of[-1,1]){for(const z of[-.03,-.90]){{const p=Bz(z,.84);b.box(s*(p[0]+.018),p[1],z,.020,.028,.165,W,{b:.009,m:PR});for(const e of[-.07,.07])b.box(s*(p[0]+.006),p[1],z+e,.022,.022,.022,W,{b:.005,m:PR});b.box(s*(p[0]-.001),p[1]-.002,z,.010,.042,.10,0x9a9fa1,{b:.004})}}
   b.m=mul(T(s*.872,1.012,.74),RY(s*.12));b.box(0,0,0,.19,.125,.085,K,{b:.030,m:PR});b.box(0,.034,.004,.182,.06,.082,W,{b:.026,m:PR});b.box(0,-.002,-.043,.165,.098,.004,0x9db0bb,{m:VI});b.box(s*.05,-.012,.0425,.085,.010,.006,0xe88a1c,{m:2,b:.002});b.m=I4();b.box(s*.785,.957,.74,.14,.03,.055,K,{b:.013});
   }
  for(const[x,r]of[[-.30,.05],[.26,.05]])b.box(x,.972,.985,.56,.012,.014,K,{r:mul(RX(-.62),RZm(r)),b:.004});cano(b,[[0,1.485,-1.0],[0,1.65,-1.17]],.006,K,0,8);b.cyl(0,1.498,-1.01,.022,.025,1,K,{n:14});b.box(0,1.450,-1.315,1.00,.024,.15,W,{b:.010,m:PR,r:RX(-.10)});b.box(0,1.437,-1.388,.28,.016,.012,0xc4211b,{m:2,b:.003});
  // frente: grade com filetes, faróis separados, neblina e protetor prateado
  const f=(k,off,c,m,o)=>rem(b,B,k,off,c,m,{n:56,k:8,...o});
  f(BF,.004,0x0d0f11,0,{um:1,q:9,k:14});f(BF,.010,0xc3c8ca,PR,{um:1,q:9,r0:.945,r1:1.03,n:72});for(let i=0;i<4;i++)f([[-.079,.592+i*.042],[.079,.592+i*.042],[.081,.604+i*.042],[-.081,.604+i*.042]],.012,0x6b7377,PR,{um:1,q:26,k:12});
  const FR_=[[.106,.610],[.196,.665],[.222,.790],[.106,.770]];f(FR_,.004,0x101214,0,{q:5,r1:1.045});f(FR_,.0085,0x4d575e,VI,{q:5});const lente=(t,v,a,c)=>{const q=(k)=>[[t-a*k,v-a*k*2.1],[t+a*k,v-a*k*2.1],[t+a*k,v+a*k*2.1],[t-a*k,v+a*k*2.1]];f(q(1),.0115,0xaab3b8,PR,{q:2,n:36});f(q(.80),.0135,0x14181b,0,{q:2,n:36});f(q(.62),.0155,c,2,{q:2,n:36})};lente(.129,.705,.0150,0xffffff);lente(.163,.720,.0135,0xf1f6fa);
  f([[.183,.705],[.205,.720],[.212,.768],[.186,.756]],.012,0xe8901f,VI,{q:4,n:28});f([[.113,.630],[.186,.672],[.187,.681],[.113,.641]],.013,0xffffff,2,{q:12,n:36});
  f(GRD,.004,0x0f1113,0,{um:1,q:9,k:14});for(let i=0;i<4;i++)f([[-.106,.125+i*.036],[.106,.125+i*.036],[.105,.134+i*.036],[-.105,.134+i*.036]],.011,0x33383b,0,{um:1,q:24,k:14});f([[-.085,.03],[.085,.03],[.078,.092],[-.078,.092]],.012,0xb4babc,PR,{um:1,q:10,k:10});
  f([[.135,.225],[.166,.235],[.166,.375],[.138,.355]],.004,0x16191b,0,{q:5,n:36});f([[.142,.262],[.158,.266],[.158,.340],[.143,.336]],.010,0xaab3b8,PR,{q:2,n:28});f([[.1445,.273],[.1555,.276],[.1555,.329],[.1455,.326]],.013,0xffffff,2,{q:2,n:24});
  // traseira: lanternas separadas, régua sobre a placa, limpador, escapamento
  const tr=(k,off,c,m,o)=>rem(b,B,k,off,c,m,{n:56,k:8,...o}),LT=[[.790,.665],[.893,.640],[.905,.830],[.778,.800]];
  tr(LT,.004,0x160607,0,{q:5,r1:1.035});tr(LT,.0085,0x9c1311,VI,{q:5});tr([[.790,.752],[.896,.758],[.898,.790],[.788,.780]],.012,0xff2b1a,2,{q:7,n:40});tr([[.802,.690],[.835,.686],[.835,.728],[.802,.728]],.012,0xe8901f,VI,{q:4,n:28});tr([[.845,.684],[.886,.678],[.888,.722],[.845,.726]],.012,0xf3f1ec,VI,{q:4,n:28});
  tr([[.928,.645],[1.072,.645],[1.072,.675],[.928,.675]],.012,0xc3c8ca,PR,{um:1,q:14});tr([[.936,.44],[1.064,.44],[1.064,.635],[.936,.635]],.0025,0xdfe2e2,PR,{um:1,q:8});
  tr([[.81,.03],[1.19,.03],[1.19,.17],[.81,.17]],.005,0x1b1e20,0,{um:1,q:12,k:16});tr([[.89,.035],[1.11,.035],[1.10,.10],[.90,.10]],.014,0xb4babc,PR,{um:1,q:10,k:10});tr([[.872,.195],[.905,.195],[.905,.232],[.872,.232]],.005,0xb01a15,VI,{q:6,n:24});
  cano(b,[[-.47,.225,-1.55],[-.47,.220,-1.735]],.030,0xa9afb2,PR,18);cano(b,[[-.47,.220,-1.71],[-.47,.220,-1.737]],.023,0x0a0b0c,0,14);cano(b,[[.02,1.065,-1.632],[.36,1.085,-1.600]],.008,K,0,8);b.sph(.02,1.065,-1.628,.026,K,{n:14,k:8});
  const cx=(z,y,s)=>qd(b,[0,y,z],[s*.205,0,0],[0,.066,0],'pl',[0,0,s],17);cx(-1.748,.640,-1);b.box(0,.640,-1.738,.44,.15,.012,0x1b1e20,{b:.004});b.box(0,.460,1.846,.44,.15,.012,0x1b1e20,{b:.004});cx(1.856,.460,1);
  // logo nas portas e nome da frota atrás, misturados na própria pintura
  {const[a,y,wd,h]=FR.lv,N=10,z0=.12,z1=.56,y0=.41,y1=.84;for(const s of[-1,1])for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(const[I,J]of[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]]){const z=lerp(z0,z1,I/N),Y=lerp(y0,y1,J/N),v=vy(z,Y),p=Bz(z,v),n=nF(Bz,z,v),u=s>0?1-I/N:I/N;b.v3([s*(p[0]+.0042),p[1],p[2]],[s*n[0],n[1],n[2]],[(a+2+u*(wd-4))/2048,(y+2+(1-J/N)*(h-4))/2048,0],LG)}}
 });
 // roda: pneu com ombro arredondado e calota fechada de seis aberturas
 Fl.roda=new Mesh(b=>{for(const s of[1,-1]){const o=b.m;b.m=[s,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
   torno(b,[[0,.297],[.05,.297],[.075,.292],[.092,.278],[.099,.256],[.097,.232],[.090,.214]],56,0x191a1c);torno(b,[[.090,.214],[.095,.208],[.090,.199],[.060,.194],[.046,.193]],56,0xb4babd,PR);torno(b,[[.050,.196],[.050,.12],[.050,.02]],56,0x17191b);
   for(let i=0;i<5;i++){const a=i*2*PI/5,P=(r,d,x)=>[x,cos(a)*r-sin(a)*d,sin(a)*r+cos(a)*d];for(const e of[-1,1]){const L=[[.040,.013,.024],[.10,.020,.020],[.16,.032,.019],[.200,.046,.024]];for(let q=0;q<3;q++){const[r,d,w_]=L[q],[R,D,W_]=L[q+1],x=.092-.020*pow((r-.04)/.16,1.5)+(r>.18?.012:0),X=.092-.020*pow((R-.04)/.16,1.5)+(R>.18?.014:0),u=e>0?[d-w_/2,d+w_/2,D+W_/2,D-W_/2]:[-d-w_/2,-d+w_/2,-D+W_/2,-D-W_/2];b.poly([P(r,u[0],x),P(r,u[1],x),P(R,u[2],X),P(R,u[3],X)],[-1,0,0],hex(0xc4c9cc),PR);for(const[m,n]of[[0,3],[1,2]])b.poly([P(r,u[m],x),P(R,u[n],X),P(R,u[n],X-.034),P(r,u[m],x-.034)],P(.12,e*.028,.06),hex(0x7f868a),PR)}}b.cyl(.094,cos(a+.63)*.031,sin(a+.63)*.031,.006,.010,0,0x3d4245,{n:10})}
   torno(b,[[.070,.050],[.090,.046],[.094,.036],[.095,.001]],32,0xd5d9db,PR);torno(b,[[.0955,.019],[.0985,.016],[.099,.001]],24,0x9aa1a5,PR);b.m=o}
  for(let i=0;i<48;i++){const a=i/48*2*PI;for(const x of[-.05,0,.05])b.box(x,cos(a+(x?0:.065))*.2965,sin(a+(x?0:.065))*.2965,.042,.005,.020,0x0f1011,{r:RX(a+(x?0:.065))})}});
 Fl.po=new Mesh(b=>b.sph(0,0,0,1,0xffffff,{n:8,k:6}))}

/* ---- colheitadeira florestal: esteira, torre com braço e cabeçote que segura e corta o eucalipto ---- */
function maquinaF(){const A=0xefb21a,G=0x2a2e32,E=0x17191b,V=0xc2281d,AÇO=0x9aa2a7,CR=0xe6ebee,PR=18,VI=19;
 Fl.maqB=new Mesh(b=>{for(const s of[-1,1]){const X=s*1.12,P=[],R=.36,L=1.32;// esteira: sapatas ao longo da volta
   const vol=2*2*L+2*PI*R;for(let i=0;i<46;i++){let d=i/46*vol,y,z,a;if(d<2*L){z=-L+d;y=.08;a=0}else if((d-=2*L)<PI*R){const t=d/R;z=L+sin(t)*R;y=.08+R-cos(t)*R;a=-t}else if((d-=PI*R)<2*L){z=L-d;y=.08+2*R;a=PI}else{const t=(d-2*L)/R;z=-L-sin(t)*R;y=.08+R+cos(t)*R;a=PI-t}
    b.box(X,y,z,.56,.05,.158,0x34383b,{r:RX(a),b:.008});b.box(X,y-cos(a)*.035,z-sin(a)*-.035,.54,.05,.026,0x4a4f52,{r:RX(a)})}
   b.box(X,.44,0,.34,.44,2.55,G,{b:.05});b.box(X+s*.02,.56,0,.36,.1,2.3,A,{b:.03,m:PR});for(let i=0;i<6;i++){const o=b.m;b.m=mul(o,mul(T(X,.22,-1.05+i*.42),[s,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));torno(b,[[.05,.13],[.2,.13],[.22,.1],[.22,.045],[.25,.04],[.25,.001]],16,0x50565a);b.m=o}
   for(const[z,g]of[[L,0],[-L,1]]){const o=b.m;b.m=mul(o,mul(T(X,.44,z),[s,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));torno(b,[[0,.3],[.2,.3],[.22,.27],[.2,.15],[.25,.13],[.26,.001]],22,g?0x3b4145:0x50565a);if(g)for(let i=0;i<12;i++){const a=i*PI/6;b.box(.1,cos(a)*.32,sin(a)*.32,.1,.07,.05,0x3b4145,{r:RX(a)})}b.m=o}}
  b.box(0,.62,0,1.75,.26,1.5,G,{b:.06});b.cyl(0,.86,0,.72,.18,1,E,{n:28});b.cyl(0,.8,0,.78,.05,1,AÇO,{n:28});b.box(0,.42,1.62,1.9,.42,.09,A,{b:.02,m:PR,r:RX(-.15)})});
 const seg=(b,L,w0,c)=>{// viga com largura constante e altura variável; L: [z,y,meia altura]
   const P=(i,e)=>{const p=L[i],a=L[max(0,i-1)],q=L[min(L.length-1,i+1)],d=norm([0,q[1]-a[1],q[0]-a[0]]);return[p[0]-e*d[1]*p[2],p[1]+e*d[2]*p[2]]};for(let i=0;i<L.length-1;i++){const q=[P(i,-1),P(i,1),P(i+1,1),P(i+1,-1)];b.pri(q,.3,w0,c,{m:PR})}};
 const cil=(b,p,q,r,x)=>{const m=p.map((v,i)=>lerp(v,q[i],.56)),P=v=>[x,v[1],v[0]];cano(b,[P(p),P(m)],r,A,PR,14);cano(b,[P(m),P(q)],r*.55,CR,PR,12);cano(b,[P(m),P(m.map((v,i)=>lerp(v,q[i],.06)))],r*1.12,G,0,14);for(const v of[p,q])b.cyl(x,v[1],v[0],r*1.25,.16,0,G,{n:14})};
 Fl.maqC=new Mesh(b=>{
  // casa de máquinas: chapas inclinadas, grades e contrapeso arredondado
  b.box(0,1.02,-.3,2.35,.16,2.9,G,{b:.04});b.pri([[-1.45,1.1],[-1.52,1.55],[-1.35,2.02],[.05,2.02],[.35,1.75],[.35,1.1]],.68,1.05,A,{m:PR});b.pri([[-1.45,1.1],[-1.52,1.55],[-1.35,1.88],[-.55,1.88],[-.55,1.1]],-.62,1.25,A,{m:PR});
  b.box(0,1.47,-1.5,2.34,.78,.52,A,{b:.16,m:PR});b.box(0,1.24,-1.772,1.5,.07,.012,E);b.box(0,1.62,-1.768,.5,.1,.012,E);for(const s of[-1,1])b.box(s*.85,1.62,-1.77,.16,.07,.014,0xc4211b,{m:2});
  for(let i=0;i<7;i++)b.box(1.212,1.32+i*.085,-.72,.012,.045,.9,E,{r:RZm(.5)});for(let i=0;i<6;i++)b.box(.68,2.035,-1.15+i*.13,.75,.02,.06,E);b.box(1.21,1.5,.0,.012,.62,.02,0xa87c10);b.box(1.215,1.62,-.1,.02,.05,.14,E,{b:.008});
  b.cyl(.95,2.3,-.95,.055,.6,1,AÇO,{n:14});b.cyl(.95,2.62,-.98,.06,.1,1,E,{n:14,r2:.045});b.cyl(.42,2.17,-1.0,.13,.3,1,G,{n:16});b.sph(.42,2.32,-1.0,.13,G,{n:14,k:6,half:1});
  cano(b,[[1.12,2.02,.1],[1.12,2.42,.1],[1.12,2.42,-1.2],[1.12,2.02,-1.3]],.02,0xe8e8e2,0,8);
  // cabine alta, toda envidraçada, com grade de proteção
  const cz=[[1.32,1.12],[1.46,1.75],[1.30,2.72],[.02,2.78],[-.12,1.12]];b.pri(cz.map(([z,y])=>[z*.985+.01,y]),-.68,.98,0x131a1f,{m:VI});
  const ar=(z0,y0,z1,y1,r=.045)=>{for(const x of[-1.17,-.19])cano(b,[[x,y0,z0],[x,y1,z1]],r,G,PR,8)};ar(1.32,1.1,1.46,1.75);ar(1.46,1.75,1.30,2.72);ar(.02,2.78,-.12,1.1);ar(.62,2.74,.62,1.1,.03);b.box(-.68,1.18,.6,1.03,.2,1.48,G,{b:.03});b.pri([[1.42,2.72],[1.36,2.84],[-.05,2.88],[-.08,2.76]],-.68,1.12,A,{m:PR});
  for(const x of[-1.17,-.19]){b.sph(x,1.75,1.46,.045,G,{n:8,k:5});}cano(b,[[-1.17,1.75,1.46],[-.19,1.75,1.46]],.02,G);for(let i=0;i<4;i++)b.cyl(-1.02+i*.225,2.87,1.36,.06,.07,2,0xfff7d8,{n:14,m:2});for(let i=0;i<4;i++)b.cyl(-1.02+i*.225,2.87,1.33,.075,.07,2,E,{n:14});b.cyl(-.9,2.95,.2,.05,.13,1,0xff8a1c,{n:12,m:2});
  b.box(-.68,1.5,.45,.46,.12,.46,0x23272a,{b:.04});b.box(-.68,1.86,.24,.46,.7,.12,0x23272a,{b:.05});cano(b,[[-1.24,1.3,.75],[-1.24,2.3,.75]],.018,0xe8e8e2);for(const y of[.72,.95])b.box(-1.18,y,.55,.1,.04,.42,AÇO);
  // braço em curva, antebraço e cilindros
  seg(b,[[.75,1.45,.17],[1.15,2.35,.25],[1.62,3.25,.27],[2.2,3.95,.23],[2.95,4.28,.17]],.27,A);seg(b,[[2.62,4.62,.10],[2.95,4.28,.19],[3.8,3.92,.18],[4.7,3.42,.12],[5.05,3.2,.10]],.22,A);
  for(const[z,y,r]of[[.75,1.45,.17],[2.95,4.28,.15],[5.05,3.2,.11]]){b.cyl(.3,y,z,r,.40,0,G,{n:18});b.cyl(.3,y,z,r*.45,.44,0,AÇO,{n:12})}
  for(const x of[.05,.55])cil(b,[1.05,1.32],[1.72,3.05],.075,x);cil(b,[1.75,3.72],[2.62,4.66],.07,.3);cil(b,[3.1,4.52],[4.62,3.72],.055,.3);
  cano(b,[[.16,1.7,.82],[.16,2.6,1.32],[.16,3.5,1.82],[.16,4.2,2.55],[.16,4.42,3.05],[.18,3.95,4.0],[.18,3.35,4.95]],.022,E,0,7);cano(b,[[.12,1.7,.86],[.12,2.6,1.38],[.12,3.5,1.9],[.12,4.14,2.6],[.12,4.34,3.05],[.14,3.88,4.0]],.018,E,0,7)});
 Fl.maqM=new Mesh(b=>cano(b,[[.60,1.9,.95],[.60,2.7,1.42],[.60,3.55,1.98],[.60,4.18,2.65],[.60,4.36,3.05],[.58,3.95,3.95],[.56,3.42,4.8],[.50,3.0,5.12],[.42,2.6,5.12]],0x12a05c&&.042,0x12a05c,PR,10));
 // cabeçote: origem no pino da ponta do braço
 Fl.maqH=new Mesh(b=>{b.box(0,-.16,0,.2,.3,.2,G,{b:.03});b.cyl(0,-.38,0,.17,.16,1,E,{n:18});b.cyl(0,-.5,0,.22,.07,1,AÇO,{n:18});
  b.pri([[-.34,-.56],[-.42,-.95],[-.34,-1.42],[.34,-1.42],[.42,-.95],[.34,-.56]],0,.95,V,{m:PR});b.box(0,-.58,0,1.35,.12,.5,V,{b:.04,m:PR});for(const s of[-1,1]){b.box(s*.62,-1.0,0,.16,.95,.62,V,{b:.05,m:PR});for(const z of[-.425,.425])b.box(s*.24,-1.08,z,.3,.2,.03,E,{b:.01})}
  // caixa da serra e facas de desgalhar
  b.box(-.86,-1.35,.02,.22,1.25,.72,V,{b:.06,m:PR});b.box(-.98,-1.45,.02,.03,.9,.5,E,{b:.01});b.box(-.86,-1.86,.3,.05,.26,.7,AÇO,{r:RX(.4),b:.01});
  for(const x of[.62,-.42])for(const s of[-1,1])for(let i=0;i<7;i++){const q=.30,P=a=>[x,-1.78+cos(a)*q*1.15,s*sin(a)*q],o=b.m;b.m=mul(o,liga(P(.3+i*.31),P(.3+i*.31+.36),1));b.box(0,0,.5,.13,.055,1,i>4?AÇO:V,{m:PR});b.m=o}
  cano(b,[[.12,-.4,.12],[.3,-.35,.42],[.34,-.7,.5]],.022,E);cano(b,[[-.12,-.4,.12],[-.3,-.3,.44],[-.34,-.7,.5]],.022,E);qd(b,[0,-.80,.43],[.26,0,0],[0,.1,0],'inv',[0,0,1],17);qd(b,[0,-.80,-.43],[-.26,0,0],[0,.1,0],'inv',[0,0,-1],17)});
 Fl.maqR=new Mesh(b=>{const o=b.m;b.cyl(0,0,0,.15,.26,1,G,{n:18});for(let i=0;i<14;i++){const a=i*2*PI/14;b.box(sin(a)*.165,0,cos(a)*.165,.03,.24,.05,AÇO,{r:RY(a),b:.008})}b.m=o});
 Fl.maqT=new Mesh(b=>{const n=14,L=5.4,r=[.215,.17],P=(t,k)=>[(k-.5)*L,cos(t)*lerp(...r,k),sin(t)*lerp(...r,k)];for(let j=0;j<6;j++)for(let i=0;i<n;i++)for(const[a,k]of[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]]){const t=a/n*2*PI;sup(b,P(t,k/6),[0,cos(t),sin(t)],[a/n,.2+k/6*.17,.4],22)}for(const s of[-1,1])b.cyl(s*(L/2+.004),0,0,s<0?.215:.17,.01,0,0xe3c596,{n:16})})}

/* ---- módulo florestal, peças, máquina ---- */
function moduloF(){const AZ=0x1f55b8,CI=0xdfe3e2,CI2=0xcfd5d4,ES=0x3b4248,{x0,x1,z0,z1,y,h,px}=TL,xc=(x0+x1)/2,zc=(z0+z1)/2,LX=x1-x0,LZ=z1-z0;
 const parede=(b,z,vaos)=>{ // parede ao longo de x com aberturas [xa,xb,ya,yb]
  let a=x0;const bl=(xa,xb,ya,yb)=>{if(xb-xa>.01&&yb-ya>.01)b.box((xa+xb)/2,y+(ya+yb)/2,z,xb-xa,yb-ya,.08,CI,{m:3})};for(const v of vaos){bl(a,v[0],0,h);bl(v[0],v[1],0,v[2]);bl(v[0],v[1],v[3],h);a=v[1]}bl(a,x1,0,h)};
 Fl.mod=new Mesh(b=>{b.box(xc,y-.09,zc,LX,.18,LZ,ES);b.box(xc,y+.004,zc,LX-.1,.01,LZ-.1,0x8b8f8a);for(const s of[-1,1]){b.box(xc,.12,zc+s*1.1,LX-.4,.16,.14,0x23282c);for(const x of[2.5,3.3]){b.cyl(x,.3,zc+s*1.87,.3,.18,2,0x17181a,{n:18});b.cyl(x,.3,zc+s*1.97,.15,.03,2,0x8d9498,{n:14})}}
  parede(b,z0,[[px-.55,px+.55,0,2.1],[-.9,1.2,1.05,1.95],[2.2,4.7,1.05,1.95]]);parede(b,z1,[[-3.6,-1.2,1.95,2.3],[1.2,3.6,1.95,2.3]]);for(const x of[x0,x1])b.box(x,y+h/2,zc,.08,h,LZ,CI,{m:3});
  for(const x of[x0,x1])for(const z of[z0,z1])b.box(x,y+h/2,z,.14,h+.1,.14,CI2);b.box(xc,y+h+.02,z0,LX+.1,.12,.14,AZ);b.box(xc,y+h+.02,z1,LX+.1,.12,.14,AZ);
  // toldos azuis abertos
  for(const[a,c]of[[-.9,1.2],[2.2,4.7]]){const w=c-a,m=(a+c)/2;b.box(m,y+2.12,z0-.52,w+.16,.05,1.05,AZ,{r:RX(-.33),m:3});for(const s of[-1,1])b.box(m+s*(w/2),y+1.62,z0-.48,.03,.03,1.18,ES,{r:RX(-.95)});b.box(m,y+1.03,z0-.06,w+.1,.05,.2,ES)}
  b.box(px,y+2.25,z0-.45,1.5,.05,.95,AZ,{r:RX(-.2),m:3});
  // porta aberta e degraus
  b.box(px-.58,y+1.02,z0-.5,.05,2.04,.98,0xf0f2f1,{b:.01});b.box(px-.62,y+1.0,z0-.86,.05,.05,.12,ES);for(const e of[-1,1])b.box(px+e*.57,y+1.05,z0,.05,2.1,.13,ES);b.box(px,.09,z0-.62,1.15,.18,.42,0x6b7074);b.box(px,.18,z0-.24,1.15,.24,.42,0x7c8286);
  qd(b,[-4.55,y+1.55,z0-.052],[-.9,0,0],[0,.225,0],'lh',[0,0,-1],17);qd(b,[x0-.052,y+1.6,zc],[0,0,1.2],[0,.3,0],'lh',[-1,0,0],17);qd(b,[x1+.052,y+1.6,zc],[0,0,-1.2],[0,.3,0],'lh',[1,0,0],17);
  // estante: 6 baias e bancada
  for(let i=0;i<=6;i++)b.box(BAIA(i)-.81,y+1.1,z1-.34,.05,2.2,.52,0x4a5a68);for(const q of[.12,.86,1.72,2.18])b.box(BAIA(2.5),y+q,z1-.34,9.75,.035,.52,0xb9c0c2);
  let k=3;for(let i=0;i<6;i++)for(const q of[.14,1.74])for(let j=0;j<3;j++){k=(k*7+3)%11;b.box(BAIA(i)-.5+j*.5,y+q+.15,z1-.34,.4,.28+(q<1?.1:0),.42,[0x7f8b93,0x58708a,0x9a9384][k%3],{b:.015});b.box(BAIA(i)-.5+j*.5,y+q+.17,z1-.555,.16,.09,.01,0xf4f4ee)}
  b.box(5.25,y+.82,zc-.35,.75,.05,1.9,0x9a7a52);for(const z of[-1.2,.5])b.box(5.25,y+.4,zc+z,.7,.8,.05,ES);b.box(5.3,y+1.1,zc-.4,.05,.36,.55,0x15191d,{b:.01});b.box(5.27,y+1.1,zc-.4,.02,.3,.49,0x9fd6ff,{m:2});b.box(5.05,y+.86,zc-.4,.16,.025,.42,0x23282c);
  for(const x of[-3,0,3])b.box(x,y+h-.06,zc-.2,1.2,.05,.16,0xfffbea,{m:2});b.cyl(x0+.25,y+.45,z0+.35,.09,.5,1,0xc4211b,{n:14})});
 Fl.teto=new Mesh(b=>{b.box(xc,y+h+.05,zc,LX+.3,.12,LZ+.3,0xc8cecd,{m:3});for(let i=0;i<26;i++)b.box(x0+.1+i*.45,y+h+.15,zc,.09,.05,LZ+.3,0xb6bdbc)});
 // etiquetas da estante
 Fl.etq=new Mesh(b=>{for(let i=0;i<6;i++)qd(b,[BAIA(i),y+.755,z1-.615],[-.21,0,0],[0,.105,0],'t'+i,[0,0,-1],17);
  const pl=(x,z,k)=>{b.box(x,.45,z,.04,.9,.04,ES);qd(b,[x,.98,z-.03],[-.26,0,0],[0,.13,0],k,[0,0,-1],17);b.box(x,.98,z,.54,.28,.03,ES)};pl(LUG.mo[0]+1.05,LUG.mo[1]-.6,'t6');pl(LUG.ma[0]-1.55,LUG.ma[1]-.3,'t7')
  b.box(LUG.ci[0]+1.6,.45,LUG.ci[1]+.3,.04,.9,.04,ES);b.box(LUG.ci[0]+1.6,.98,LUG.ci[1]+.3,.54,.28,.03,ES);qd(b,[LUG.ci[0]+1.6,.98,LUG.ci[1]+.32],[.26,0,0],[0,.13,0],'t8',[0,0,1],17)});
 const cx=(b,x,y,z,k,ry=0,s=.24)=>{const o=b.m;b.m=mul(o,mul(T(x,y,z),RY(ry)));b.box(0,s/2,0,s,s,s,k==='cxC'?0x2c3f58:0xf4f1e8,{b:.004});qd(b,[0,s/2,-s/2-.003],[-s/2,0,0],[0,s/2,0],k,[0,0,-1],17);b.m=o};
 Fl.cxA=new Mesh(b=>cx(b,0,0,0,'cxA'));Fl.cxB=new Mesh(b=>cx(b,0,0,0,'cxB'));
 const Y=y+.88,Z=z1-.4;
 Fl.pec=new Mesh(b=>{for(let i=0;i<5;i++){const x=BAIA(2)-.52+i*.26,o=b.m;b.box(x,y+1.62,Z,.02,.02,.3,ES);b.m=mul(o,mul(T(x,y+1.36,Z-.1),mul(RY(PI/2-.5),[.8,0,0,0,0,1.45,0,0,0,0,1,0,0,0,0,1])));toroM(b,.16,.018,0x1b1d1f,24,7);b.m=o}
  for(let i=0;i<3;i++)cx(b,BAIA(3)-.42+i*.42,Y,Z,'cxC',(i-1)*.1,.32);
  for(let i=0;i<6;i++){const o=b.m,f=i<3;b.m=mul(o,mul(T(BAIA(4)-.44+(i%3)*.44,Y+(f?.13:.3),Z+(f?-.13:.12)),RX(f?.35:.1)));toroM(b,.10,.035,0xaeb6bb,22,8);toroM(b,.055,.018,0x7d858a,18,7);for(let q=0;q<9;q++)b.sph(cos(q*.698)*.077,sin(q*.698)*.077,0,.015,0xe8ecee,{n:6,k:4});if(!f)b.box(0,-.21,.03,.2,.18,.12,0x8a7a5a);b.m=o}
  for(let i=0;i<4;i++){const x=BAIA(5)-.54+i*.36;b.cyl(x,Y+.17,Z,.135,.34,1,0x1d5fae,{n:20,r2:.155});b.cyl(x,Y+.35,Z,.162,.03,1,0xf1f1ec,{n:20});qd(b,[x,Y+.17,Z-.158],[-.1,0,0],[0,.1,0],'bal2',[0,0,-1],17)}
  // motor no pallet
  {const o=b.m;b.m=mul(o,T(LUG.mo[0],0,LUG.mo[1]));estrado(b);b.box(0,.55,0,.5,.62,.85,0x3f6b4d,{b:.03});b.box(0,.92,0,.36,.16,.8,0x2f5540,{b:.03});for(let i=0;i<4;i++){b.cyl(0,1.03,-.3+i*.2,.06,.08,1,0xb9bfc2,{n:12});b.cyl(.3,.86,-.3+i*.2,.04,.2,0,0x8a4a32,{n:10})}b.cyl(.41,.86,0,.055,.75,2,0x8a4a32,{n:12});b.cyl(0,.5,-.48,.2,.07,2,0x23282c,{n:20});b.cyl(0,.84,-.48,.11,.07,2,0x23282c,{n:18});b.cyl(0,.5,.47,.27,.09,2,0x6d757a,{n:24});b.cyl(-.33,.5,.12,.075,.24,1,0xe08a1c,{n:14});b.box(-.3,.75,-.15,.1,.2,.4,0x9aa2a6,{b:.02});b.m=o}
  // cilindros atrás do módulo
  for(let i=0;i<2;i++){const x=LUG.ci[0]-.1,z=LUG.ci[1]-.35+i*.42;for(const q of[-.55,.55])b.box(x+q,.05,z,.1,.1,.4,0x8a6a45);b.cyl(x-.25,.2,z,.1,1.3,0,0xe0a81c,{n:18});b.cyl(x+.75,.2,z,.05,.8,0,0xdfe5e8,{n:14});for(const q of[-.95,1.18])b.cyl(x+q,.2,z,.085,.09,2,ES,{n:14})}
  // caixas e tambores
  for(const[x,z,c]of[[-6.6,23,0x3b5f8a],[-7.25,23.1,0x3b5f8a],[6.9,23,0x4a5560]]){b.cyl(x,.44,z,.29,.88,1,c,{n:22});for(const q of[.3,.6])b.cyl(x,q,z,.3,.03,1,c,{n:22})}
  for(const[x,z,s,r]of[[8.9,22.6,.8,.2],[9.7,23.1,.6,-.3],[-9.4,24.2,.7,.4]]){b.box(x,s*.4,z,s,s*.8,s,0x9c7446,{r:RY(r)});for(const q of[.12,.4,.68])b.box(x,s*q,z,s+.03,s*.09,s+.03,0x7d5a33,{r:RY(r)})}});
 Fl.rolo=new Mesh(b=>{const o=b.m;for(let i=0;i<4;i++){b.m=mul(o,mul(T(0,.05+i*.075,0),RX(PI/2)));toroM(b,.46-(i%2)*.03,.042,0x1c1e20,34,8)}b.m=o;for(let i=0;i<3;i++){const a=i*2.1+.4;b.box(cos(a)*.45,.16,sin(a)*.45,.14,.36,.05,0xf0c81e,{r:RY(-a+PI/2)})}b.cyl(.5,.33,.1,.05,.16,2,0xc7ced2,{n:12})});
 maquinaF();
 Fl.tora=new Mesh(b=>{let k=0;for(let r=0;r<3;r++)for(let i=0;i<6-r;i++){const z=(i-(5-r)/2)*.42,y=.2+r*.36;b.cyl(0,y,z,.2,4.4,0,[0xa8835c,0x97754f,0xb39168][k++%3],{n:12});for(const s of[-1,1])b.cyl(s*2.205,y,z,.17,.02,0,0xe0c090,{n:12})}});
 Fl.placa=new Mesh(b=>{for(const s of[-1,1])b.box(s*1.1,.9,0,.08,1.8,.08,ES);b.box(0,1.75,.03,2.7,.86,.04,ES);qd(b,[0,1.75,0],[-1.33,0,0],[0,.415,0],'mod',[0,0,-1],17)});
 Fl.p40=new Mesh(b=>{b.box(0,1,.03,.07,2,.05,ES);b.cyl(0,2,.006,.34,.012,2,0x9aa2a7,{n:24});qd(b,[0,2,-.01],[-.36,0,0],[0,.36,0],'q40',[0,0,-1],17)});
 Fl.pv=new Mesh(b=>{b.box(0,.9,.03,.06,1.8,.05,ES);b.box(0,1.75,.008,.66,.66,.02,0x9aa2a7);qd(b,[0,1.75,-.012],[-.32,0,0],[0,.32,0],'vg',[0,0,-1],17)});
 Fl.vaga=new Mesh(b=>{for(const s of[-1,1])b.box(0,.03,s*1.55,5.2,.02,.13,0xf4f4ee);b.box(-2.6,.03,0,.13,.02,3.23,0xf4f4ee);for(const s of[-1,1])b.box(-2.15,.07,s*.72,.2,.13,.62,0xf0c81e,{b:.03});qd(b,[.25,.045,0],[0,0,-1.05],[-1.05,0,0],'re',[0,1,0],17)});
 const s=(x,z,sx,sz)=>stF.push({cx:x,cz:MZ+z,hx:sx/2,hz:sz/2,h:0});stF=[];const e=.1;s((x0+px-.55)/2,z0,px-.55-x0,e);s((px+.55+x1)/2,z0,x1-px-.55,e);s(xc,z1,LX,e);s(x0,zc,e,LZ);s(x1,zc,e,LZ);s(BAIA(2.5),z1-.34,9.8,.5);s(5.25,zc-.35,.75,1.9);s(px-.58,z0-.5,.05,1);
 s(...LUG.mo,1.2,1.2);s(LUG.ma[0],LUG.ma[1]+.3,2.1,1.9);s(LUG.ci[0]+.1,LUG.ci[1]-.1,2.3,.9);s(-6.9,23.05,1.2,.6);s(6.9,23,.6,.6);s(9.2,22.9,1.6,1);s(-9.4,24.2,.8,.8);s(LUG.maq[0],LUG.maq[1],2.9,4);s(-15,31,4.4,2.4);s(7,3,2.4,.2)}
/* caixas de filtro: duas do código parecido estão na baia errada até a pessoa descobrir */
const filtros=()=>{const o=[],Y=TL.y+.88,Z=MZ+TL.z1-.4,p=(i,n,k,x0=0)=>{for(let j=0;j<n.length;j++)o.push([n[j]==='A'?Fl.cxA:Fl.cxB,mul(T(BAIA(i)-.45+(j%4)*.3+(j>3?.15:0),Y+(j>3?.245:0),Z),RY(((j*5+i)%3-1)*.09))])};
 p(0,pos2?'AAAAA':'AABAAAB');p(1,pos2?'BBBBBB':'BBBB');return o};

/* ---- imagem da fase ---- */
function cenarioF(now){const V=(x,y,z,r)=>vis(x,y,z,r)&&hypot(x-camAtual[0],z-camAtual[2])<230;carroP();
 const perto=Fl.ch.filter(c=>V(c.x,c.y,c.z,13)).map(c=>[hypot(c.x-camAtual[0],c.z-camAtual[2]),c]).sort((a,b)=>a[0]-b[0]);// de perto para longe: o que fica escondido nem é pintado
 for(const[d,c]of perto)if(d<45){put(Fl.tr[c.v][0],c.M);put(Fl.tr[c.v][1],c.M)}put(Fl.chao,I4());for(const[d,c]of perto)if(d>=45){put(Fl.tr[c.v][0],c.M);put(Fl.tr[c.v][1],c.M)}
 for(const b of buracos)if(V(b.x,b.y,b.z,2))put(Fl.cova[b.ag?1:0],[b.r,0,0,0,0,1,0,0,0,b.inc,b.r,0,b.x,b.y+.012,b.z,1]);
 for(const s of[24,250]){const t=pT(s);put(Fl.p40,mul(T(pX(s)-4.6*cos(t),pH(s),ZB+s+4.6*sin(t)),RY(t)))}
 const M=T(0,0,MZ);if(V(0,2,MZ+24,34)){for(const m of[Fl.mod,Fl.teto,Fl.etq,Fl.pec])put(m,M);for(const[m,q]of filtros())put(m,q);for(const[x,z,a]of[[-.58,-.1,0],[.56,-.2,1.1],[.02,.85,2.4]])put(Fl.rolo,mul(T(LUG.ma[0]+x,0,MZ+LUG.ma[1]+z),RY(a)));
  const MQ=mul(T(LUG.maq[0],0,MZ+LUG.maq[1]),RY(PI*.92));{const lig=!npcs.maq&&E.f<3,a=lig?sin(now/3400)*.16:0,C=mul(MQ,RY(a)),h=mul(C,mul(T(.3,3.2+(lig?sin(now/1700)*.05:0),5.05),RX(lig?sin(now/1300)*.035:0))),c=(now/5200)%1,av=lig?(c<.7?-.8+c/.7*1.7:.9-sua((c-.7)/.3)*1.7):.2;put(Fl.maqB,MQ);put(Fl.maqC,C);put(Fl.maqM,C);put(Fl.maqH,h);put(Fl.maqT,mul(h,T(av,-1.78,0)));for(const s of[-1,1])put(Fl.maqR,mul(h,mul(T(.1,-1.72,s*.36),mul(RX(PI/2*0),RY(s*av*5)))))}put(Fl.tora,T(-15,0,MZ+31));put(Fl.placa,T(7,0,MZ+3));put(Fl.vaga,T(LUG.vaga[0],0,MZ+LUG.vaga[1]));put(Fl.pv,mul(T(LUG.vaga[0]-3.1,0,MZ+LUG.vaga[1]),RY(-PI/2)))}}
function carroP(){if(CAR){const c=CAR,N=mul(mul(T(c.x,c.y+c.pu,c.z),RY(c.h)),mul(RX(-c.inc),I4())),B=mul(N,mul(RX(c.pit),RZm(c.rol)));put(Fl.car,B);for(const[x,z,f]of[[-.74,1.12,1],[.74,1.12,1],[-.74,-1.13,0],[.74,-1.13,0]])put(Fl.roda,mul(N,mul(T(x,.295-c.pu*.8,z),mul(RY(f?c.s:0),RX(c.gi)))))}}
const poeira=()=>{if(CAR&&CAR.est&&!CAR.fim&&!naVaga().den)put(arrowM,mul(S3(LUG.vaga[0],1.5+.12*sin(performance.now()/240),MZ+LUG.vaga[1],1.5),RY(performance.now()/700)),[1,.62,.05,2.97]);for(const p of poAr){const k=p.t/p.T,lo=clamp((hypot(p.x-camAtual[0],p.z-camAtual[2])-3.4)/2.6,0,1);if(lo>.05)put(Fl.po,S3(p.x,p.y+k*.7,p.z,p.r*(.35+k*1.1)),[.82,.70,.54,2+.13*lo*(1-k)*min(1,k*8)])}};
function cameraF(dt,fov,off,port){let e,t;if(CAR&&CAR.on){const c=CAR,D=port?7.2:6.4;c.ch+=wrap(c.h+c.s*.25-c.ch)*(1-Math.exp(-3.2*dt));c.al=damp(c.al||0,c.est?1:0,2.2,dt);const g=c.ch+(c.orb||0),s=sin(g),k=cos(g),DD=D+c.al*2.6,ad=5*(1-c.al*.85),vx=LUG.vaga[0]-c.x,vz=MZ+LUG.vaga[1]-c.z,vd=hypot(vx,vz)||1,vk=c.al*min(3.6,vd*.42)/vd*(vd<16?1:0),ox=vx*vk,oz=vz*vk;e=[c.x+ox-s*DD,c.y+(port?3.1:2.6)+c.al*(port?6.6:4.6),c.z+oz-k*DD];if(e[2]>MZ-8)e[0]=clamp(e[0],-23.5,23.5);const q=pT(e[2]-ZB),l=(e[0]-pX(e[2]-ZB));if(e[2]<MZ-8)e[0]=pX(e[2]-ZB)+clamp(l,-4.9,4.9);t=[c.x+ox+s*ad,c.y+1.15-c.al*.5,c.z+oz+k*ad];fov+=abs(c.v)*.7;
  if(camE){camE=[damp(camE[0],e[0],15,dt),damp(camE[1],e[1],5,dt),damp(camE[2],e[2],16,dt)];camT=camT.map((v,i)=>damp(v,t[i],i===1?6:16,dt))}else{camE=e;camT=t}const j=c.tr>0?c.tr*.12:0;return{e:[camE[0],camE[1]+sin(tempo*60)*j,camE[2]],t:camT,fov:fov*PI/180,off:port&&st==='fala'?.2:off}}
 const s=sin(camA),c=cos(camA),por=abs(P.x-TL.px)<.9&&P.z-MZ>TL.z0-2.1&&P.z-MZ<=TL.z0&&c<-.5,d=dentroT(P.x,P.z)||por,y=chaoY(P.x,P.z);let D=d?2.5:port?4:3.7;const na=()=>{const x=P.x-s*D,z=P.z-c*D-MZ;return x>TL.x0-.25&&x<TL.x1+.25&&z>TL.z0-.25&&z<TL.z1+.25};if(!d)while(D>1.1&&na())D-=.2;
 e=[P.x-s*D,y+(d?1.95:2.3-(3.7-min(D,3.7))*.12),P.z-c*D];t=[P.x+s*1.3,y+1.25,P.z+c*1.3];if(d){e[0]=clamp(e[0],TL.x0+.25,TL.x1-.25);e[2]=clamp(e[2],MZ+TL.z0+.25,MZ+TL.z1-.85);if(por)e[0]=clamp(e[0],TL.px-.5,TL.px+.5)}
 if(camE){camE=camE.map((v,i)=>damp(v,e[i],9,dt));camT=camT.map((v,i)=>damp(v,t[i],12,dt))}else{camE=e;camT=t}return{e:camE,t:camT,fov:fov*PI/180,off:port&&st==='fala'?.2:off}}

/* ---- direção: acelera, freia, vira as rodas da frente; buraco sacode e tira velocidade ---- */
function dirige(x,y,dt){const c=CAR;if(c.fim){c.v=0;x=y=0}const s=c.z-ZB,VM=11.4,no=c.z<MZ-9,t=pT(s),lat=no?(c.x-pX(s))*cos(t):0,mato=no&&abs(lat)>3.1;
 if(y>.1)c.v+=(c.v<0?9:4.4*(1-max(0,c.v)/VM))*y*dt;else if(y<-.1){if(!c.fr)c.re=c.v<.35;if(c.re)c.v+=(c.v>-3?-3.2:0)*-y*dt;else c.v=max(0,c.v+9*y*dt)}else c.v-=sign(c.v)*min(abs(c.v),(c.v<0||c.est?4.5:1.5)*dt);c.fr=y<-.1;if(mato&&abs(c.v)>5)c.v-=sign(c.v)*6*dt;
 c.s=damp(c.s,-x*lerp(.55,.17,clamp(abs(c.v)/VM,0,1)),7,dt);const w=c.v/2.25*tan(c.s);c.h+=w*dt;c.x+=sin(c.h)*c.v*dt;c.z+=cos(c.h)*c.v*dt;c.gi+=c.v/.295*dt;
 if(no){const L=5.0,q=pX(c.z-ZB),l=c.x-q;if(abs(l)>L){c.x=q+sign(l)*L;if(abs(c.v)>3&&c.tr<=0){sfx('bum');c.tr=.5}c.v*=Math.exp(-3*dt);c.h+=wrap((c.v>=0?t:t)-c.h)*(1-Math.exp(-2.5*dt))}}
 else{c.x=clamp(c.x,-22,22);if(c.z>MZ+43)c.z=MZ+43;for(const o of stF){const r=1.05,ox=o.hx+r-abs(c.x-o.cx),oz=o.hz+r-abs(c.z-o.cz);if(ox>0&&oz>0){ox<oz?c.x+=sign(c.x-o.cx)*ox:c.z+=sign(c.z-o.cz)*oz;if(abs(c.v)>2)sfx('bum');c.v*=.4}}}

 // de ré e perto da vaga: uma ajuda leve para alinhar, e o batente no fundo
 if(c.est){const dx=c.x-LUG.vaga[0],dz=c.z-MZ-LUG.vaga[1],a=wrap(c.h-PI/2);if(c.v<-.2&&abs(dx)<5.5&&abs(dz)<2.6&&abs(a)<1.1){const k=(1-abs(dx)/7)*dt;c.h-=a*2.2*k;c.z-=dz*1.5*k}if(abs(dz)<1.7&&dx<-.5&&abs(a)<1&&c.v<0){c.x=LUG.vaga[0]-.5;if(c.v<-.6)sfx('fala');c.v=0}}
 if(c.z<ZB-24){c.z=ZB-24;c.v=max(0,c.v)}
 const s2=c.z-ZB;c.y=damp(c.y,pH(s2),18,dt);c.inc=damp(c.inc,pI(s2)*cos(c.h),10,dt);
 for(const b of buracos){if(abs(b.z-c.z)>3)continue;let em=0;for(const[a,q]of[[-.74,1.12],[.74,1.12],[-.74,-1.13],[.74,-1.13]]){const X=c.x+cos(c.h)*a+sin(c.h)*q,Z=c.z-sin(c.h)*a+cos(c.h)*q;if(hypot(X-b.x,Z-b.z)<b.r*.8)em=a<0?-1:1}
  if(em&&!b.em&&abs(c.v)>1.2){c.bk+=abs(c.v)*.16;c.kr+=em*abs(c.v)*.09;c.tr=.45;c.v*=.62;if(!b.b){b.b=1;c.n++;placar()}sfx('bum');navigator.vibrate?.(60)}b.em=em}
 // suspensão: uma mola para a altura e outra para a inclinação
 c.bk+=(-c.pu*150-c.bk*9)*dt;c.pu=clamp(c.pu+c.bk*dt*.4,-.09,.16);const piso=(mato?.35:.12)*min(1,abs(c.v)/6);c.pit=damp(c.pit,clamp((y>.1?-.018:y<-.1&&c.v>1?.03:0)+c.pu*.25+sin(c.z*1.9)*.006*piso*8,-.06,.06),9,dt);c.kr+=(-c.rol*120-c.kr*8+w*c.v*.9)*dt;c.rol=clamp(c.rol+c.kr*dt,-.08,.08);c.tr=max(0,c.tr-dt);
 if(abs(c.v)>2.5&&(c.pd-=dt)<0){c.pd=.055;const a=Math.random()<.5?-.7:.7;poAr.push({x:c.x+cos(c.h)*a-sin(c.h)*1.8,z:c.z-sin(c.h)*a-cos(c.h)*1.8,y:c.y+.15,r:.45+Math.random()*.4,t:0,T:1.1+Math.random()*.7})}
 const k=round(abs(c.v)*3.6);if(k!==c.k){c.k=k;$('cn').textContent=k}}
const placar=()=>$('cp').textContent=`km/h · buraco${CAR.n===1?'':'s'}: ${CAR.n}`;
let mot=null;function motor(){if(!ac||!CAR)return;if(!mot){const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o2.type='triangle';f.type='lowpass';f.frequency.value=260;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(out);o.start();o2.start();mot={o,o2,f,g}}
 const v=abs(CAR.v),q=38+v%4.2*8+v*3.5,n=ac.currentTime;mot.o.frequency.setTargetAtTime(q,n,.08);mot.o2.frequency.setTargetAtTime(q*.5,n,.08);mot.f.frequency.setTargetAtTime(200+v*32,n,.1);mot.g.gain.setTargetAtTime(CAR.on&&sons&&loc&&st==='joga'?.11+v*.006:0,n,.12)}
function passoF(dt){if(CAR&&CAR.on)voltaCam(dt);const dg=!!(CAR&&CAR.on&&!CAR.fim&&st==='joga');if(dg!==dirOn){dirOn=dg;document.body.classList.toggle('dir',dg);if(!dg)ped.a=ped.f=0}if(dg){const t=CAR.v<.35&&!(CAR.fr&&!CAR.re)?'Ré':'Freio';if($('pf').textContent!==t)$('pf').textContent=t}for(const p of poAr)p.t+=dt;poAr=poAr.filter(p=>p.t<p.T);motor()}
/* a câmera volta sozinha para trás do carro quando ele anda e ninguém está arrastando */
const voltaCam=dt=>{const c=CAR;if(giraC)c.ot=0;else{c.ot=(c.ot||0)+dt;if(c.ot>1.1&&c.v>1.5)c.orb=damp(wrap(c.orb||0),0,2.5,dt)}};
/* vaga: dentro dela? de que lado está a frente? */
const naVaga=()=>{const c=CAR,dx=c.x-LUG.vaga[0],dz=c.z-MZ-LUG.vaga[1],a=wrap(c.h-PI/2);return{den:abs(dx)<.95&&abs(dz)<.8,perto:abs(dx)<2.2&&abs(dz)<1.4,reto:abs(a)<.3,frente:abs(a)>PI*.7}};
const novoCarro=o=>CAR={x:pX(0),z:ZB,y:0,h:0,v:0,s:0,gi:0,pu:0,bk:0,rol:0,kr:0,pit:0,inc:0,tr:0,pd:0,n:E.bur||0,ch:0,on:0,k:-1,...o};
function guiaF(m){const o=[[P.x,P.z]],a=dentroT(P.x,P.z),b=dentroT(m.x,m.z);if(a!==b){const p=[[TL.px,MZ+TL.z0-1.1],[TL.px,MZ+TL.z0+.9]];if(a)p.reverse();if(abs(P.x-TL.px)<.6&&(a?P.z-MZ<TL.z0+1.3:P.z-MZ>TL.z0-1.5))p.shift();o.push(...p)}else if(!a){const L=MZ+TL.z0-1.6;if(P.z>L-1.3&&P.z<MZ+TL.z0+.1&&P.x>TL.px-1.35&&P.x<TL.px+1.3&&hypot(m.x-P.x,m.z-P.z)>2&&m.z>L-1){if(P.z>L+.3)o.push([TL.px,L]);if(m.x<TL.px-1)o.push([TL.px-1.8,L-.1])}const atras=z=>z>MZ+TL.z0-.5;if((atras(P.z)||atras(m.z))&&(sign(P.x)!==sign(m.x)||abs(m.x)<TL.x1)&&!(P.z>MZ+TL.z1&&m.z>MZ+TL.z1)){const sd=(abs(m.x)<TL.x1?P.x:m.x)<0?-1:1;if(atras(P.z)&&P.z<MZ+TL.z1+.2&&abs(P.x)>TL.x1&&atras(m.z)&&abs(m.x)<TL.x1)o.push([sd*6.6,MZ+TL.z1+1.6]);else{if(abs(P.x)<TL.x1||sign(P.x)!==sd)o.push([sd*10.5,L]);o.push([sd*10.5,MZ+TL.z1+1.4])}}}o.push([m.x,m.z]);return o}

/* ---- roteiro ---- */
const FN2=['Estrada','Módulo','Contar','Conciliar','Ajustar'];
const TOF={drone:t=>{const s=18+t*7,x=pX(s);return[[x-1,pH(s)+lerp(10,7.5,min(1,t/9)),ZB+s],[pX(s+34),pH(s)+5,ZB+s+34]]},carro:t=>{const a=2.55-t*.035;return[[pX(0)+sin(a)*4.7,1.45,ZB+cos(a)*4.7],[pX(0)-.35,1.0,ZB]]},
 mod:t=>{const k=sua(clamp(t/9,0,1));return[[lerp(-15,-6,k),lerp(6.5,3,k),MZ+lerp(6,13,k)],[0,1.4,MZ+25]]},dentro:t=>[[TL.x0+.5+min(1.6,t*.12),TL.y+1.95,MZ+25],[3,TL.y+1.05,MZ+26.7]]};
const cam2=(f)=>cena3(f);
async function g0(){fase(0);limpa();novoCarro();Mt=null;mpos=[pX(0)+1.5,ZB+1.9];Object.assign(P,{x:pX(0)+2.6,z:ZB+3,h:-2});meta('');
 cam2(TOF.drone);await diz('marta',`Bom dia${nm()}! Hoje o inventário é diferente. Saímos do galpão e viemos para a <b>fazenda florestal</b>.`);
 cam2(TOF.carro);await diz('marta','No meio dos eucaliptos fica o <b>módulo</b>: um trailer que guarda as peças das máquinas que colhem a madeira. É ele que a gente vai contar.');
 await decide('gbase','marta','Antes de ligar o carro: o que precisa estar pronto?',[
  ['Nada, a gente resolve lá',0,'Sem a base, a gente conta tudo e não tem com o que comparar. E a viagem é longa para voltar.'],
  ['A base inicial do módulo',1,'Isso! Igual ao papel: primeiro a <b>foto do sistema</b>. Já extraí a base do módulo, então podemos ir.'],
  ['A lista do que está faltando',0,'Isso a gente só descobre no fim, depois de contar e comparar.']]);
 await diz('marta',`Você dirige! ${toque?'Os <b>pedais</b> ficam à direita e o <b>volante</b> à esquerda. Arraste a parte de cima da tela para girar a câmera.':'W ou seta para cima acelera, S freia, A e D viram. Arraste o mouse para girar a câmera.'} <b>Desvie dos buracos</b>, porque a estrada é de terra.`,['Ligar o carro']);
 await escuro(()=>{cine=null;Mt=null;mpos=null;camE=null;novoCarro({n:0,on:1});E.bur=0;for(const b of buracos)b.b=b.em=0});audio();tone(70,0,.5,.12,'sawtooth');
 $('col').hidden=false;$('cn').textContent=0;placar();meta('Dirija até o módulo','Desvie dos buracos');
 const R=[[70,'Analista: “Olha o tamanho desses eucaliptos!”'],[170,'Analista: “Cuidado, aqui tem mais buraco.”'],[300,'Analista: “As peças ficam aqui perto das máquinas.”'],[LS-70,'Analista: “É logo ali. A vaga é a da placa azul, à direita.”']];let k=0;
 await ate(()=>{const s=CAR.z-ZB;if(k<R.length&&s>R[k][0]){meta(k===3?'Chegando ao módulo':'Dirija até o módulo',R[k][1]);k++}return s>LS-6});
 CAR.v=0;CAR.est=1;await diz('marta','Chegamos. Na Suzano, a gente <b>estaciona sempre de ré</b>. Passe um pouco da vaga, pare e volte de ré para dentro dela.'+regra('Carro estacionado de ré sai de frente, com visão de tudo. É mais seguro, ainda mais numa emergência.'),['Estacionar']);
 const dRe=()=>toque?'Pare e toque em Ré para voltar':'Pare e aperte S de novo para dar ré';meta('Estacione de ré',dRe());let par=0,fre=0,av='';const diga=(t,s)=>{if(av!==t+s){av=t+s;meta(t,s)}};
 await ate(()=>{const v=naVaga(),q=abs(CAR.v)<.25;if(v.frente&&v.perto){if(!fre){fre=1;sfx('nada')}diga('De frente não vale','Saia da vaga e entre de ré')}else if(v.den&&v.reto)diga('Isso! Pare aqui','Solte os pedais');else if(v.perto)diga('Quase lá','Deixe o carro reto, dentro das faixas');else diga('Estacione de ré',dRe());par=v.den&&v.reto&&q?par+qdt:0;return par>.35});
 E.dec.gre=fre?0:1;
 CAR.v=0;CAR.fim=1;E.bur=CAR.n;E.dec.gdir=CAR.n<=4?1:0;sfx('ok');$('col').hidden=true;grava();await espera(.4)}
const noPatio=()=>{novoCarro({x:LUG.vaga[0],z:MZ+LUG.vaga[1],h:PI/2,ch:PI/2})};
async function g1(){fase(1);limpa();await escuro(()=>{if(!CAR||hypot(CAR.x-LUG.vaga[0],CAR.z-MZ-LUG.vaga[1])>3)noPatio();CAR.on=0;Object.assign(P,{x:-6.6,z:MZ+12,h:.2});camA=.3;camE=null;Mt={x:-8,z:MZ+13.2,h:.3};mpos=[-6.9,MZ+13.8];npcs={almo:{x:-3.6,z:MZ+20.6,h:PI}}});
 cam2(TOF.mod);await diz('marta',`Chegamos! ${!CAR.n?'E sem pegar nenhum buraco!':CAR.n<=4?`Só ${CAR.n} buraco${CAR.n>1?'s':''} no caminho, o carro agradece.`:`Pegamos ${CAR.n} buracos, a suspensão que o diga.`} Esse é o <b>módulo florestal</b>. Quem cuida dele é o <b>almoxarife</b>.`,['Vamos falar com ele']);
 cine=null;camE=null;meta('Fale com o almoxarife','Siga as setas no chão');let f=0;pend.push({id:'almo',get x(){return npcs.almo?.x??0},get z(){return npcs.almo?.z??0},r:2.6,b:'Conversar',y:2.4,dica:()=>1,f:()=>f=1});await ate(()=>f);mpos=[P.x-1.3,P.z-.6];
 await diz('almo','Opa, bem-vindos! Eu cuido das peças daqui: filtro, correia, mangueira, óleo. Se a máquina para no meio do mato, é aqui que o mecânico busca.');
 await diz('almo','As peças menores ficam lá dentro, na estante. Vem comigo.',['Vamos']);
 npcs.almo.vai=[TL.px+.1,MZ+TL.z0-1.5];mpos=[TL.px-1.4,MZ+TL.z0-2.4];f=0;meta('Siga o almoxarife','Entre no módulo');pend.push({id:'porta',x:TL.px+.05,z:MZ+TL.z0-1.2,r:1.9,auto:()=>hypot(P.x-TL.px,P.z-MZ-TL.z0+1.2)<1.6||dentroT(P.x,P.z),y:2.4,dica:()=>1,f:()=>f=1});await ate(()=>f);
 await escuro(dentroOn);cam2(TOF.dentro);
 await diz('almo','É pequeno, mas cabe muita coisa. São <b>seis posições</b> na estante, cada uma com a sua etiqueta: código, nome e <b>unidade</b>.');
 await decide('gunid','marta','No papel, cada bobina era uma. Aqui a unidade muda. Na etiqueta do óleo está escrito <b>litro</b>. Se tiver 2 baldes de 20 litros, quanto você anota?',[
  ['2',0,'O sistema leria 2 litros, e apareceria uma falta enorme que não existe.'],['40',1,'Isso. A gente conta na <b>unidade do sistema</b>: 2 baldes de 20 litros são 40 litros.'+regra('Antes de contar uma peça, leia o código e a unidade da etiqueta.')],['1, porque é o mesmo óleo',0,'Se a unidade é litro, o que importa é quanto óleo tem ali, não quantos tipos.']]);cine=null;camE=null}
const dentroOn=()=>{Object.assign(P,{x:-2.4,z:MZ+25.5,h:PI/2});camA=1.1;camE=null;npcs={almo:{x:4.3,z:MZ+25.1,h:-PI/2}};mpos=[-4.9,MZ+25.2];Mt={x:-4.9,z:MZ+25.2,h:PI/2}};
const lugar=(i)=>{const t=ITENS[i];return t.fora?[LUG[t.id][0],MZ+LUG[t.id][1]]:[BAIA(i),MZ+TL.z1-1.05]};
const closeF=i=>{const t=ITENS[i],p=innerHeight>innerWidth;if(!t.fora)return{e:[BAIA(i)+.12,TL.y+1.72,MZ+(p?25.1:25.75)],t:[BAIA(i),TL.y+(p?1.08:.74),MZ+27.5]};const[x,z]=lugar(i),d=(p?2.9:2.4)+(t.id==='mo'?0:.7);return t.id==='ci'?{e:[x+.5,2.3,z+d],t:[x+.2,p?.3:-.15,z]}:{e:[x+(t.id==='mo'?.5:-.5),1.95,z-d],t:[x+(t.id==='mo'?.25:-.2),t.id==='mo'?(p?.5:.2):.05,z]}};
/* contar uma posição: a pessoa olha as peças de perto e escreve o número */
const contaItem=i=>viva(ok=>{const t=ITENS[i];st='fala';quemFala='';teclas=[];cine=closeF(i);sfx('bip');$('fi').hidden=true;$('fq').textContent='Coletor';
 $('ft').innerHTML=`<h3>${t.c} · ${t.n}</h3><p>Unidade: <b>${t.u}</b>. ${t.d}</p><div class="qt"><button data-d="-10" aria-label="Menos dez">−10</button><button data-d="-1" aria-label="Menos um">−</button><input id="qi" type="text" inputmode="numeric" maxlength="4" value="${E.q[i]??0}" aria-label="Quantidade em ${t.u}s"><button data-d="1" aria-label="Mais um">+</button><button data-d="10" aria-label="Mais dez">+10</button></div>`;
 $('fo').innerHTML='<button class="sg">Gravar contagem</button>';const I=$('qi'),v=()=>clamp(parseInt(I.value.replace(/\D/g,''))||0,0,9999);$('ft').querySelectorAll('.qt button').forEach(b=>b.onclick=()=>{I.value=max(0,v()+ +b.dataset.d);tone(1400,0,.04,.05)});I.onfocus=()=>I.select();
 const fim=()=>{if(performance.now()-tFala<220)return;if(!v()){sfx('nada');I.focus();return}E.q[i]=v();I.blur();$('fala').hidden=true;document.body.classList.remove('cf');st='joga';cine=null;camE=null;sfx('ok');grava();ok()};tFala=performance.now();$('fo').firstChild.onclick=fim;I.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')fim()};$('fala').hidden=false;$('fala').scrollTop=0;document.body.classList.add('cf')});
const ptsConta=(fs,m)=>{for(const i of fs){const[x,z]=lugar(i);pend.push({id:'c'+i,x,z,r:ITENS[i].fora?2.5:.95,b:'Contar',y:ITENS[i].fora?1.9:TL.y+2,fica:1,dica:()=>E.q[i]===undefined,f:async()=>{await contaItem(i);m()}})}};
async function g2(){fase(2);limpa();E.q={};if(!dentroT(P.x,P.z))await escuro(()=>{noPatio();dentroOn()});else{npcs={almo:{x:4.3,z:MZ+25.1,h:-PI/2}};mpos=[-4.9,MZ+25.2]}
 await diz('marta','Mesma regra de sempre: a gente conta <b>sem ver o saldo</b>. Pare em frente a cada posição, olhe bem e anote a quantidade.',['Começar']);
 const D=[0,1,2,3,4,5],O=[6,7,8],n=l=>l.filter(i=>E.q[i]!==undefined).length;let f=0;const m1=()=>meta('Conte as peças da estante',`${n(D)} de 6 posições`);m1();ptsConta(D,m1);await ate(()=>n(D)===6&&st==='joga');await espera(.3);
 await decide('gfora','marta','A estante acabou. Podemos encerrar a contagem?',[
  ['Sim, contamos tudo',0,'Peça grande não cabe na estante. Ficou material <b>em volta do trailer</b> sem contar, e tudo isso viraria falta.'],
  ['Não, falta olhar em volta do módulo',1,'Boa! Motor, mangueira e cilindro costumam ficar do lado de fora. Vamos dar a volta.'],
  ['Pergunto ao almoxarife quanto tem lá fora',0,'Ele ajuda a achar, mas quem conta é a gente. Número de boca não vale como contagem.']]);
 mpos=[-3.4,MZ+25.1];const m2=()=>meta(saiu?'Conte o que está em volta do módulo':'Saia do módulo',saiu?`${n(O)} de 3 encontrados`:'O resto das peças está lá fora');let saiu=0;m2();pend=[];ptsConta(O,m2);
 await ate(()=>{if(!saiu&&!dentroT(P.x,P.z)){saiu=1;m2();mpos=[-1,MZ+21.6];npcs.almo&&(npcs.almo.x=1.2,npcs.almo.z=MZ+22)}return n(O)===3&&st==='joga'});pend=[];await espera(.3);
 await escuro(()=>{Object.assign(P,{x:-3,z:MZ+20.2,h:.3});camA=.3;camE=null;Mt={x:-1.5,z:MZ+21.4,h:PI};mpos=[-1.5,MZ+21.4];npcs={almo:{x:.4,z:MZ+21.8,h:PI}}});
 const er=ITENS.map((t,i)=>i).filter(i=>E.q[i]!==ITENS[i].q);E.dec.gcont=er.length?0:1;
 await diz('marta',er.length?`Enquanto isso, eu fiz a <b>segunda contagem</b>. Não bateu em ${er.length===1?'uma posição':er.length+' posições'}:${er.map(i=>`<p><b>${ITENS[i].n}</b>: você ${E.q[i]}, certo <b>${ITENS[i].q} ${ITENS[i].u}${ITENS[i].q>1?'s':''}</b>. ${i===0&&E.q[0]===7?'Duas caixas ali têm outro código.':ITENS[i].u!=='peça'||i===3?ITENS[i].d:''}</p>`).join('')}`:'Enquanto isso, eu fiz a <b>segunda contagem</b>. As nove posições bateram. Contagem confirmada!',[er.length?'Conferir e corrigir':'Continuar']);for(const i in ITENS)E.q[i]=ITENS[i].q;grava()}
async function cruza2(){pcOn(1);okPC('OK',null);$('cf').hidden=true;$('aju').hidden=true;$('ptt').textContent='Conciliação: base × contagem';dicaPC('Compare o que o <b>sistema</b> diz com o que a gente <b>contou</b>. Toque nas linhas que não batem.');
 $('tela').innerHTML=`<div class="tr q4"><p><b>Peça</b><span>Sistema</span><i>Contado</i></p>${ITENS.map((t,i)=>`<button data-i="${i}"><b>${t.n}</b><span>${t.s}</span><i>${t.q}</i></button>`).join('')}</div>`;$('tela').scrollTop=0;stat('0 de 2 diferenças');let n=0;
 await viva(ok=>$('tela').querySelectorAll('.tr button').forEach(b=>b.onclick=()=>{if(b.className)return;const t=ITENS[b.dataset.i];if(t.s===t.q){sfx('nada');return stat(`${t.n}: ${t.s} e ${t.q}, está certo`,'er')}b.className='ma';n++;sfx('bip');stat(`${n} de 2 diferenças`,n===2?'bo':'');if(n===2)ok()}));await espera(.8);pcOn(0)}
const fichas2=e=>$('fic').innerHTML=['Filtro FH-2201','Mangueira'].map((l,i)=>`<li class="${e[i]?'ok':''}"><b>${l}</b><span>${e[i]||(i?'faltam 20 metros':'faltam 2 peças')}</span></li>`).join('');
async function g3(){fase(3);limpa();pos2=0;const e=['',''];await escuro(()=>{noPatio();Object.assign(P,{x:-3,z:MZ+20.2,h:.3});camA=.3;camE=null;Mt={x:-1.5,z:MZ+21.4,h:PI};mpos=[-1.5,MZ+21.4];npcs={almo:{x:.4,z:MZ+21.8,h:PI},maq:{x:12.2,z:MZ+15.2,h:-1.2}}});meta('Conciliação','Base do sistema × contagem');
 await diz('marta','Agora a gente abre a base e compara peça por peça.',['Abrir a base']);await cruza2();
 await diz('almo','Faltando 2 filtros de combustível e um rolo de mangueira? Ué. Filtro ninguém levou. A mangueira… o <b>operador da máquina</b> esteve aqui na semana passada.');
 await diz('marta','Então são duas pistas: olhar a <b>estante</b> de novo, com calma, e falar com o <b>operador</b>, ali na máquina.',['Investigar']);
 fichas2(e);$('fic').hidden=false;const poe=(i,t)=>{e[i]=t;fichas2(e);sfx('ok');meta('Siga as pistas',`${e.filter(Boolean).length} de 2 explicadas`)};meta('Siga as pistas','0 de 2 explicadas');mpos=[-4.4,MZ+20.6];npcs.almo.vai=[3.4,MZ+21.2];
 pend.push({id:'est',x:BAIA(0),z:MZ+TL.z1-1.05,r:1,b:'Conferir',y:TL.y+2,fica:1,dica:()=>!e[0],f:async()=>{if(e[0])return;cine=closeF(0);await decide('gc1','marta','Esta é a posição do filtro de óleo, <b>FH-2210</b>. O que você vê?',[
   ['Está tudo certo aqui',0,'Leia o código de cada caixa, uma por uma. São todos iguais?'],['Duas caixas são FH-2201',1,'Achou! <b>2210</b> e <b>2201</b> são quase iguais, e alguém guardou no lugar errado. As 2 que faltavam estão aqui.'],['Tem caixa sobrando sem dono',0,'Toda caixa tem código. Leia de novo: de quem são essas duas?']]);
   await escuro(()=>{pos2=1});cine=closeF(1);await diz('marta','Pronto, cada filtro na sua posição. Agora são 6 do FH-2201, igual ao sistema.');cine=null;camE=null;poe(0,'2 estavam na posição vizinha')}});
 pend.push({id:'maq',x:12.2,z:MZ+15.2,r:2.6,b:'Conversar',y:2.4,fica:1,dica:()=>!e[1],f:async()=>{if(e[1])return;await diz('maq','A mangueira fui eu que peguei! Estourou uma no braço da máquina, e o módulo estava sem ninguém. Usei <b>um rolo inteiro</b>, 20 metros.');cine={e:[9.6,2.6,MZ+10.2],t:[14.6,2.9,MZ+13.6]};await diz('maq','Olha ela ali no braço, a <b>verde</b>. Avisei o mecânico, mas acho que ninguém lançou no sistema.',['Entendi']);cine=null;camE=null;poe(1,'usada na máquina, sem registro')}});
 await ate(()=>e.every(Boolean)&&st==='joga');$('fic').hidden=true;pend=[]}
async function g4(){fase(4);limpa();pos2=1;await escuro(()=>{noPatio();Object.assign(P,{x:-3,z:MZ+20.2,h:.3});camA=.3;camE=null;Mt={x:-1.5,z:MZ+21.4,h:PI};mpos=[-1.5,MZ+21.4];npcs={almo:{x:.4,z:MZ+21.8,h:PI}}});meta('Regularize cada caso','Diga o que fazer com cada diferença');
 await decide('ga1','marta','Primeiro os <b>2 filtros</b> que estavam na posição errada. Precisa de ajuste no sistema?',[
  ['Sim, baixar 2 filtros',0,'Você baixaria duas peças que estão aqui na sua frente. Amanhã elas virariam sobra.'],
  ['Não, já estão no lugar e o saldo bate',1,'Isso. Era erro de <b>endereço</b>, não de quantidade. Arrumou, bateu, acabou.'],
  ['Sim, somar 2 no filtro de óleo',0,'As caixas são de outro código. Isso criaria dois filtros de óleo que não existem.']]);
 await decide('ga2','marta','Agora os <b>20 metros de mangueira</b>, que estão no braço da máquina. O que a gente faz?',[
  ['Ajusto como perda de inventário',0,'Perda é quando ninguém sabe onde foi parar. Aqui a gente sabe: está na máquina. O custo tem dono.'],
  ['Peço o lançamento do consumo na máquina',1,'Perfeito. A peça foi <b>usada</b>, só faltou registrar. Com o consumo lançado, o saldo cai para 60 e bate.'+regra('Diferença com destino conhecido se regulariza pelo documento certo. Ajuste de inventário é só para o que não tem explicação.')],
  ['Deixo assim, é pouca coisa',0,'O sistema continuaria dizendo que tem 80 metros. Na próxima quebra, o mecânico viria buscar e não acharia.']]);
 await diz('almo','Vou lançar agora. E vou deixar um caderno na porta: quem pegar peça sem ninguém aqui <b>anota na hora</b>.');
 pcOn(1);$('cf').hidden=true;$('aju').hidden=true;$('ptt').textContent='Resultado do inventário';dicaPC('Nove posições, nove certas. <b>Nenhum ajuste de perda</b>: tudo tinha explicação.');$('tela').innerHTML=`<div class="tr q4"><p><b>Peça</b><span>Sistema</span><i>Contado</i></p>${ITENS.map((t,i)=>{const v=i===1?6:t.q;return`<button disabled><b>${t.n}</b><span>${v}</span><i>${v} ✓</i></button>`}).join('')}</div>`;$('tela').scrollTop=0;stat('Sistema e módulo batem','bo');sfx('win');
 await viva(ok=>{okPC('OK, enviar',ok);$('okb').focus()});okPC('OK',null);pcOn(0);
 await diz('marta',`Inventário florestal fechado${nm()}! Contar no meio do mato é outra história, mas o caminho é o mesmo: <b>base, contagem, conciliação e só então o ajuste</b>.`,['Ver o resultado']);fimF()}
const DEC2={gbase:['Saiu com a base pronta','Quis sair sem a base'],gdir:['Desviou dos buracos','Passou em muitos buracos'],gre:['Estacionou de ré','Entrou de frente na vaga'],gunid:['Contou na unidade do sistema','Errou a unidade do óleo'],gcont:['Contou certo as nove posições','Errou alguma posição na contagem'],gfora:['Lembrou das peças em volta do módulo','Quis encerrar sem olhar lá fora'],gc1:['Percebeu os códigos parecidos','Não viu os códigos trocados de primeira'],ga1:['Resolveu o endereço sem ajustar','Quis ajustar peça que estava no módulo'],ga2:['Mandou lançar o consumo da mangueira','Errou o destino da mangueira']};
function fimF(){E.f=5;grava();mostraFim(DEC2,FN2,'Módulo contado. Missão na floresta cumprida.','O que muda no florestal',['A <b>base inicial</b> vem antes da viagem.','Cada peça tem a sua <b>unidade</b>: peça, litro ou metro.','<b>Leia o código inteiro</b>: 2210 e 2201 não são a mesma peça.','Olhe também <b>em volta do módulo</b>.','Peça usada se resolve com <b>lançamento de consumo</b>, e não com ajuste de perda.'])}
async function jogaF(i){{run++;esp=[];const id=run;if(!await garante(['marta',skI(),'oper','davi'],'Pegando a estrada…')||id!==run)return}veste(0);run++;esp=[];st='joga';Mt=null;luzM=null;P.auto=null;$('fala').hidden=$('menu').hidden=$('fim').hidden=true;$('esc').classList.add('on');document.body.classList.remove('cf');document.body.classList.add('jg');
 pcOn(0);callOn(0);limpa();const id=run;await new Promise(r=>setTimeout(r,calmo?0:380));if(id!==run)return;montaF();usaTex(texF);loc=1;PON=null;bobs=[];poAr=[];pos2=i>3?1:0;tempo=0;camE=null;cine=null;novoCarro();Object.assign(P,{x:-3,z:MZ+20,h:0});mpos=[-1.5,MZ+21.4];$('esc').classList.remove('on');const G=[g0,g1,g2,g3,g4];for(let k=i;k<5&&id===run;k++)await G[k]()}


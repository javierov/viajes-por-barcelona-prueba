/* Generado por assets/titulo/tours/haz.py: no editar a mano. */
window.TituloLiquido=(caja,OP)=>{
 const I=OP.info,W=I.w,H=I.h,C=I.c,mk=()=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;pointer-events:none';caja.append(c);return c};
 const cs=mk(),cj=mk(),cg=mk(),cm=OP.mos&&mk(),mx=cm&&cm.getContext('2d'),gl=cg.getContext('webgl',{premultipliedAlpha:true,alpha:true,preserveDrawingBuffer:!!OP.guarda}),js=cj.getContext('2d'),sx=cs.getContext('2d');
 const quita=()=>{cs.remove();cj.remove();cg.remove();cm&&cm.remove()};if(!gl){quita();return null}
 let sem=5;const az=()=>(sem=sem*16807%2147483647)/2147483647;
 // ---- guion
 const ENT=.36,V=OP.v,SAL=[];let T=ENT;
 C.forEach((c,i)=>{c.t=T;c.d=Math.max(.17,Math.min(.46,c.g/V));if(i<C.length-1){const n=C[i+1],sale=T+c.d*Math.min(1,c.gs/c.g)*.55,vu=.13+Math.hypot(n.e[0]-c.s[0],n.e[1]-c.s[1])/3200;
  const p0=c.s,p1=n.e,up=i%2?1:-1,al=(62+az()*46)*up,dx=p1[0]-p0[0],my=(p0[1]+p1[1])/2+al*1.5;SAL.push({t:sale,d:vu,p:[p0,[p0[0]+dx*.12+18,my],[p1[0]-dx*.1,my-(up>0?0:10)],p1],w:13,cola:.55});T=sale+vu*.88}});
 const e0=C[0].e;SAL.unshift({t:0,d:ENT,p:[[W*1.12,-H*.55],[W*.72,H*1.75],[-W*.30,H*1.35],[e0[0],e0[1]]],w:24,cola:.62});
 const ult=C.at(-1),FINL=ult.t+ult.d,LAG=OP.lag,N=OP.colores.length;let FIN=FINL+LAG*(N-1)+.45;
 // ---- mosaico: cada ficha cae en su sitio («clac») detrás de la pintura y después se da la vuelta: por detrás es dorada
 const FI=[],CAE=.15,GIRA=.2;let ORO;if(OP.mos){const q=OP.mos;for(const f of q.f){const[x,y,w,h,ax,ay,cx,cy,l,g]=f,c=C[l],en=g*c.d+LAG*(N-1)-.02+az()*.09;
  const sale=q.entero?FINL+LAG*(N-1)+q.dura+(cx/W)*.62+az()*.1-c.t:en+CAE+q.dura+az()*.12;FI.push({x,y,w,h,ax,ay,cx,cy,l,en,sale,gi:(az()<.5?-1:1)*(.35+az()*.4),a:az()*3.14,b:az()})}
  for(const f of FI)FIN=Math.max(FIN,C[f.l].t+f.sale+GIRA+.02);
  ORO=document.createElement('canvas');ORO.width=q.img.width;ORO.height=q.img.height;const o=ORO.getContext('2d');o.drawImage(q.img,0,0);o.globalCompositeOperation='source-in';o.fillStyle='#ffeeb0';o.fillRect(0,0,ORO.width,ORO.height)}
 function fichas(t){mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,cm.width,cm.height);const E=esc*dpr;for(const f of FI){const tq=toques.get(f.l),c=C[f.l];let e=t-c.t;if(tq!=null&&t>tq){e=t-tq;if(OP.mos.entero)e+=e>c.d+LAG*2+.7?f.sale-(c.d+LAG*2+.7)-f.b*.15:0}
  const a=e-f.en,b=e-f.sale;if(a<=0||b>=GIRA)continue;let s=1,g=0,al=1,k=1,im=OP.mos.img;
  if(a<CAE){const u=a/CAE;if(u<.6){const v=1-u/.6;s=1+.75*v*v;g=f.gi*v;al=1}else s=1-.1*Math.sin((u-.6)/.4*3.1416)}
  if(b>0){const u=b/GIRA;if(u<.42)k=Math.cos(u/.42*1.5708);else{im=ORO;const v=(u-.42)/.58;k=Math.sin(Math.min(1,v/.55)*1.5708);al=1-Math.max(0,(v-.45)/.55)}}
  const ca=Math.cos(f.a),sa=Math.sin(f.a),q1=ca*ca*k+sa*sa,q2=ca*sa*(k-1),q4=sa*sa*k+ca*ca,cg_=Math.cos(g)*s,sg=Math.sin(g)*s; // giro alrededor de un eje inclinado
  mx.setTransform(E*(q1*cg_+q2*sg),E*(q2*cg_+q4*sg),E*(-q1*sg+q2*cg_),E*(-q2*sg+q4*cg_),E*f.cx,E*f.cy);mx.globalAlpha=al;mx.drawImage(im,f.x,f.y,f.w,f.h,-f.ax,-f.ay,f.w,f.h)}mx.globalAlpha=1}
 // gotitas que se escapan en cada salto
 const GO=[];SAL.forEach((s,k)=>{const n=k?2+(az()*2|0):4;for(let i=0;i<n;i++){const u=k?.02+az()*.2:.35+az()*.6,p=bz(s.p,u),q=bz(s.p,Math.min(1,u+.02)),a=Math.atan2(q[1]-p[1],q[0]-p[0])+(az()-.5)*1.5,v=260+az()*420;GO.push({t:s.t+u*s.d,x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,r:4+az()*az()*11,d:.34+az()*.28,c:az()<.6?0:1})}});
 function bz(p,u){const v=1-u;return[0,1].map(i=>v*v*v*p[0][i]+3*v*v*u*p[1][i]+3*v*u*u*p[2][i]+u*u*u*p[3][i])}
 // ---- pintura de las letras
 const sh=(k,x)=>{const o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 q;varying vec2 u;void main(){u=vec2(q.x*.5+.5,.5-q.y*.5);gl_Position=vec4(q,0,1);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D A,B;uniform vec2 S;uniform float t,PX,L,vivo,cua;uniform vec4 K[32];uniform vec3 c0,c1,c2;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 // una capa de color: nace por el centro del trazo, se hincha un poco más de la cuenta y se asienta
 float capa(vec2 w,float lag,float fuera){
  vec2 r=vec2(ru(w*.022+cua*7.1),ru(w*.022+cua*3.7+40.))-.5;w+=r*(3.2*vivo);
  vec4 m=texture2D(A,w/S);int id=int(floor(texture2D(B,w/S).b*255./8.+.5));vec4 k=vec4(0);for(int i=0;i<32;i++)if(i==id)k=K[i];
  float sd=(m.r*255.-128.)/3.,e=t-(k.x+m.g*k.y)-lag;if(k.z>0.){float e2=t-k.z-m.g*k.y-lag;if(e2>0.)e=e2;}
  if(e<=0.)return 0.;
  float c=1.-min(1.,e/.17);float um=34.*c*c*c-9.*exp(-e*8.)*sin(min(e*15.,6.2832))*step(.03,e);
  um+=fuera*46.*smoothstep(${(.0).toFixed(1)},.34,e-L*2.2);          // las capas de abajo se recogen al final
  return smoothstep(-PX,PX,sd-um);}
 void main(){vec2 w=u*S;vec4 o=vec4(0);float a;
  a=capa(w-vec2(-7.,6.),0.,1.);o=vec4(c0*a,a);
  a=capa(w-vec2(7.,5.),L,1.);o=vec4(c1*a,a)+o*(1.-a);
  a=capa(w,L*2.,0.);o=vec4(c2*a,a)+o*(1.-a);gl_FragColor=o;}`));
 gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'q');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const un={};for(const k of['A','B','S','t','PX','L','vivo','cua','K','c0','c1','c2'])un[k]=gl.getUniformLocation(pr,k);
 const tx=(u,f)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,f));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,OP.mapa)};
 tx(0,gl.LINEAR);tx(1,gl.NEAREST);gl.uniform1i(un.A,0);gl.uniform1i(un.B,1);gl.uniform2f(un.S,W,H);gl.uniform1f(un.L,LAG);
 const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);OP.colores.forEach((c,i)=>gl.uniform3fv(un['c'+i],hex(c)));
 let esc,dpr,X0,Y0,JM;
 function mide(){const a=caja.clientWidth;dpr=Math.min(3,devicePixelRatio||1);const util=W-104,w=Math.min(a-2*OP.lado,OP.alto*util/(H-104));esc=w/util;X0=(a-w)/2-52*esc;Y0=OP.arriba-52*esc;
  const pon=(c,x,y,w,h,d)=>{c.style.left=x+'px';c.style.top=y+'px';c.style.width=w+'px';c.style.height=h+'px';c.width=Math.round(w*d);c.height=Math.round(h*d)};
  pon(cg,X0,Y0,W*esc,H*esc,dpr);cm&&pon(cm,X0,Y0,W*esc,H*esc,dpr);gl.viewport(0,0,cg.width,cg.height);gl.uniform1f(un.PX,.7/(esc*dpr));JM=Y0+H*esc*2.1;pon(cj,0,0,a,JM,dpr);
  // sombra final, suave: sale de la propia forma de la letra
  const M=24;pon(cs,X0-M,Y0-M,W*esc+2*M,H*esc+2*M,dpr);const m=document.createElement('canvas');m.width=W;m.height=H;const g=m.getContext('2d',{willReadFrequently:true});g.drawImage(OP.mapa,0,0);const d=g.getImageData(0,0,W,H);for(let i=0;i<d.data.length;i+=4){d.data[i+3]=Math.max(0,Math.min(255,(d.data[i]-126)*60))}g.putImageData(d,0,0);
  const far=9000;for(const [dy,b,c] of[[0,18,'rgba(0,60,110,.55)'],[2,5,'rgba(70,35,0,.42)'],[0,2,'rgba(70,35,0,.5)']]){sx.shadowColor=c;sx.shadowBlur=b*dpr;sx.shadowOffsetX=far;sx.shadowOffsetY=dy*dpr;sx.drawImage(m,M*dpr-far,M*dpr,W*esc*dpr,H*esc*dpr)}}
 const toques=new Map();
 // el chorro se dibuja con gotas encadenadas: cabeza gorda, cola que se afina; sin esquinas
 function chorro(s,t){const u=(t-s.t)/s.d;if(u<=0)return;const cl=x=>x<0?0:x>1?1:x,cab=cl(u),col=cl((u-s.cola)/(1.25-s.cola)*(1.0));if(col>=.995)return;s.L||(s.L=Array.from({length:20},(_,i)=>bz(s.p,i/19)).reduce((a,p,i,q)=>i?a+Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]):0,0));const n=Math.ceil(24+s.L*(cab-col)/3.2);js.beginPath();
  for(let i=0;i<=n;i++){const k=i/n,v=col+(cab-col)*k,p=bz(s.p,v),r=Math.max(.6,s.w*Math.pow(k,.7)*(1+.16*Math.sin(v*17+s.t*40))*(1-.35*cl((u-1)*3)));js.moveTo(p[0]+r,p[1]);js.arc(p[0],p[1],r,0,7)}js.fill()}
 function pinta(t0){if(!esc)mide();const paso=OP.cuadros,t=t0<=0?0:Math.floor(t0*paso+1e-4)/paso; // a saltos, como dibujo hecho a mano
  let tq=-1;for(const v of toques.values())tq=Math.max(tq,v);
  const viv=Math.max(1-Math.max(0,(t-FINL-.35)/.6),tq>=0?1-Math.max(0,(t-tq-.8)/.5):0,0);
  gl.uniform1f(un.t,t);gl.uniform1f(un.vivo,viv);gl.uniform1f(un.cua,Math.floor(t*12)%97);
  const K=new Float32Array(128);C.forEach((c,i)=>K.set([c.t,c.d,toques.get(i)||0,1],i*4));for(let i=C.length;i<32;i++)K.set([1e6,1,0,0],i*4);gl.uniform4fv(un.K,K);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  if(cm)fichas(t);
  js.setTransform(1,0,0,1,0,0);js.clearRect(0,0,cj.width,cj.height);js.setTransform(esc*dpr,0,0,esc*dpr,X0*dpr,Y0*dpr);
  // el segundo color corre pegado detrás del primero
  js.fillStyle=OP.colores[1];for(const s of SAL)chorro({...s,t:s.t+.035,w:s.w*.8,p:s.p.map((p,i)=>[p[0]+(i%3?14:0),p[1]+(i%3?10:0)])},t);js.fillStyle=OP.colores[0];for(const s of SAL)chorro(s,t);
  for(const g of GO){const e=t-g.t;if(e<=0||e>=g.d)continue;const k=e/g.d;js.fillStyle=OP.colores[g.c];js.beginPath();js.ellipse(g.x+g.vx*e,g.y+g.vy*e+520*e*e,g.r*(1-k*k)*1.15,g.r*(1-k*k),Math.atan2(g.vy+1040*e,g.vx),0,7);js.fill()}
  const o=Math.min(1,Math.max(0,(t0-FIN+.1)/.9));cs.style.opacity=o*o*(3-2*o)}
 return{FIN,vuelve:OP.mos?Math.max(...FI.map(f=>OP.mos.entero?C[f.l].d+1.3:f.sale+GIRA)):0,pinta,mide,quita,sombra:()=>+cs.style.opacity,olvida(){toques.clear()},toca(i,t){toques.set(i,t)},
  letra(X,Y){const r=cg.getBoundingClientRect(),x=(X-r.left)/r.width*W,y=(Y-r.top)/r.height*H;let m=60,l=-1;C.forEach((c,i)=>{const[a,b,w,h]=c.x,dx=Math.max(a-x,0,x-a-w),dy=Math.max(b-y,0,y-b-h),d=Math.hypot(dx,dy)+Math.abs(x-a-w/2)*.01;if(d<m){m=d;l=i}});return l}}
};

const TOURS={"r1":{"w":1760,"h":576,"c":[{"e":[68,81],"s":[234,368],"g":592.1,"gs":449.9,"x":[52,53,198,471]},{"e":[287,208],"s":[424,468],"g":510.6,"gs":461.9,"x":[265,161,173,333]},{"e":[471,167],"s":[583,205],"g":361.9,"gs":166.1,"x":[456,152,141,309]},{"e":[629,222],"s":[739,257],"g":327.2,"gs":161.2,"x":[614,206,139,281]},{"e":[792,217],"s":[812,439],"g":321.1,"gs":273.0,"x":[772,201,54,277]},{"e":[779,122],"s":[819,133],"g":81.9,"gs":54.7,"x":[765,102,65,64]},{"e":[986,117],"s":[1128,340],"g":797.5,"gs":682.5,"x":[939,54,204,447]},{"e":[1194,252],"s":[1303,326],"g":327.2,"gs":208.9,"x":[1162,210,155,256]},{"e":[1186,105],"s":[1261,165],"g":149.9,"gs":125.9,"x":[1176,81,95,101]},{"e":[1375,102],"s":[1446,454],"g":527.9,"gs":507.8,"x":[1308,85,153,414]},{"e":[1497,221],"s":[1514,411],"g":287.9,"gs":234.4,"x":[1476,206,52,247]},{"e":[1486,127],"s":[1525,135],"g":81.9,"gs":52.2,"x":[1472,107,65,64]},{"e":[1588,233],"s":[1694,377],"g":397.4,"gs":369.7,"x":[1553,185,155,276]}]},"r1s":{"w":1760,"h":454,"c":[{"e":[97,94],"s":[262,117],"g":607.8,"gs":278.4,"x":[52,52,219,348]},{"e":[298,240],"s":[862,258],"g":1695.4,"gs":1680.8,"x":[275,159,602,184]},{"e":[1006,151],"s":[1156,246],"g":726.3,"gs":660.1,"x":[959,56,207,346]},{"e":[800,110],"s":[820,107],"g":53.0,"gs":31.7,"x":[793,92,34,42]},{"e":[1201,223],"s":[1689,263],"g":1153.2,"gs":1127.2,"x":[1180,73,528,267]},{"e":[1494,111],"s":[1514,103],"g":54.6,"gs":34.6,"x":[1487,92,34,42]},{"e":[1233,119],"s":[1283,147],"g":110.8,"gs":89.3,"x":[1225,110,65,49]}],"alto":62}};
/* Título del tour en la ficha: se pinta al entrar y, al tocar una letra, se vuelve a llenar. Si el móvil no puede, queda el texto de siempre. */
window.TituloTour=(clave,h2,app,dura)=>{const info=TOURS[clave];if(!info||matchMedia('(prefers-reduced-motion:reduce)').matches)return null;
 const caja=document.createElement('div');caja.setAttribute('aria-hidden','true');caja.style.cssText='position:absolute;inset:0;pointer-events:none';h2.closest('.cab').before(caja);h2.style.opacity=0;
 const ALTO=info.alto||80,y=()=>h2.getBoundingClientRect().top-app.getBoundingClientRect().top;let T=null,op,t=0,tq=-9,ult=0,rueda=0,vivo=true;
 const texto=()=>{cancelAnimationFrame(rueda);rueda=0;if(T){T.quita();T=null}h2.style.opacity=1};
 const paso=n=>{rueda=0;if(!T||document.hidden)return;t+=Math.min(.1,(n-ult)/1000)*(tq>=0?2:(T.FIN+.1)/dura);ult=n;T.pinta(t);if(t<T.FIN+1.1||t<tq+1.6)anda()},
  anda=()=>{if(!rueda&&T&&!document.hidden){ult=performance.now();rueda=requestAnimationFrame(paso)}},
  empieza=()=>{if(!T)return;T.olvida();tq=-9;t=-.1;T.pinta(t);anda()},
  resz=()=>{if(T){op.arriba=y();T.mide();T.pinta(t)}},toca=e=>{if(!T||t<T.FIN||e.target.closest('button')||e.clientY>h2.getBoundingClientRect().bottom+8)return;const l=T.letra(e.clientX,e.clientY);if(l>=0){T.toca(l,t);tq=t;anda()}};
 const im=new Image();im.src='m/tour-'+clave+'.webp?v=1';
 im.decode().then(()=>{if(!vivo)return;op={info,mapa:im,lado:18,alto:ALTO,arriba:y(),v:1900,lag:.085,cuadros:60,colores:['#f5287f','#ff7a1f','#ffd45c']};T=TituloLiquido(caja,op);if(!T)return texto();
  caja.addEventListener('webglcontextlost',texto,true);T.mide();empieza()}).catch(texto);
 addEventListener('resize',resz);document.addEventListener('visibilitychange',anda);app.addEventListener('pointerdown',toca);const ps=e=>{if(e.persisted)empieza()};addEventListener('pageshow',ps);
 return{empieza,quita(){vivo=false;texto();caja.remove();removeEventListener('resize',resz);removeEventListener('pageshow',ps);app.removeEventListener('pointerdown',toca)},estado:()=>({t,FIN:T&&T.FIN})}};

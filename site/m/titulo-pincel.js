/* Título «Barcelona» de la portada: un pincel que no se ve lo escribe trazo a trazo y la misma pintura se asienta y se vuelve dorada siguiendo el mismo recorrido.
   Pintura real (Flow, 26 dic 2026) en m/pincel; recorrido calcado por el centro de cada letra de Satisfy. q = [x, y, semiancho, instante 0-1000]. */
window.TituloPintado=(h1,OP)=>{
 const T=OP.trazos,U=1024,caja=h1.offsetParent||h1.parentNode,AN=T.ancho;
 const mk=()=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;pointer-events:none;left:0;top:0';caja.insertBefore(c,caja.firstChild);return c};
 const cg=mk(),cs=mk(),ch=mk();ch.after(cs);cs.after(cg); // ch = halo oscuro (debajo), cg = pintura
 const gl=cg.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:true,preserveDrawingBuffer:!!OP.guarda}),hx=ch.getContext('2d'),sx=cs.getContext('2d');
 if(!gl||!hx){cg.remove();cs.remove();ch.remove();return null}
 // ---- guion: cuándo empieza cada trazo, cuánto dura y cuándo le llega el dorado
 const V=OP.v,tot=T.S.reduce((a,s)=>a+s.L,0);let u0=0,t=0,ant=-1,finL=0;
 const S=T.S.map((s,k)=>{const d=s.d/V,o={...s,u0,u1:0,dur:d};u0+=s.L/tot;o.u1=u0;
  if(OP.cascada){if(s.l!==ant){t=s.l*OP.cascada;ant=s.l}o.t=t;t+=d+.03}
  else{o.t=t;t+=d+(T.S[k+1]&&T.S[k+1].l===s.l?.05:.02)}
  finL=Math.max(finL,o.t+d);return o});
 for(const o of S)o.oro=OP.oro(o,finL);
 const FIN=Math.max(...S.map(o=>o.oro+o.dur*OP.vo))+OP.asienta+.12;
 // ---- mallas
 const vs=`attribute vec4 p;attribute vec4 q;uniform vec4 E;varying vec3 a;varying vec2 g;varying float w;void main(){a=vec3(q.x,q.y,q.z);w=q.w;g=vec2((p.x-E.x)/E.z,(E.y-p.y)/E.w);gl_Position=vec4(g.x*2.-1.,1.-g.y*2.,0,1);}`;
 const fs=`precision highp float;varying vec3 a;varying vec2 g;varying float w;uniform sampler2D P,G;uniform float t,to,D,VO,AS,GR,TP,PA,PX;
 void main(){
  float v=abs(a.y),vt=.5+a.y*.44; // a.x = instante del trazo (0-1), a.y = de lado a lado (-1..1), a.z = color
  float e=(t-a.x*D)/TP; if(e<=0.)discard; // el pincel aún no llegó
  float vello=texture2D(P,vec2(a.z,.3333+(.5+a.y*.34)*.3333)).g-.5;
  vec3 col=texture2D(P,vec2(a.z,(.5+a.y*.4)*.3333)).rgb;
  float s=clamp((to-a.x*D*VO)/AS,0.,1.);                       // cuánto se ha asentado aquí la pintura
  float ancho=mix(PA,1./GR,smoothstep(0.,.9,s));                 // al asentarse se recoge hasta el ancho de la letra
  float vv=a.y/ancho,punta=e<1.?texture2D(P,vec2((1.-e)*.125,.6667+clamp(.5+vv*.46,.02,.98)*.3333)).r:1.;
  float suave=clamp(1.5/(w*PX),.03,.5);                          // borde limpio, de un píxel y medio
  float borde=1.-smoothstep(1.-suave,1.+suave*.4,abs(vv)+vello*.05);
  float n=.36+.34*vello;
  float oro=smoothstep(n-.30,n+.30,s*1.08);                      // el oro avanza por el trazo como pintura que se asienta
  float letra=texture2D(G,g).a;
  float al=mix(borde*punta,letra,smoothstep(.55,1.,oro));
  col=min(col*(1.+vello*.30)+.05*(1.-vv*vv),1.);                 // satinado: solo aclara, nunca ensucia
  vec3 dor=vec3(1.,.831,.361);
  vec3 luz=mix(col,vec3(1.,.95,.74),.80);                        // entre el color y el oro pasa un brillo cálido, nunca un gris
  vec3 c=oro<.5?mix(col,luz,oro*2.):mix(luz,dor*(1.+vello*.16*(1.-s)),oro*2.-1.);
  c+=vec3(.17,.15,.06)*(1.-abs(oro*2.-1.))*(1.-smoothstep(.9,1.,s));
  if(al<.004)discard;gl_FragColor=vec4(min(c,1.)*al,al);}`;
 const sh=(k,x)=>{const o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 const un={};for(const k of['E','P','G','t','to','D','VO','AS','GR','TP','PA','PX'])un[k]=gl.getUniformLocation(pr,k);
 const GR=OP.grueso,dat=[];
 for(const s of S){s.i=dat.length/8;const q=s.q,n=q.length;
  // casquetes: el pincel entra y sale un poco más allá de las puntas
  const dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]},d0=dir(q[0],q[2]),d1=dir(q[n-3],q[n-1]);
  const punta=(p,d,sg)=>[1,.94,.8,.6,.35,.12].map(k=>[p[0]+sg*d[0]*p[2]*k*1.15,p[1]+sg*d[1]*p[2]*k*1.15,p[2]*Math.max(.16,Math.sqrt(1-k*k)),sg<0?0:1000]);
  const Q=[...punta(q[0],d0,-1),...q,...punta(q[n-1],d1,1).reverse()];
  let L=0;const LL=Q.map((p,j)=>j?L+=Math.hypot(p[0]-Q[j-1][0],p[1]-Q[j-1][1]):0);
  Q.forEach((p,j)=>{const d=dir(Q[Math.max(0,j-1)],Q[Math.min(Q.length-1,j+1)]),W=p[2]*GR;
   for(const m of[-1,1])dat.push(p[0]-d[1]*W*m,p[1]+d[0]*W*m,0,0,p[3]/1000,-m,s.u0+(s.u1-s.u0)*LL[j]/L,W)});
  s.n=dat.length/8-s.i}
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dat),gl.STATIC_DRAW);
 [['p',0],['q',16]].forEach(([k,o])=>{const l=gl.getAttribLocation(pr,k);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,o)}});
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const tx=(u,src)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR));gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)};
 tx(0,OP.pincel);gl.uniform1i(un.P,0);gl.uniform1i(un.G,1);
 // ---- salpicaduras: saltan en los giros y al levantar el pincel, hacia donde iba la mano, con el color de la letra. Azar fijo: siempre igual.
 const G=[],SM=78;if(OP.gotas){let r=7;const az=()=>(r=(r*16807)%2147483647)/2147483647;
  const pc=document.createElement('canvas');pc.width=2048;pc.height=1;const px=pc.getContext('2d');px.drawImage(OP.pincel,0,20,2048,24,0,0,2048,1);const cd=px.getImageData(0,0,2048,1).data;
  const vivo=(...c)=>{const M=Math.max(...c),m=Math.min(...c),h=Math.min(255,M*1.12+14);return`rgb(${c.map(v=>Math.round((v-m*.18)/((M-m*.18)||1)*h*.88+30)).join()})`};
  const todos=S.flatMap(s=>s.q),libre=(x,y)=>todos.every(p=>Math.hypot(p[0]-x,p[1]-y)>p[2]*GR+16);
  S.forEach((s,k)=>{const q=s.q,n=q.length,ang=j=>Math.atan2(q[Math.min(n-1,j+1)][1]-q[Math.max(0,j-1)][1],q[Math.min(n-1,j+1)][0]-q[Math.max(0,j-1)][0]);
   const gir=[];for(let j=8;j<n-8;j++){let d=ang(j+4)-ang(j-4);d=Math.atan2(Math.sin(d),Math.cos(d));gir.push([Math.abs(d),j,Math.sign(d)])}
   gir.sort((a,b)=>b[0]-a[0]);const el=[];for(const g of gir){if(g[0]<.5||el.length>1)break;if(el.every(e=>Math.abs(e[1]-g[1])>16))el.push(g)}
   el.push([1,n-1,0]);
   for(const [f,j,sg] of el){const c=Math.round((OP.gotas)*(sg?2.6:3)+az()*1.6);for(let i=0;i<c;i++){
    // en un giro la pintura sale por fuera de la curva; al final, sigue recta
    const a=ang(j)-sg*(.25+az()*.7)+(sg?0:(az()-.5)*1.1),m=az(),u=Math.round((s.u0+(s.u1-s.u0)*j/n)*2047)*4,w=q[j][2]*GR*.7;
    const largo=m>.8,tam=largo?56+az()*34:18+az()*az()*38;
    const D=(largo?70:60)+az()*230*(1.15-tam/140),X=q[j][0]+Math.cos(a)*w,Y=q[j][1]+Math.sin(a)*w;if(!libre(X+Math.cos(a)*D,Y+Math.sin(a)*D))continue;
    G.push({l:s.l,t:s.t+q[j][3]/1000*s.dur+az()*.03,rel:0,x:X,y:Y,a,d:D,k:largo?Math.floor(az()*4):4+Math.floor(az()*4),tam,vive:.16+az()*.22,des:.38+az()*.3,c:vivo(cd[u],cd[u+1],cd[u+2])})}}});
 }
 const tin=new Map(),gota=g=>{const id=g.k+g.c;if(!tin.has(id)){const c=document.createElement('canvas');c.width=160;c.height=96;const x=c.getContext('2d');x.drawImage(OP.gotasImg,g.k*160,0,160,96,0,0,160,96);x.globalCompositeOperation='multiply';x.fillStyle=g.c;x.fillRect(0,0,160,96);x.globalCompositeOperation='screen';x.globalAlpha=.16;x.drawImage(OP.gotasImg,g.k*160,0,160,96,0,0,160,96);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(OP.gotasImg,g.k*160,0,160,96,0,0,160,96);tin.set(id,c)}return tin.get(id)};
 function salpica(t){sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,cs.width,cs.height);const p=dpr*esc;
  const una=(g,e)=>{if(e<=0)return;const v=.13,k=Math.min(1,e/v),s=1-(1-k)**3,f=Math.max(0,(e-v-g.vive)/g.des);if(f>=1)return;
   const X=(g.x+Math.cos(g.a)*g.d*s)*p,Y=-(g.y+Math.sin(g.a)*g.d*s)*p,est=1+.9*(1-s),z=g.tam*p*(.55+.45*s)*(1-.88*f*f);
   sx.setTransform(1,0,0,1,(SM)*dpr+X,SY*dpr+Y);sx.rotate(-g.a);sx.globalAlpha=(1-f**5)*Math.min(1,k*3);sx.drawImage(gota(g),-z*.83*est,-z*.5,z*1.67*est,z)};
  for(const g of G)una(g,t-g.t);
  for(const [l,t1] of toques){const z=S.find(s=>s.l===l).t;for(const g of G)if(g.l===l)una(g,t-t1-(g.t-z))}sx.globalAlpha=1}
 // ---- medidas: el lienzo cae exactamente sobre el h1
 let E,esc,dpr,LJ,SY;
 function mide(){const r=h1.getBoundingClientRect(),b=caja.getBoundingClientRect(),fs=parseFloat(getComputedStyle(h1).fontSize);esc=fs/U;dpr=Math.min(3,devicePixelRatio||1);
  const x=document.createElement('canvas').getContext('2d');x.font=`${fs}px Satisfy`;const m=x.measureText('Barcelona'),x0=r.left-b.left+(r.width-m.width)/2;
  const base=r.top-b.top+(r.height-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2+m.fontBoundingBoxAscent;
  const M=30,ar=fs*.86,ab=fs*.3,w=Math.ceil(m.width+fs*.12)+2*M,h=Math.ceil(ar+ab)+2*M;
  for(const c of[cg,ch]){c.style.left=(x0-M)+'px';c.style.top=(base-ar-M)+'px';c.style.width=w+'px';c.style.height=h+'px';c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
  SY=ar+SM;cs.style.left=(x0-SM)+'px';cs.style.top=(base-ar-SM)+'px';{const W=m.width+2*SM,H2=ar+ab+2*SM;cs.style.width=W+'px';cs.style.height=H2+'px';cs.width=Math.round(W*dpr);cs.height=Math.round(H2*dpr)}
  E=[-M/esc,(ar+M)/esc,w/esc,h/esc];gl.viewport(0,0,cg.width,cg.height);gl.uniform4f(un.E,...E);
  const g=document.createElement('canvas');g.width=cg.width;g.height=cg.height;const y=g.getContext('2d');y.scale(dpr,dpr);y.font=x.font;y.fillStyle='#fff';y.fillText('Barcelona',M,ar+M);tx(1,g);
  // sombra del título: se dibuja una vez y solo aparece cuando ya está todo pintado
  LJ=1;ch.width=Math.round(w*dpr);ch.height=Math.round(h*dpr);hx.font=`${fs*dpr}px Satisfy`;const far=20000;
  for(const [dy,bl,co] of[[0,22,'rgba(0,50,80,.75)'],[2,4,'rgba(60,25,0,.7)'],[0,3,'rgba(60,25,0,.9)']]){hx.shadowColor=co;hx.shadowBlur=bl*dpr;hx.shadowOffsetX=far;hx.shadowOffsetY=dy*dpr;hx.fillStyle='#000';hx.fillText('Barcelona',M*dpr-far,(ar+M)*dpr)}}
 const toques=new Map();
 const dib=(s,a,o)=>{gl.uniform1f(un.t,a);gl.uniform1f(un.to,o);gl.uniform1f(un.D,s.dur);gl.drawArrays(gl.TRIANGLE_STRIP,s.i,s.n)};
 function pinta(t){if(!E)mide();
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(un.GR,GR);gl.uniform1f(un.PA,OP.pintura/GR);gl.uniform1f(un.PX,esc*dpr);gl.uniform1f(un.TP,OP.punta);gl.uniform1f(un.AS,OP.asienta);gl.uniform1f(un.VO,OP.vo);
  S.forEach((s,k)=>{const l=t-s.t;if(l<=0)return;dib(s,l+OP.punta*.35,t-s.oro);});
  // letras que se han tocado: se repintan encima del dorado y vuelven a asentarse
  for(const [l,t1] of toques){const g=S.filter(s=>s.l===l),z=g[0].t;for(const s of g){const e=t-t1-(s.t-z);if(e>0)dib(s,e+OP.punta*.35,e-.55)}}
  if(G.length)salpica(t);
  const o=Math.min(1,Math.max(0,(t-FIN+.1)/1.3));ch.style.opacity=o*o*(3-2*o)}
 return{FIN,S,sombra:()=>+ch.style.opacity,mide,pinta,toca(l,t){toques.set(l,t)},olvida(){toques.clear()},letra(X,Y){const r=cg.getBoundingClientRect(),x=(X-r.left)/r.width*E[2]+E[0],y=E[1]-(Y-r.top)/r.height*E[3];let m=170,l=-1;for(const s of S)for(const q of s.q){const d=Math.hypot(q[0]-x,q[1]-y);if(d<m){m=d;l=s.l}}return l},cg,ch,quita(){cg.remove();cs.remove();ch.remove()}};
};

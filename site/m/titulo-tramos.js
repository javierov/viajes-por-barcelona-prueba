/* Título «Barcelona»: unos tramos de color corren por el recorrido de cada letra y el dorado los persigue. Plano y nítido, recortado siempre a la letra.
   Referencia de Javier (26 dic): youtube.com/shorts/fit7o2MbCJs. q = [x, y, semiancho, instante 0-1000]. La sombra solo aparece al terminar. */
window.TituloTramos=(h1,OP)=>{
 const T=OP.trazos,U=1024,caja=h1.offsetParent||h1.parentNode,GR=1.5;
 const mk=()=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;pointer-events:none;left:0;top:0';caja.insertBefore(c,caja.firstChild);return c};
 const cg=mk(),ch=mk();ch.after(cg);const gl=cg.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:true,preserveDrawingBuffer:!!OP.guarda}),hx=ch.getContext('2d');
 if(!gl||!hx){cg.remove();ch.remove();return null}
 const N=OP.colores.length,V=OP.v,tot=T.S.reduce((a,s)=>a+s.L,0);let t=0,u0=0;
 const S=T.S.map((s,k)=>{const d=s.d/V,o={...s,t,dur:d,u0,u1:0};u0+=s.L/tot;o.u1=u0;t+=d+.012;return o});
 const cola=N*OP.tramo+OP.hueco,REC=t+cola+.02; // recorrido total, con los tramos de color ya salidos
 // ritmo: arranca vivo y aterriza suave
 const FIN=OP.dura,k=OP.freno,ritmo=x=>x<=0?0:x>=FIN?REC:REC*((1-k)*x/FIN+k*(1-(1-x/FIN)**2.4));
 const vs=`precision highp float;attribute vec4 p;attribute vec4 q;uniform vec4 E;varying vec3 a;varying vec2 g;varying float w;varying float z;void main(){a=q.xyz;w=q.w;z=p.z;g=vec2((p.x-E.x)/E.z,(E.y-p.y)/E.w);gl_Position=vec4(g.x*2.-1.,1.-g.y*2.,0,1);}`;
 const fs=`precision highp float;varying vec3 a;varying vec2 g;varying float w;varying float z;uniform sampler2D G,O;uniform float t,D,TR,HU,PX,VAR,K,IMP,LIN,RD;uniform vec4 E;uniform vec3 C[6];
 vec3 col(float i){vec3 c=C[0];for(int k=0;k<6;k++)if(float(k)==i)c=C[k];return c;}
 vec3 rueda(float x){x=clamp(x,0.,1.)*5.;return mix(col(floor(x)),col(min(5.,floor(x)+1.)),smoothstep(0.,1.,fract(x)));}
 void main(){
  vec2 u=vec2((E.x+g.x*E.z+100.)/4096.,(900.-(E.y-g.y*E.w))/1200.);vec4 q4=texture2D(O,u);vec2 o=IMP>.5?q4.ba:q4.rg;
  float v=abs(a.y)*w/max(z,1.),red=1.-sqrt(max(0.,1.-min(v,1.)*min(v,1.)));
  if(LIN>.5){float e=t-a.x*D,k=e/.20;if(k<0.||k>1.)discard;float gr=sin(k*3.1416);float al=(1.-smoothstep(gr*.8,gr,abs(a.y)))*.95*sin(clamp(a.z,0.,1.)*3.1416);gl_FragColor=vec4(vec3(al),al);return;}
  float at=a.x;if(v>1.){if(abs(o.r*255.-K)>.5)discard;at=o.g;red=1.;}
  float e=t-at*D-red*RD;if(e<0.)discard;                  // punta redondeada; aún no ha pasado por aquí
  float n=${N}.,b=.0022,fin=n*TR+HU,cual=IMP>.5?texture2D(G,g).g:texture2D(G,g).r;float letra=cual;
  if(e<n*TR){float i=floor(e/TR);vec3 c=VAR>.5?rueda(a.z):mix(col(i),col(min(i+1.,n-1.)),smoothstep(TR-b,TR,e-i*TR));
   float al=letra*smoothstep(0.,b,e)*(1.-smoothstep(n*TR-b,n*TR,e));gl_FragColor=vec4(c*al,al);}
  else{float al=letra*smoothstep(0.,b,e-fin);gl_FragColor=vec4(vec3(1.,.831,.361)*al,al);}
 }`;
 const sh=(k,x)=>{const o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 const un={};for(const k of['E','G','t','D','TR','HU','PX','VAR','C','O','K','IMP','LIN','RD'])un[k]=gl.getUniformLocation(pr,k);
 const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),pal=[...(OP.rueda||OP.colores)];while(pal.length<6)pal.push(pal.at(-1));gl.uniform3fv(un.C,pal.flatMap(hex));gl.uniform1f(un.VAR,OP.rueda?1:0);gl.uniform1f(un.TR,OP.tramo);gl.uniform1f(un.RD,OP.redondo||0);gl.uniform1f(un.HU,OP.hueco);
 const dat=[];
 for(const s of S){s.i=dat.length/8;const q=s.q,n=q.length,dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]},d0=dir(q[0],q[2]),d1=dir(q[n-3],q[n-1]);
  const sp=1000/s.L; // las puntas también tienen su instante, para que el corte entre y salga limpio
  const ex=(p,d,sg)=>[1.3,.7].map(k=>[p[0]+sg*d[0]*p[2]*k,p[1]+sg*d[1]*p[2]*k,p[2],sg<0?0:1000+p[2]*k*sp*.6,p[4]]);
  const Q=[...ex(q[0],d0,-1),...q,...ex(q[n-1],d1,1).reverse()];let L=0;const LL=Q.map((p,j)=>j?L+=Math.hypot(p[0]-Q[j-1][0],p[1]-Q[j-1][1]):0);
  Q.forEach((p,j)=>{const d=dir(Q[Math.max(0,j-1)],Q[Math.min(Q.length-1,j+1)]),W=p[2]*GR;for(const m of[-1,1])dat.push(p[0]-d[1]*W*m,p[1]+d[0]*W*m,p[4],0,p[3]/1000,-m,s.u0+(s.u1-s.u0)*LL[j]/L,W)});s.n=dat.length/8-s.i}
 // líneas de velocidad: finas, por fuera de las curvas, solo mientras pasa el color
 const LI=[];if(OP.lineas){const tod=S.flatMap(s=>s.q),lib=(x,y)=>tod.every(p=>Math.hypot(p[0]-x,p[1]-y)>p[4]+16);
  for(const [k,a0,a1,sep] of OP.lineas){const s=S[k],q=s.q,i0=Math.round(a0*(q.length-1)),i1=Math.round(a1*(q.length-1));
   for(const m of[1,-1]){const P=[];for(let j=i0;j<=i1;j++){const p=q[j],A=q[Math.max(0,j-2)],B=q[Math.min(q.length-1,j+2)],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/l*m,ny=(B[0]-A[0])/l*m,d=p[4]+sep;P.push([p[0]+nx*d,p[1]+ny*d,p[3]/1000,nx,ny])}
    if(P.filter(p=>lib(p[0],p[1])).length<P.length*.92)continue;const i=dat.length/8;P.forEach((p,j)=>{for(const r of[1,-1])dat.push(p[0]+p[3]*7*r,p[1]+p[4]*7*r,7,0,p[2],r,j/(P.length-1),7)});LI.push({s,i,n:dat.length/8-i});break}}}
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dat),gl.STATIC_DRAW);
 [['p',0],['q',16]].forEach(([k,o])=>{const l=gl.getAttribLocation(pr,k);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,o)}});
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const tex=gl.createTexture();gl.uniform1i(un.G,0);gl.uniform1i(un.O,1);
 {const w=1024,h=300,m=new Float32Array(w*h*2).fill(9),o=new Uint8Array(w*h*4).fill(255);
  S.forEach((s,k)=>s.q.forEach(p=>{const cx=(p[0]+100)/4,cy=(900-p[1])/4,R=p[2]*1.55/4;for(let y=Math.max(0,cy-R|0);y<=Math.min(h-1,cy+R);y++)for(let x=Math.max(0,cx-R|0);x<=Math.min(w-1,cx+R);x++){const d=Math.hypot(x+.5-cx,y+.5-cy)*4/Math.max(8,p[4]),i=y*w+x,c=s.l%2,e=i*2+c;if(d<m[e]){m[e]=d;o[i*4+c*2]=k;o[i*4+c*2+1]=Math.round(p[3]*.255)}}}));
  const x=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,x);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,o);gl.activeTexture(gl.TEXTURE0)}
 let E,esc,dpr;
 function mide(){const r=h1.getBoundingClientRect(),b=caja.getBoundingClientRect(),fs=parseFloat(getComputedStyle(h1).fontSize);esc=fs/U;dpr=Math.min(3,devicePixelRatio||1);
  const x=document.createElement('canvas').getContext('2d');x.font=`${fs}px Satisfy`;const m=x.measureText('Barcelona'),x0=r.left-b.left+(r.width-m.width)/2,base=r.top-b.top+(r.height-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2+m.fontBoundingBoxAscent;
  const M=30,ar=fs*.86,ab=fs*.3,w=Math.ceil(m.width+fs*.12)+2*M,h=Math.ceil(ar+ab)+2*M;
  for(const c of[cg,ch]){c.style.left=(x0-M)+'px';c.style.top=(base-ar-M)+'px';c.style.width=w+'px';c.style.height=h+'px';c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
  E=[-M/esc,(ar+M)/esc,w/esc,h/esc];gl.viewport(0,0,cg.width,cg.height);gl.uniform4f(un.E,...E);
  const g=document.createElement('canvas');g.width=cg.width;g.height=cg.height;const y=g.getContext('2d');y.scale(dpr,dpr);y.font=x.font;y.globalCompositeOperation='lighter';y.fillStyle='#000';y.fillRect(0,0,w,h);[...'Barcelona'].forEach((c,i)=>{y.fillStyle=i%2?'#0f0':'#f00';y.fillText(c,M+x.measureText('Barcelona'.slice(0,i+1)).width-x.measureText(c).width,ar+M)});
  gl.bindTexture(gl.TEXTURE_2D,tex);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g);
  hx.font=`${fs*dpr}px Satisfy`;const far=20000;for(const [dy,bl,co] of[[0,22,'rgba(0,50,80,.75)'],[2,4,'rgba(60,25,0,.7)'],[0,3,'rgba(60,25,0,.9)']]){hx.shadowColor=co;hx.shadowBlur=bl*dpr;hx.shadowOffsetX=far;hx.shadowOffsetY=dy*dpr;hx.fillStyle='#000';hx.fillText('Barcelona',M*dpr-far,(ar+M)*dpr)}}
 const toques=new Map(),dib=(s,x)=>{if(x<=0)return;gl.uniform1f(un.t,x);gl.uniform1f(un.D,s.dur);gl.uniform1f(un.K,S.indexOf(s));gl.uniform1f(un.IMP,s.l%2);gl.drawArrays(gl.TRIANGLE_STRIP,s.i,s.n)};
 function pinta(x){if(!E)mide();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const R=ritmo(x);for(const s of S)dib(s,R-s.t);
  if(LI.length){gl.uniform1f(un.LIN,1);for(const o of LI){const e=R-o.s.t;if(e>0&&e<o.s.dur+.3){gl.uniform1f(un.t,e);gl.uniform1f(un.D,o.s.dur);gl.drawArrays(gl.TRIANGLE_STRIP,o.i,o.n)}}gl.uniform1f(un.LIN,0)}
  for(const [l,t1] of toques){const g=S.filter(s=>s.l===l),z=g[0].t;for(const s of g)dib(s,(x-t1)*.8-(s.t-z))}
  const o=Math.min(1,Math.max(0,(x-FIN+.15)/1.1));ch.style.opacity=o*o*(3-2*o)}
 return{FIN,S,mide,pinta,cg,ch,sombra:()=>+ch.style.opacity,toca(l,t){toques.set(l,t)},olvida(){toques.clear()},quita(){cg.remove();ch.remove()},
  letra(X,Y){const r=cg.getBoundingClientRect(),x=(X-r.left)/r.width*E[2]+E[0],y=E[1]-(Y-r.top)/r.height*E[3];let m=170,l=-1;for(const s of S)for(const q of s.q){const d=Math.hypot(q[0]-x,q[1]-y);if(d<m){m=d;l=s.l}}return l}};
};

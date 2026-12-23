/* eslint-disable */
// @ts-nocheck
// The home page film. One WebGL canvas, eight scenes and one line of light, driven by scroll.
// mountFilm(root, email) starts it and returns a function that stops it completely.
import { FS, FIN } from "./shaders";

export function mountFilm(root, email) {
const life=new AbortController(),on=(o,k,f,x={})=>o.addEventListener(k,f,{...x,signal:life.signal});let dead=false;
const $=i=>root.querySelector('#'+i),cv=document.createElement('canvas');cv.id='gl';cv.setAttribute('aria-hidden','true');root.prepend(cv);
const gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});
const coarse=matchMedia('(pointer:coarse)').matches,LEN=[1.35,.95,.85,.95,1.1,1,.85,.9],CUM=LEN.reduce((a,l)=>[...a,a[a.length-1]+l],[0]),TOT=CUM[LEN.length],rawAt=u=>{u*=TOT;let i=0;while(i<LEN.length-1&&u>CUM[i+1])i++;return i+Math.min(1,(u-CUM[i])/LEN[i])},posAt=n=>{const i=Math.min(LEN.length-1,Math.floor(n));return(CUM[i]+(n-i)*LEN[i])/TOT},calm=matchMedia('(prefers-reduced-motion:reduce)').matches,acts=[...root.querySelectorAll('.act')],N=acts.length;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let raf=0,sq=0,held=0,raw=0,W,H,q=1,cur=0,mx=0,my=0,tx=0,ty=0,seen=-1e9,nk=0,nkT=0,ans=0,ansT=0,ansAt=0,t=0,last=0;
const U={},tex=[];
const mk=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const V={},FB=[];let main,fin;
if(gl){fin=gl.createProgram();gl.attachShader(fin,mk(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));gl.attachShader(fin,mk(gl.FRAGMENT_SHADER,FIN));gl.linkProgram(fin);gl.useProgram(fin);for(const k of 'A B C R D MODE T FOC LB'.split(' '))V[k]=gl.getUniformLocation(fin,k);gl.uniform1i(V.A,0);gl.uniform1i(V.B,1);gl.uniform1i(V.C,2);
  for(let i=0;i<4;i++)FB[i]={t:gl.createTexture(),f:gl.createFramebuffer()}}
// the big shader is prepared in the background so the page never freezes while it loads
let ready=0;if(gl){const px=gl.getExtension('KHR_parallel_shader_compile'),p=main=gl.createProgram(),raw0=(k,t)=>{const o=gl.createShader(k);gl.shaderSource(o,t);gl.compileShader(o);gl.attachShader(p,o);return o};
  raw0(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}');const fo=raw0(gl.FRAGMENT_SHADER,FS);gl.linkProgram(p);
  const wait=()=>{if(px&&!gl.getProgramParameter(p,px.COMPLETION_STATUS_KHR))return dead?0:setTimeout(wait,40);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.error(gl.getShaderInfoLog(fo)||gl.getProgramInfoLog(p));return flat()}
    gl.useProgram(p);for(const k of 'SQ NM PK R XY M T S PH DAWN TRACE NAKED P ANS ANT DIM SX I RC FE LN BE BX BA AR A K'.split(' '))U[k]=gl.getUniformLocation(p,k);gl.uniform1i(U.A,0);gl.uniform1i(U.K,1);ready=performance.now()};setTimeout(wait,0)}
const blank=()=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));return x};
async function load(name){const x=blank();fetch('/film/'+name+'.webp').then(r=>r.blob()).then(b=>createImageBitmap(b)).then(b=>{gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.generateMipmap(gl.TEXTURE_2D);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)}).catch(e=>console.error(name,e));return x}
if(gl)(async()=>{const nul=blank();for(const[i,a,k]of[[2,'tedx','tedx-m'],[3,'prism'],[4,'ladakh','ladakh-m'],[7,'origin'],[5,'planet-a','planet-b'],[8,'stage','stage-m']])tex[i]=[await load(a),k?await load(k):nul];tex[6]=[nul,nul];tex[0]=tex[1]=[nameT=blank(),nul];named()})();

function size(){W=innerWidth;H=innerHeight;if(!gl)return;const d=Math.min(1.5,devicePixelRatio||1)*q;cv.width=Math.round(W*d);cv.height=Math.round(H*d);
  // full frame, two for the glow, one for the streak; the small ones have a fixed height so the glow looks the same at any sharpness
  const sh=W<761?300:270,sw=Math.round(sh*W/H);[[cv.width,cv.height],[sw,sh],[sw,sh],[sw>>1,sh>>1]].forEach(([w,h],i)=>{const o=FB[i];o.w=w;o.h=h;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0)})}
const pass=(m,src,dst,dx,dy)=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);const w=dst?dst.w:cv.width,h=dst?dst.h:cv.height;gl.viewport(0,0,w,h);gl.uniform1i(V.MODE,m);gl.uniform2f(V.R,w,h);gl.uniform2f(V.D,dx,dy);gl.drawArrays(gl.TRIANGLES,0,3)};
on(window,'resize',size);size();
on(window,'pointermove',e=>{tx=e.clientX/W*2-1;ty=1-e.clientY/H*2;seen=performance.now()},{passive:true});

// photographs: focus x, aspect, light line [y, slope, bright spot x] in image space
const ORD=[0,1,7,2,4,3,5,6];let pk=0,pkT=0,swap=0;
const AR16=1672/941,PL=[{ar:AR16,fx:.716,line:[.552,0,.716]},,{ar:1500/1350,fx:.31,line:[.088,-.03,.45]},{ar:AR16,fx:.71,line:[.485,.0,.606]},{ar:974/1214,fx:.5,line:[.47,0,.56]},,{ar:16/9,fx:.5,line:[.42,0,.5]},{ar:4/3,fx:.5,line:[.5,0,.5]},{ar:1385/776,fx:.51,line:[.34,0,.51]}];
function rect(i,p){if(i===6)PL[6].fx=glassX(sq);const s=PL[i],asp=W/H,nar=W<761;let w,h,x,y;
  if(nar){h=i===2?.74:i===8?.70:i===4?1.03:.62;w=h*s.ar;x=-s.fx*w;y=i===4?.515:.5}
  else if(i===8){h=1.13;w=h*s.ar;x=asp*.15-s.fx*w;y=.525}
  else if(i===4){w=asp*mix(.86,1.04,sm(0,1,ansT));h=w/s.ar;x=-w/2;y=mix(.475+p*.09-my*.018,.225,sm(0,1,ansT))*h;y=Math.max(.505,y)}
  else if(i===2){h=1.42;w=h*s.ar;x=asp/2-w+.38;y=.535}
  else if(i===6){w=Math.max(asp,s.ar);h=w/s.ar;x=Math.max(-asp/2-(w-asp),-w*.5);y=h-.5}
  else{w=Math.max(asp,s.ar);h=w/s.ar;x=-w/2;y=i===3?.5+(h-1)*.28:i===0?-.03+.552*h:Math.min(.5+(h-1)*.62,h-.5)}
  if(i&&i!==3){x+=(Math.sin(t*.31+i)*.6+Math.sin(t*.73+i*2)*.4)*.0045;y+=(Math.sin(t*.27+i*3)*.6+Math.sin(t*.61+i)*.4)*.0035}
  const z=i===6?1.02:1.035+p*.05,cx=x+s.fx*w,cy=y-s.line[0]*h;return{x:cx-(cx-x)*z,y:cy+(y-cy)*z,w:w*z,h:h*z,fe:nar?(i===4?[0,.02,0,0]:[0,.34,0,0]):i===4?[.13*(1-ansT),0,.10*(1-ansT),0]:i===8?[.22,0,.12,0]:i===2?[.13,0,.0,.0]:[0,0,0,0]}}
const hole=()=>{const asp=W/H,nar=W<761;return{x:0,y:nar?.17:.165+Math.max(0,640-H)*.0002,S:nar?Math.max(18.5,10.5/asp):20*Math.max(1,640/H)}};
const orb=()=>W<761?{x:0,y:.2,r:.105}:{x:-W/H*.225,y:0,r:Math.min(.195,W/H*.09)};
const pic=()=>W<761?{x:0,y:.19,s:.165}:{x:-W/H*.20,y:-.005,s:Math.min(.33,W/H*.16)};
function line(i,p){if(i===7){const q=pic();return[q.y,0,q.x]}if(i===1){const b=hole();return[b.y,0,b.x]}if(i===5){const o=orb();return[o.y+.342*o.x,-.342,o.x]}if(i===3){const r=rect(3,p),z=prism(),X=r.x+z.E[0]/AR16*r.w,Y=r.y-z.E[1]*r.h,k=-(z.E[1]-z.S[1])/(z.E[0]-z.S[0]);return[Y-k*X,k,X]}const r=rect(i,p),l=PL[i].line,k=l[1]*r.h/r.w*-1;const X=r.x+l[2]*r.w;return[r.y-l[0]*r.h-k*0-(k*X)*0,0,X]}
const refr=(d,n,r)=>{const c=-(d[0]*n[0]+d[1]*n[1]),k=1-r*r*(1-c*c);if(k<0)return null;const s=r*c-Math.sqrt(k);return[r*d[0]+s*n[0],r*d[1]+s*n[1]]};
let beam=0;
function prism(){const idle=performance.now()-seen>3500,m=idle?Math.sin(t*.45)*.5:coarse?tx:ty;beam=mix(beam,m,.045);
  const A=[.705*AR16,.145],B=[.535*AR16,.715],C=[.89*AR16,.745],E=[.606*AR16,.477];
  const u=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]},f1=u(A,B),f2=u(A,C),n1=[-f1[1],f1[0]],o1=n1[0]<0?n1:[-n1[0],-n1[1]],n2=[-f2[1],f2[0]],i2=n2[0]<0?n2:[-n2[0],-n2[1]];
  const inc=mix(62,39,(-beam+1)/2)*Math.PI/180,b=Math.atan2(-o1[1],-o1[0]),d=[Math.cos(b-inc),Math.sin(b-inc)];
  const go=nn=>{const r=refr(d,o1,1/nn),den=r[0]*f2[1]-r[1]*f2[0],s=((A[0]-E[0])*f2[1]-(A[1]-E[1])*f2[0])/den,X=[E[0]+r[0]*s,E[1]+r[1]*s],o=refr(r,i2,nn);return[X,o?Math.atan2(o[1],o[0]):1.2]};
  const a=go(1.425),z=go(1.56),mid=go(1.49);return{E,S:[E[0]-d[0],E[1]-d[1]],X:mid[0],a0:a[1],a1:z[1]}}

// the last scene is a rendered camera move, from the surface of a glass of chai to the horizon.
// Frames are fetched small-to-smooth, decoded only when needed and kept in a handful of textures.
const glassX=v=>{const k=[0,.2,.52,.73,1],g=[.5,.44,.63,.735,.742];let i=0;while(i<3&&v>k[i+1])i++;return mix(g[i],g[i+1],sm(k[i],k[i+1],v))};
const small=coarse||innerWidth<761,SN=small?48:96,SURL=i=>`/film/${small?'chai-s':'chai'}/${String(i+1).padStart(3,'0')}.webp`,blobs=[],slots=new Map();let seqOn=0,seqGot=0;
function seqLoad(){if(seqOn||!gl)return;seqOn=1;const order=[SN-1,0];for(const st of[8,4,2,1])for(let i=0;i<SN;i+=st)if(!order.includes(i))order.push(i);let k=0;
  const next=async()=>{while(k<order.length&&!dead){const i=order[k++];for(let tries=0;tries<3&&!blobs[i];tries++)try{const r=await fetch(SURL(i));if(r.ok)blobs[i]=await r.blob()}catch(_){await new Promise(f=>setTimeout(f,600))}seqGot++;if(i===0||i===SN-1)want(i)}};for(let i=0;i<5;i++)next()}
function want(i){if(i<0||i>=SN||!blobs[i]||slots.has(i))return;const o={t:null,u:performance.now()};slots.set(i,o);createImageBitmap(blobs[i]).then(b=>{if(dead)return;o.t=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);b.close();
    if(slots.size>20){let old=-1,t0=1e15;for(const[k,v]of slots)if(v.t&&k&&k!==SN-1&&v.u<t0){t0=v.u;old=k}if(old>=0){gl.deleteTexture(slots.get(old).t);slots.delete(old)}}}).catch(()=>slots.delete(i))}
const nearest=f=>{let b=-1,bd=1e9;for(const[k,v]of slots)if(v.t){const d=Math.abs(k-f);if(d<bd){bd=d;b=k}}return b};
// returns the two frames around f and how far between them we are
function seqAt(f){const a=Math.floor(f);for(let d=0;d<12;d++)want(Math.min(SN-1,a+d));if(sq>=1)want(SN-1);let i=slots.get(a)?.t?a:nearest(f),j=slots.get(a+1)?.t?a+1:i;if(i<0)return null;if(j===i||i!==a)j=i;for(const q of[i,j])slots.get(q).u=performance.now();return[slots.get(i).t,slots.get(j).t,j===i?0:f-a]}
const Q=coarse?[.85,.7]:[1,1];q=Q[0];size();let grp=0;
// the name is drawn once into a texture, with its bar on a known row, and lit in the shader
let nameT,nmA=0,nmBar=.3,bornAt=-1;
async function named(){try{await document.fonts.load('200px Dev','क्षितिज')}catch(_){}
  const c=document.createElement('canvas'),x=c.getContext('2d'),fs=720;x.font=fs+'px Dev';const a=x.measureText('क्षितिज'),bar=x.measureText('क').actualBoundingBoxAscent,pad=90,up=a.actualBoundingBoxAscent+pad;
  const iw=a.actualBoundingBoxLeft+a.actualBoundingBoxRight;c.width=Math.ceil(iw+pad*2);c.height=Math.ceil(up+a.actualBoundingBoxDescent+pad);x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.font=fs+'px Dev';x.fillText('क्षितिज',pad+a.actualBoundingBoxLeft,up);
  nmA=c.height/c.width;nmBar=(up-bar+fs*.018)/c.height;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,nameT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);bornAt=performance.now()}

// Still pictures of each scene. They stand in when the graphics are slow to start, too slow to
// run, or missing, so the page is never just words on black.
const nr=W<761?'-m':'',FALL=['/film/sunrise'+nr+'.webp','/film/hole'+nr+'.webp','/film/origin.webp','/film/tedx.webp','/film/ladakh.webp','/film/prism.webp','/film/planet-a.webp','/film/chai/096.webp'];let fell=-1,off=0,wait1=0,crawl=0;const still=document.createElement('div');still.className='still';root.prepend(still);
const paint=()=>{const i=Math.min(FALL.length-1,Math.round(cur));if(i===fell)return;fell=i;still.classList.toggle('full',i<2);still.style.backgroundImage=(i<2?'':W<761?'linear-gradient(rgba(5,4,3,.5),transparent 16%,transparent 30%,rgba(5,4,3,.92) 68%),':i===3||i===4?'linear-gradient(rgba(5,4,3,.6),transparent 20%,transparent 40%,rgba(5,4,3,.88)),':`linear-gradient(${i===2||i===6?270:90}deg,rgba(5,4,3,.94) 24%,transparent 72%),`)+`url(${FALL[i]})`;still.style.backgroundPosition=i===3?'17% 6%':i===5&&W<761?'78% 50%':'center'};
const flat=()=>{if(off)return;off=1;cv.style.opacity=0;root.classList.add('flat')};
if(!gl)flat();on(cv,'webglcontextlost',flat);
const early=setTimeout(()=>{if(!ready&&!dead){wait1=1;cv.style.opacity=0;paint()}},700);

const moons=[...root.querySelectorAll('.moon')];let slow=0;
function frame(now){
  const gap=now-last,dt=Math.min(60,gap);last=now;if(!calm)t+=dt/1000;else t=20;
  const max=$('track').offsetHeight-H,goal=rawAt(cl(scrollY/max));raw=calm?goal:raw+(goal-raw)*(1-Math.exp(-dt/170));cur=raw<4?raw:raw<5?4:raw-1;root.classList.toggle('on',raw>.4);night(raw>4.42&&raw<5.7||raw>=5.7&&ans);
  const e=calm?1:1-Math.exp(-dt/260);mx=mix(mx,tx,e);my=mix(my,ty,e);nkT=mix(nkT,nk,calm?1:.03);pkT=mix(pkT,pk,calm?1:.06);ansT=mix(ansT,ans,calm?1:.022);
  if(raw>2.5&&!off)seqLoad();{const play=cur>6.5&&(seqGot>SN/6||off);const nx=cl(sq+Math.min(gap,220)/4300),nf=slots.get(Math.min(SN-1,Math.floor(nx*(SN-1))+1));if(play&&!off&&!nf?.t&&held<500)held+=gap;else held=0;sq=calm?1:cur<=6.44?0:play&&!held?nx:sq}
  let dip=1;if(swap>0){const a=swap;swap=Math.max(0,swap-dt/900);if(a>=.5&&swap<.5)ORD[3]=ORD[3]===8?2:8;dip=Math.pow(Math.abs(swap*2-1),1.4)}
  // which scene, and where in its cut
  const i0=Math.min(N-2,Math.floor(cur)),f=cur-i0,k=cl((f-.32)/.36);let I=f<.5?i0:i0+1,open=2.4,glow=0,L;
  const pr=j=>cl(cur-j,-.5,.5);
  if(i0===0)I=f<.34?0:1;
  else{open=k<.5?mix(2.4,0,Math.pow(sm(0,.44,k),.55)):mix(0,2.4,Math.pow(sm(.56,1,k),1.8));glow=sm(.12,.42,k)*(1-sm(.58,.9,k))}
  const la=line(ORD[i0],.5),lb=line(ORD[i0+1],-.5),lk=sm(.36,.64,k);
  L=i0===0?[0,0,0]:k<=0?line(ORD[i0],pr(i0)):k>=1?line(ORD[i0+1],pr(i0+1)):[mix(la[0],lb[0],lk),mix(la[1],lb[1],lk),mix(la[2],lb[2],lk)];
  if(!off&&ready&&tex[8]){
    if(wait1===1&&nmA){wait1=2;bornAt=ready=now-4000;cv.style.opacity=1}
    const ii=ORD[I],p=pr(I),r=PL[ii]?rect(ii,p):rect(0,0);
    let sqm=0;if(ii===6){const v=seqAt(sq*(SN-1));if(v)tex[6]=[v[0],v[1]],sqm=v[2]}
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[ii][0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[ii][1]);
    let S=1,X=0,Y=0,ph=0,dw=0,trc=0,sx=0;
    if(ii<2){const b=hole(),z=sm(.10,.98,cur);S=.05*Math.pow(b.S/.05,z);const y0=W<761?.13:.125+Math.max(0,640-H)*.0003,yl=mix(y0,b.y+2.598/b.S,sm(0,1,z)),xl=mix(0,b.x,z*z);X=-S*xl;Y=2.598-S*yl;sx=.02*sm(0,1,z);
      ph=1-sm(.16,.34,cur);trc=sm(.52,.80,z);dw=1-sm(.50,.86,z);const nw=W<761?W/H*.98:Math.min(W/H*.56,1.12*Math.min(1,H/640));gl.useProgram(main);gl.uniform4f(U.NM,nw,nw*nmA,nmBar,bornAt<0?0:calm?1:cl((now-Math.max(bornAt,ready))/2600))}
    if(ii===5){const o=orb();S=o.r*(1+p*.12);X=o.x;Y=o.y}
    if(ii===7){const g=pic();S=g.s*(1+p*.06);X=g.x;Y=g.y}
    const pz=prism(),g2=ii<2&&trc>0?1:0;if(g2!==grp){grp=g2;slow=0;if(Q[g2]!==q){q=Q[g2];size()}}
    gl.useProgram(main);gl.bindFramebuffer(gl.FRAMEBUFFER,FB[0].f);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.XY,X,Y);gl.uniform2f(U.M,mx,my);gl.uniform1i(U.I,ii);gl.uniform2f(U.SQ,sqm,sq);
    for(const[a,v]of[['PK',pkT],['T',t],['S',S],['PH',ph],['DAWN',dw],['TRACE',trc],['NAKED',nkT],['P',p],['ANS',ansT],['ANT',ans?(calm?14:t-ansAt):0],['DIM',dip],['SX',sx],['AR',PL[ii]?.ar||AR16]])gl.uniform1f(U[a],v);
    gl.uniform4f(U.RC,r.x,r.y,r.w,r.h);gl.uniform4f(U.FE,...r.fe);gl.uniform4f(U.LN,L[0],L[1],i0===0&&f<.68?9:open,L[2]);
    gl.uniform4f(U.BE,...pz.E,...pz.S);gl.uniform4f(U.BX,...pz.X,0,0);gl.uniform4f(U.BA,pz.a0,pz.a1,0,i0===0?0:glow);
    gl.drawArrays(gl.TRIANGLES,0,3);
    // finish: glow, streak, focus pull and widescreen bars that close in only while the film cuts
    const[F,G1,G2,G3]=FB,cut=i0===0?0:sm(.0,.34,k)*(1-sm(.66,1,k)),nx=G1.w,ny=G1.h;gl.useProgram(fin);for(const u of[gl.TEXTURE1,gl.TEXTURE2]){gl.activeTexture(u);gl.bindTexture(gl.TEXTURE_2D,null)}
    pass(0,F,G1,1/nx*.5,1/ny*.5);pass(1,G1,G2,1/nx,0);pass(1,G2,G1,0,1/ny);pass(2,G1,G3,3/nx,0);
    pass(1,G1,G2,2.2/nx,0);pass(1,G2,G1,0,2.2/ny);
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,G1.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,G3.t);
    gl.uniform1f(V.T,t);gl.uniform1f(V.FOC,Math.max(cut*.85,(1-dip)*.8));gl.uniform1f(V.LB,calm?0:cut*.075);pass(3,F,null,0,0);
    if(!calm&&now>ready+3000){if(gap>27&&gap<250)slow++;else if(slow>0)slow-=.4;if(slow>45&&q>(grp?.45:.83)){q=Q[grp]=q*.82;slow=0;size()}}
    // under about four frames a second there is no film to watch: hold the stills instead
    if(now>ready+1200&&gap<4000){crawl=gap>250?crawl+1:Math.max(0,crawl-.5);if(crawl>6)flat()}
  }
  acts.forEach((el,j)=>{const d=cur-j,o=j===N-1?(d>0?1:1-sm(.20,.33,Math.abs(d)))*sm(.66,.84,sq):1-sm(.20,.33,Math.abs(d)),s=d*-70;el.style.opacity=o;el.style.filter=o>.995||calm||coarse?'none':`blur(${((1-o)*9).toFixed(1)}px)`;el.style.visibility=o<.02?'hidden':'visible';el.style.transform=W<761||'b'in el.dataset?`translateY(${s}px)`:`translateY(calc(-50% + ${s}px))`});
  $('bar').style.transform=`scaleX(${raw/N})`;
  const oa=W>760?1-sm(.18,.3,Math.abs(cur-6)):0,o=orb(),R0=o.r*(1+cl(cur-6,-.5,.5)*.12),cs=Math.cos(-.33),sn=Math.sin(-.33);
  moons.forEach((el,k)=>{const a=1.75+k*.62,ph=[2.7,.5,5.4][k]+.10*Math.sin(t*.25+k*2),ex=Math.cos(ph)*a,ey=Math.sin(ph)*a*.17,qx=cs*ex-sn*ey,qy=sn*ex+cs*ey,near=sm(.95,1.35,Math.hypot(qx,qy));el.style.opacity=oa*cl(pkT-k)*mix(.12,1,near);el.style.transform=`translate(${W/2+(o.x+qx*R0)*H}px,${H/2-(o.y+qy*R0)*H+(k===1?-13:13)}px) translate(-50%,${k===1?-100:0}%)`});
  if(off||wait1===1)paint();
  hum();if(!document.hidden&&!dead)raf=requestAnimationFrame(frame)}
on(document,'visibilitychange',()=>{if(!document.hidden){last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}});

// never rest between two scenes: once scrolling stops, glide on in the direction of travel
let idle,prev=0,dir=1,touch=false;const settle=()=>{if(calm||touch||$('short').open)return;const p=rawAt(cl(scrollY/($('track').offsetHeight-H))),d=p-Math.round(p);if(Math.abs(d)<.2)return;const fl=Math.floor(p),fr=p-fl;go(dir>0?(fr>.2?fl+1:fl):(1-fr>.2?fl:fl+1))};
let aim=0,aimT=-1e9;const go=n=>{aim=cl(n,0,N);aimT=performance.now();scrollTo({top:posAt(cl(n,0,N))*($('track').offsetHeight-H),behavior:calm?'instant':'smooth'})};
on(window,'keydown',e=>{if($('short').open||/INPUT|BUTTON|A/.test(e.target.tagName)&&e.key===' '||e.target.tagName==='INPUT')return;const d={ArrowDown:1,PageDown:1,' ':1,ArrowUp:-1,PageUp:-1}[e.key];if(d){e.preventDefault();go((performance.now()-aimT<1600?aim:Math.round(raw))+(e.shiftKey&&e.key===' '?-1:d))}});
on(window,'scroll',()=>{dir=scrollY>=prev?1:-1;prev=scrollY;clearTimeout(idle);idle=setTimeout(settle,260)},{passive:true});
on(window,'touchstart',()=>{touch=true},{passive:true});for(const x of['touchend','touchcancel'])on(window,x,()=>{touch=false;clearTimeout(idle);idle=setTimeout(settle,320)},{passive:true});

$('talk').onclick=()=>{if(swap>0)return;const on=$('talk').getAttribute('aria-pressed')!=='true';if(calm)ORD[3]=on?8:2;else swap=1;$('talk').setAttribute('aria-pressed',on);$('talk').textContent=on?'See the TEDx stage':'See the Delhi stage'};
$('naked').onclick=()=>{nk=nk?0:1;$('naked').setAttribute('aria-pressed',!!nk);$('naked').textContent=nk?'Put it back':'Take the horizon away';$('nk').textContent=nk?'An artist’s impression.':'\u00a0'};
let pickd=-1,shown=0;const opts0=[...$('opts').children],q0=$('lq').textContent,a0=$('ans').textContent;
const story=document.createElement('a');story.className='k';story.href='/blog/the-trouble-with-making-science-simple';story.textContent='Read what I told him';
function night(on){on=on?1:0;if(on===ans)return;ans=on;if(on)ansAt=t;const ids=['lq','ans','opts'];ids.forEach(i=>$(i).classList.add('off'));clearTimeout(night.h);
  night.h=setTimeout(()=>{$('ladakh').classList.toggle('peak',!!on);$('lq').textContent=on?'“Then how did it burst?”':q0;$('ans').textContent=on?(pickd===0?'I said that too. ':'I told him nothing collided. ')+'That was his next question, and I answered it with confidence and got it wrong. In the standard picture nothing burst. Space itself expanded.':a0;$('opts').replaceChildren(...(on?[story]:opts0));ids.forEach(i=>$(i).classList.remove('off'))},calm?0:460)}
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;pickd=opts0.indexOf(b);go(5)};
const EX=[[['IIT Bombay','BTech Engineering Physics'],['IIT Delhi','BTech Engineering Physics'],['IISc Bengaluru','BS (Research)']],[['IISER Pune','BS-MS'],['IISc Bengaluru','BS (Research)']],[['University of Hyderabad','Integrated MSc']],[['BITS Pilani','MSc Physics']]];
$('exams').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=[...$('exams').children].indexOf(b),l=EX[j];for(const x of $('exams').children)x.setAttribute('aria-pressed',x===b);pkT=0;pk=l.length;moons.forEach((m,k)=>{m.textContent=l[k]?.[0]||'';if(l[k]){const s=document.createElement('small');s.textContent=l[k][1];m.append(s)}});$('found').textContent=(W>760&&!off?'':l.map(x=>x[0]).join(', ')+'. ')+'A few examples. Next Orbit has more.'};
$('ask').onsubmit=e=>{e.preventDefault();const v=$('q').value.trim();if(!v)return $('q').focus();const r=rect(6,0),s=document.createElement('div');s.className='steam';s.textContent=v;s.style.left=W/2+(r.x+.742*r.w)*H+'px';s.style.top=H/2-(r.y-.60*r.h)*H+'px';root.append(s);setTimeout(()=>s.remove(),9200);$('q').value='';$('note').textContent='Opening an email with your question. If nothing opens, write to '+email+'.';setTimeout(()=>{if(!dead)location.href='mailto:'+email+'?subject='+encodeURIComponent('A question from your website')+'&body='+encodeURIComponent(v)},calm?0:1500)};
$('open').onclick=()=>$('short').showModal();$('short').onclick=e=>{if(e.target===$('short'))$('short').close()};
if(coarse)$('steer').textContent='Drag sideways to steer the light.';
// every sound is synthesised here: wind, a room, glass, a cup, and one chord for the night sky
let ac,g0,snd=0,lay={},seenS=-1,lastR=0;
const node=(f,o={})=>{const n=ac[f]();for(const k in o)n[k].value!==undefined?n[k].value=o[k]:n[k]=o[k];return n},ch=(...a)=>{a.reduce((x,y)=>(x.connect(y),y));return a[a.length-1]};
function build(){ac=new (window.AudioContext||webkitAudioContext)();g0=node('createGain',{gain:0});const c=node('createDynamicsCompressor');ch(g0,c,ac.destination);
  const nb=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),d=nb.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.985*b+.09*(Math.random()*2-1);d[i]=b}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[d.length-4000+i]*(1-k)}
  // a soft hall
  const ir=ac.createBuffer(2,ac.sampleRate*3.2,ac.sampleRate);for(let k=0;k<2;k++){const x=ir.getChannelData(k);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3.4)}const rv=node('createConvolver');rv.buffer=ir;const rg=node('createGain',{gain:.30});ch(rv,rg,g0);build.rv=rv;
  const noise=()=>{const s=ac.createBufferSource();s.buffer=nb;s.loop=true;s.start(0,Math.random()*3);return s},layer=()=>{const g=node('createGain',{gain:0});g.connect(g0);g.connect(rv);return g};
  const tone=(f,g,type='sine',det=0)=>{const o=node('createOscillator',{type});o.frequency.value=f;o.detune.value=det;const v=node('createGain',{gain:g});o.connect(v);o.start();return v};
  const sway=(p,r,a)=>{const o=node('createOscillator');o.frequency.value=r;const v=node('createGain',{gain:a});o.connect(v);v.connect(p);o.start()};
  lay.low=layer();for(const[f,g]of[[41.2,.5],[61.8,.26],[82.6,.12]])tone(f,g).connect(lay.low);
  lay.wind=layer();for(const[f,q,r,a]of[[420,1.1,.07,210],[900,2.2,.11,380]]){const f1=node('createBiquadFilter',{type:'bandpass'});f1.frequency.value=f;f1.Q.value=q;sway(f1.frequency,r,a);const v=node('createGain',{gain:.9});sway(v.gain,r*1.7,.5);ch(noise(),f1,v,lay.wind)}
  lay.room=layer();{const f=node('createBiquadFilter',{type:'bandpass'});f.frequency.value=330;f.Q.value=.8;const v=node('createGain',{gain:.55});sway(v.gain,2.3,.12);sway(v.gain,3.7,.10);ch(noise(),f,v,lay.room)}
  lay.paper=layer();{const f=node('createBiquadFilter',{type:'highpass'});f.frequency.value=1800;ch(noise(),f,node('createGain',{gain:.5}),lay.paper)}
  lay.glass=layer();build.gl=[523.3,784,1174.7,1568].map((f,i)=>{const v=tone(f,.10/(i+1),'sine',i*3);sway(v.gain,.13+i*.07,.05/(i+1));v.connect(lay.glass);return v});
  lay.night=layer();for(const[f,g,k]of[[98,.30,-4],[98,.30,5],[146.8,.22,0],[196,.17,3],[246.9,.12,-3],[293.7,.10,4],[440,.05,0]]){const p=node('createBiquadFilter',{type:'lowpass'});p.frequency.value=900;ch(tone(f,g,'triangle',k),p,lay.night)}
  lay.warm=layer();for(const[f,g]of[[130.8,.22],[196,.15],[329.6,.08]])tone(f,g,'triangle').connect(lay.warm)}
function hit(list,dur,vol){const n=ac.currentTime;for(const[f,g]of list){const o=node('createOscillator');o.frequency.value=f;const v=node('createGain');v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(g*vol,n+.004);v.gain.exponentialRampToValueAtTime(1e-4,n+dur*(900/(f+600)+.35));o.connect(v);v.connect(g0);v.connect(build.rv);o.start(n);o.stop(n+dur*2)}}
const MIX=[{low:.26},{low:.46},{low:.10,paper:.06,warm:.24},{room:.80,low:.07},{wind:.95,low:.10},{night:.80,wind:.10},{glass:.85,low:.10},{low:.32,glass:.10},{warm:.42,room:.10}];
function hum(){if(!ac||!snd)return;const i=Math.min(7,Math.floor(raw)),f=sm(.3,.7,raw-i),A=MIX[i],B=MIX[i+1];for(const k in lay)lay[k].gain.setTargetAtTime(mix(A[k]||0,B[k]||0,f)*(k==='low'?1+nkT*.8:1),ac.currentTime,.35);
  const s=Math.round(raw);if(s!==seenS&&Math.abs(raw-s)<.12){seenS=s;if(s===8)setTimeout(()=>hit([[1870,.5],[2960,.34],[4630,.2],[6900,.1]],.55,.11),500);if(s===6)hit([[1046.5,.5],[1568,.3],[2637,.18]],1.9,.09);if(s===2)hit([[180,.6],[95,.7]],.16,.20);if(s===7)hit([[392,.4],[587.3,.3]],2.2,.08)}}
function sound(on){try{if(!ac)build();ac.resume();g0.gain.setTargetAtTime(on?.62:0,ac.currentTime,on?1.1:.3);snd=on?1:0}catch(_){return}$('snd').setAttribute('aria-pressed',!!on);$('snd').textContent=on?'Mute':'Sound'}
$('snd').onclick=()=>sound(!snd);$('begin').onclick=()=>{sound(1);go(1)};
on(document,'visibilitychange',()=>{if(ac&&!dead)document.hidden?ac.suspend():snd&&ac.resume()});
const hot=self.claude?.hot;hot?.snapshot?.(()=>({q:$('q').value}));hot?.ready?.(d=>{if(d?.q)$('q').value=d.q});
raf=requestAnimationFrame(frame);
return()=>{dead=true;life.abort();cancelAnimationFrame(raf);clearTimeout(idle);clearTimeout(night.h);clearTimeout(early);if(ac)ac.close();
  $('lq').textContent=q0;$('ans').textContent=a0;$('opts').replaceChildren(...opts0);$('ladakh').classList.remove('peak');
  still.remove();cv.remove();root.classList.remove('flat');gl?.getExtension('WEBGL_lose_context')?.loseContext()};
}

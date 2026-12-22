// The film's two GPU programs: FS draws a scene, FIN is the lens and print finish.
export const FS = `#version 300 es
precision highp float;
uniform vec2 R,XY,M; uniform float T,S,PH,DAWN,TRACE,NAKED,P,ANS,ANT,DIM,SX; uniform int I;uniform float PK;uniform vec4 NM;uniform vec2 SQ;
uniform vec4 RC,FE,LN,BE,BX,BA; uniform float AR; uniform sampler2D A,K; out vec4 O;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17;}
float stars(vec2 q,float den){float c=0.;for(int k=0;k<2;k++){vec2 g=q*(k==0?15.:37.)+float(k)*17.;vec2 i=floor(g),f=fract(g)-.5;float a=h(i);
  if(a>den){vec2 o=(vec2(h(i+7.),h(i+13.))-.5)*.7;float s=(k==0?.05:.075)*(.5+h(i+2.));c+=(.75+.25*sin(T*(.4+a)+a*90.))*smoothstep(s,0.,length(f-o))*(k==0?1.:.5)*h(i+5.);}}return c;}
const vec3 AM=vec3(1.,.36,.07),WH=vec3(1.,.80,.52);
// the name, lit from behind. The bar of the letters is the horizon itself
float nm(vec2 q,float l){vec2 t=vec2(q.x/NM.x+.5,NM.z-q.y/NM.y);return t.x<0.||t.x>1.||t.y<0.||t.y>1.?0.:textureLod(A,vec2(t.x,t.y),l).r;}
vec3 dawn(vec2 p){float e=(length(p)-2.598)/S,x=p.x/S-SX,ax=abs(x);vec3 c=vec3(0);
  float in1=smoothstep(.0,.30,NM.w),in2=smoothstep(.22,.85,NM.w),w=mix(.02,3.,smoothstep(.02,.55,NM.w));
  float al=exp(-ax*1.75),reach=smoothstep(w,w*.35,ax),d=length(vec2(x,e*1.35));
  if(e>0.){float hz=.82+.36*fb(vec2(x*2.2+T*.01,e*7.-T*.012));
    c+=vec3(1.,.15,.012)*(exp(-e*11.)*al*.26+exp(-e*4.2)*exp(-ax*1.7)*.080)*hz*in2;
    c+=vec3(1.,.34,.05)*exp(-e*30.)*al*al*.34*in2;
    c+=vec3(1.,.27,.04)*exp(-d*d*16.)*.26*in2;
    c+=WH*stars(vec2(x,e)*1.2,.93)*.35*smoothstep(.10,.42,e)*in2;}
  else c+=vec3(1.,.16,.02)*exp(e*30.)*al*al*.22*in2;
  c+=mix(AM,WH,al)*(exp(-abs(e)*R.y*.55)*(.10+1.7*al)+exp(-abs(e)*70.)*al*.24)*reach*in1;
  c+=(WH*.0011/(d*d+.0007)*.75+vec3(1.,.20,.016)*.19*exp(-d*6.5))*in1;
  c*=mix(vec3(1),smoothstep(-.10,.0,vec3(e)),.55);
  // everything about the name lives in the first moments, then shrinks to a point on the ring as the camera leaves
  float on=PH*in2;if(on>.002){vec2 q=vec2(p.x,length(p)-2.598)/.05;float bx=length((q-vec2(0.,-.10))/vec2(NM.x*.95,.62));
    if(bx<1.3){float dn=length(q*vec2(.85,1.)),lv=max(0.,log2(float(textureSize(A,0).x)/(NM.x*R.y))),m=nm(q,lv);
      // light streaming down between the letters
      float jt=h(gl_FragCoord.xy+fract(T)*31.),oc=0.;vec2 to=vec2(q.x*.18,.030)-q;for(int k=0;k<14;k++)oc+=nm(q+to*(float(k)+jt)/14.,2.5);oc/=14.;
      float below=smoothstep(.0,-.02,q.y),ray=exp(-dn*5.2)*pow(1.-clamp(oc*1.35,0.,1.),2.6)*smoothstep(1.3,.55,bx);
      c+=vec3(1.,.24,.030)*ray*below*.30*on*(.85+.3*n(vec2(atan(q.x,-q.y+.05)*14.,T*.12)));
      // dark metal letters: hot where the bar meets the sun, a thin bright rim on every edge that faces it
      float a=1.15/R.y*max(1.,R.y/800.);vec2 g=vec2(nm(q+vec2(a,0),lv+.3)-nm(q-vec2(a,0),lv+.3),nm(q+vec2(0,a),lv+.3)-nm(q-vec2(0,a),lv+.3)),L=normalize(vec2(0.,.045)-q);
      float ed=length(g),fa=max(dot(-g/max(ed,.001),L),0.),rim=smoothstep(.10,.70,ed)*(fa*fa*1.35+.07);
      float fall=exp(-dn*1.55),bar=exp(-abs(q.y)*42.);
      float up=smoothstep(-.004,.012,q.y);
      vec3 body=mix(vec3(.020,.008,.003),vec3(1.,.40,.11),exp(-dn*4.2)*.20)*mix(1.,.10,up)+vec3(.020,.0075,.0028)*(1.-up);
      body+=mix(AM,WH,exp(-abs(q.x)*2.2))*((exp(q.y*60.)*.80+exp(q.y*13.)*.085)*(1.-up)+exp(-abs(q.y)*150.)*1.1)*(.16+1.5*exp(-abs(q.x)*3.0));
      body+=mix(vec3(1.,.36,.08),vec3(1.,.84,.60),exp(-dn*1.6))*rim*(.50+1.5*exp(-dn*2.));
      c=mix(c,body,m*on);}}
  return c*mix(.55,1.,clamp(R.x/R.y,0.,1.));}
float gas(vec2 q,float rr,float a){float f=0.,om=2.2*pow(rr,-1.5);
  for(int k=0;k<2;k++){float tt=mod(T+float(k)*20.,40.),wt=1.-abs(tt-20.)/20.,b=a-(tt-20.)*om+3.2*log(rr);vec2 u=vec2(cos(b),sin(b));float o=float(k)*9.;
    f+=wt*(.50*n(u*(1.2+rr*.46)+o)+.30*n(u*(2.+rr*1.3)+o+5.)+.13*n(vec2(rr*3.2,u.x*3.4+o))+.07*n(vec2(rr*8.,u.y*4.+o)));}
  return f;}
vec3 trace(vec2 p,vec2 uv){
  float inc=.118+M.y*.055,ci=cos(inc),si=sin(inc),ro0=-34.;vec3 ro=vec3(p,ro0),rd=vec3(0.,-si,ci);ro=vec3(ro.x,ro.y*ci-ro.z*si,ro.y*si+ro.z*ci);
  vec3 cr=cross(ro,rd);float h2=dot(cr,cr),b0=length(p);vec3 c=vec3(0);float tr=1.,t1=1.;bool cap=false;int hit=0;
  if(h2<900.)for(int i=0;i<170;i++){float r=length(ro);if(r<1.02){cap=true;break;}if(r>27.&&dot(ro,rd)>0.)break;
    float dt=clamp(r*.080,.03,2.2);vec3 o=ro;rd+=-1.5*h2*ro/pow(r,5.)*dt;ro+=rd*dt;
    if(o.y*ro.y<0.){vec3 q=mix(o,ro,o.y/(o.y-ro.y));float rr=length(q.xz);
      if(rr>2.5&&rr<25.&&hit<2){hit++;float f=smoothstep(.20,.80,gas(q.xz,rr,atan(q.z,q.x)));
        vec3 tv=normalize(vec3(-q.z,0,q.x));float be=sqrt(.5/(rr-1.)),g=sqrt(1.-1.5/rr)/(1.+.72*be*dot(tv,normalize(rd)));
        float heat=pow(3./rr,1.55)*pow(g,2.4)*2.5,al=smoothstep(2.55,3.3,rr)*smoothstep(25.,5.,rr)*(.16+.84*f);
        vec3 col=mix(vec3(1.,.13,.012),vec3(1.,.36,.075),smoothstep(.0,.70,heat));col=mix(col,vec3(1.,.78,.52),smoothstep(.75,2.3,heat));
        c+=tr*al*col*heat*.98;tr*=1.-al*mix(.55,.86,smoothstep(12.,4.,rr));if(hit==1&&ro.z<0.)t1=tr;}}}
  if(!cap){float quiet=smoothstep(-.10,.02,uv.y)*.75+.25;c+=tr*WH*stars(uv*1.1+normalize(rd).xy*.9,.93)*.75*quiet;}
  else c+=NAKED*tr*(WH*.16/(b0*b0+.03)+AM*.30*exp(-abs(b0-1.5)*3.2));
  // the photon ring is thinner than a pixel, so it is drawn rather than hunted for
  float px=S/R.y,rg=abs(b0-2.625),dop=.55-.45*p.x/2.6;
  c+=t1*mix(vec3(1.,.50,.18),vec3(1.,.86,.66),dop)*(smoothstep(px*1.25,0.,rg)*1.0+exp(-rg*18.)*.10)*(.12+dop*dop*1.5);
  c+=vec3(1.,.22,.035)*.020*exp(-abs(b0-3.3)*.42)*step(2.6,b0);
  c+=vec3(1.,.30,.06)*.050*exp(-abs(p.y)*1.5)*exp(-abs(p.x)*.085)*smoothstep(2.4,3.4,b0);
  c+=NAKED*WH*.055/(abs(p.y)*4.+.2)*exp(-abs(p.x)*.28);return c;}
vec3 spec(float q){vec3 c=vec3(smoothstep(.74,.30,q)+.45*smoothstep(.80,1.,q),smoothstep(.02,.40,q)*smoothstep(.92,.52,q),smoothstep(.42,.84,q));c=pow(c,vec3(1.35))*vec3(1.05,.74,.86);return mix(c,vec3(dot(c,vec3(.33)))*vec3(1.1,1.,.88),.22);}
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
vec3 fan(vec2 p,float soft){vec2 r=p-BX.xy;float l=length(r),q=(atan(r.y,r.x)-BA.x)/(BA.y-BA.x);
  return r.x<0.?vec3(0):spec(clamp(q,0.,1.))*smoothstep(-soft,soft,q)*smoothstep(1.+soft,1.-soft,q)*min(4.5,.50/(l+.085))*exp(-l*1.1);}
vec3 plate(vec2 uv){
  vec2 f=vec2((uv.x-RC.x)/RC.z,(RC.y-uv.y)/RC.w),f0=f;float m=texture(K,f).r;
  if(I==2)f+=M*vec2(-1.,1.)*(m*.010-.003);
  if(I==8)f+=vec2(-M.x,M.y*.4)*(m*.020-.005);
  if(I==3)f+=M*vec2(-1.,1.)*.003*(f.y+.4);
  if(I==4){f+=M*vec2(-1.,1.)*(f.y*.010-.003);m=texture(K,f).r;vec2 w=vec2(fb(f*vec2(5.,9.)+T*.03)-.5,fb(f*vec2(6.,9.)-T*.025+9.)-.5);f+=m*(w*.016+vec2(sin(T*.03)*.006,0.));}
  if(I==6)f+=M*vec2(-1.,1.)*.0022*smoothstep(.6,1.,SQ.y);
  if(I==3||I==4||I==6)f.x=clamp(f.x,.001,.999);
  vec3 c=vec3(0);if(f.x>=0.&&f.y>=0.&&f.x<=1.&&f.y<=1.)c=pow(I==6?mix(texture(A,f).rgb,texture(K,f).rgb,SQ.x):texture(A,f).rgb,vec3(2.2));
  if(I==0){float d=length((f0-vec2(.716,.552))*vec2(AR,1.));c*=1.+.10*sin(T*.6)*exp(-d*4.);}
  if(I==2){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.80);c*=vec3(1.12,.95,.74);
    vec2 a=vec2((f0.x-.31)*AR,f0.y+.30);float w=.10+a.y*.26,be=exp(-pow(abs(a.x)/w,2.6))*smoothstep(1.25,.1,f0.y);
    c*=mix(mix(.34,.16,smoothstep(.35,.8,f0.y)),1.32,max(m*.92,be*.72));c*=smoothstep(.98,.50,f0.y+.06);
    float hz=.55+.45*fb(vec2(f0.x*3.+T*.02,f0.y*4.-T*.035));c+=vec3(1.,.60,.27)*.050*be*hz*(1.-.82*m)*smoothstep(1.,.0,f0.y);c*=mix(smoothstep(.0,.42,f0.x)*(1.-.88*smoothstep(.69,.78,f0.y)),1.,m);}
  if(I==8){c*=1.55+.05*sin(T*.5);c*=1.+1.5*smoothstep(.42,.74,f0.y)*(1.-.75*smoothstep(.13,.05,abs(f0.x-.485)));c+=vec3(1.,.42,.12)*.010*exp(-length((f0-vec2(.51,.18))*vec2(AR,1.))*2.6);}
  if(I==4){float l=dot(c,vec3(.3,.59,.11));float hi=smoothstep(.02,.62,l);float bl=max(0.,c.b-c.r)*m;vec3 day=mix(vec3(l),c,.62*(1.-smoothstep(.02,.12,bl)));day+=bl*vec3(.55,.42,.25);day=pow(day*1.55,vec3(1.32))*mix(vec3(.62,.80,1.02),vec3(1.10,.82,.56),hi);day*=mix(.60,.46,m)*(.72+.55*exp(-pow((f0.x-.50-M.x*.25)*2.1,2.)));
    day+=vec3(1.,.34,.07)*.085*exp(-pow((f0.y-.40)/.09,2.))*exp(-pow((f0.x-.40-M.x*.12)*2.6,2.));
    vec3 ni=pow(l,1.15)*vec3(.12,.19,.36)*(1.-m*.82)+vec3(.0010,.0018,.0050)*m;
    float ex=1.+ANT*.055;vec2 v=(f0-vec2(.5,.45))*vec2(AR,1.)*1.7;ni+=m*vec3(.92,.94,1.)*(stars(v/ex*1.5,.74)+stars(v/(1.+ANT*.03)*2.6+3.,.78)*.6)*.9;
    float mw=dot(f0-vec2(.46,.20),normalize(vec2(.62,-.78))),band=exp(-mw*mw*120.);float dust=fb(f0*vec2(9.,11.)+3.)*.65+fb(f0*vec2(34.,40.))*.35;
    ni+=m*band*(vec3(.030,.030,.046)*(.35+smoothstep(.30,.85,dust))+vec3(.105,.066,.042)*smoothstep(.42,.72,dust)*exp(-mw*mw*420.))*smoothstep(0.,7.,ANT);ni+=m*band*vec3(1.,.95,.88)*(stars(v/(1.+ANT*.02)*4.6+9.,.55)*.55)*smoothstep(0.,6.,ANT);
    c=mix(day,ni,ANS);
    float mb=exp(-pow((f0.y-.455+.012*sin(f0.x*6.))/.040,2.))*(1.-m*.6);float mi=fb(vec2(f0.x*3.4-T*.022,f0.y*13.+T*.01));
    c+=mix(vec3(.17,.105,.062),vec3(.016,.024,.045),ANS)*mb*smoothstep(.32,.80,mi);
    c*=mix(.22,1.,smoothstep(.0,.24,f0.x))*mix(1.,.035,smoothstep(.10,-.29,uv.y))*mix(1.,.72,smoothstep(.2,.5,uv.y)*(1.-ANS));}
  if(I==3){vec2 p=vec2(f.x*AR,f.y);float l=dot(c,vec3(.3,.59,.11));
    float inL=length(p-BE.xy),side=step(p.x,BE.x);vec2 dir=normalize(BE.xy-BE.zw);float d=abs((p.x-BE.x)*dir.y-(p.y-BE.y)*dir.x);
    float w=.0016+.0004*inL;float so=smoothstep(.16,-.10,p.x-BE.x);float be=(side*exp(-d*d/(w*w))*1.35+so*(exp(-d*60.)*.09+exp(-d*14.)*.016))*exp(-inL*.75)*smoothstep(1.12,.15,inL);
    c+=WH*be;d=seg(p,BE.xy,BX.xy);c+=WH*(exp(-d*d/.0000045)*.55+exp(-d*70.)*.05);
    c+=(fan(p,.20)*1.15+fan(p,.9)*.10)*step(f.y,.80);
    c+=WH*(.00012/(dot(p-BE.xy,p-BE.xy)+.00013)+.00010/(dot(p-BX.xy,p-BX.xy)+.00012))*.8;
    if(f.y>.74){vec2 q=vec2(p.x,1.50-p.y);c+=(fan(q,.35)*.9)*(l*5.+.03)*smoothstep(.74,.80,f.y)*smoothstep(1.05,.8,f.y);}
  }
  if(I==6){c*=1.+.035*sin(T*1.1)*n(vec2(T*1.3,2.))*smoothstep(.5,.0,f0.x);
    // the rendered steam fades out as the camera settles, and this one takes over, alive
    float on=smoothstep(.70,.96,SQ.y);if(on>.0){float hy=(.782-f0.y)/.40,sx=(f0.x-.7410-M.x*.004*hy)*AR;if(hy>0.&&hy<1.){
      sx+=(n(vec2(hy*2.6-T*.34,3.))-.5)*.10*hy+(n(vec2(hy*6.-T*.55,9.))-.5)*.030*hy;float wd=.020+.050*hy;
      float e=exp(-pow(sx/wd,2.)),w1=fb(vec2(sx*16.+3.,hy*3.2-T*.42)),w2=fb(vec2(sx*22.+w1*2.4,hy*4.4-T*.60+7.));
      float a=e*(smoothstep(.10,.0,abs(w2-.50))*.55+smoothstep(.35,.75,w1)*.40)*smoothstep(0.,.07,hy)*pow(1.-hy,1.35);
      c=mix(c,vec3(.66,.66,.74),clamp(a*.62*on,0.,.6));}}}
  if(I==6||I==8||I==2){vec2 g=vec2(f0.x*AR,f0.y)*13.+vec2(T*.05,T*.09)+M*.12,i=floor(g),q=fract(g)-.5;float a=h(i);if(a>.72){vec2 o=(vec2(h(i+4.),h(i+8.))-.5)*.6+.12*vec2(sin(T*.5+a*50.),cos(T*.4+a*70.));
    c+=WH*.11*smoothstep(.05*h(i+2.)+.012,0.,length(q-o))*(.5+.5*sin(T*.9+a*40.))*smoothstep(.35,.7,f0.x);}}
  c*=smoothstep(0.,max(FE.x,1e-4),f0.x)*(1.-smoothstep(1.-FE.y,1.0001,f0.y))*(1.-smoothstep(1.-FE.z,1.0001,f0.x))*smoothstep(0.,FE.w+1e-4,f0.y);
  return c;}
float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
vec3 prnt(vec2 uv){ // the Class 9 photograph as a print on a dark table
  float ro=-.075;vec2 q=uv-XY;q=vec2(cos(ro)*q.x-sin(ro)*q.y,sin(ro)*q.x+cos(ro)*q.y)/S;
  vec2 lp=vec2(-.9+1.5*(P+.5)+M.x*.7,.35+M.y*.5);float li=exp(-dot(q-lp,q-lp)*.42),wd=fb(vec2(uv.x*2.4,uv.y*34.+fb(uv*3.)*3.));
  vec3 c=vec3(.060,.021,.006)*(.35+1.1*wd)*(li*1.25+.05);
  vec2 hb=vec2(1.30,1.06);float d=box(q,hb,.015),sh=box(q-vec2(.05,-.09)-(q-lp)*.03,hb,.05);
  c*=1.-.92*exp(-max(sh,0.)*8.);
  if(d<.012){vec2 g=(q-vec2(0.,.05))/vec2(1.18,.885);vec3 pa=vec3(.60,.46,.30)*(.86+.14*fb(q*9.));vec3 ph=pa;
    float ew=1.6/(S*R.y),ed=max((abs(g.x)-1.)*1.18,(abs(g.y)-1.)*.885),pm=smoothstep(ew,-ew,ed);
    if(pm>0.){vec2 f=clamp(vec2(g.x*.5+.5,.5-g.y*.5),.004,.996);vec3 t=pow(texture(A,f).rgb,vec3(2.2));float l=dot(t,vec3(.3,.59,.11));
      t=mix(vec3(l)*vec3(1.15,.80,.48),t*vec3(1.08,.88,.60),.50)*mix(.60,1.25,smoothstep(0.,.32,l))+vec3(.012,.006,.002);t*=1.-.35*smoothstep(.7,1.,max(abs(g.x),abs(g.y)));ph=mix(pa*(1.-.35*smoothstep(.03,.0,ed)),t,pm);}
    float gl=exp(-pow((q.x*.8+q.y*.55-lp.x*1.1+.25)*2.6,2.));
    vec3 k=ph*(li*1.30+.035)+vec3(1.,.72,.42)*gl*.030*li;k*=1.-.25*smoothstep(-.05,.0,d);k*=.93+.07*fb(q*30.);c=mix(c,k,smoothstep(.010,-.004,d));}
  return c;}
vec3 planet(vec2 uv){ // rendered in Blender under two suns; the pointer moves between them
  float r=S;vec2 q=(uv-XY)/r;float d=length(q),ro=-.33;mat2 mr=mat2(cos(ro),-sin(ro),sin(ro),cos(ro));vec2 e=mr*q;
  vec2 f=vec2(q.x/7.4+.5,.5-q.y/3.7);vec3 t=vec3(0);if(abs(f.x-.5)<.5&&abs(f.y-.5)<.5){float k=smoothstep(-.1,1.5,-M.x+.12*sin(T*.2));t=mix(pow(texture(A,f).rgb,vec3(2.2)),pow(texture(K,f).rgb,vec3(2.2)),k);}
  float rr=length(e/vec2(1.,.17)),ring=smoothstep(1.32,1.45,rr)*smoothstep(3.12,3.0,rr);
  vec3 c=WH*stars(uv*1.1+M*.01,.90)*.55*step(1.,d)*(1.-.8*ring)+t*vec3(1.12,.92,.74)*1.45;
  c+=vec3(1.,.30,.06)*exp(-abs(d-1.)*mix(26.,9.,step(1.,d)))*smoothstep(.15,1.05,q.x/max(d,.01))*.075*(1.-.7*smoothstep(-.1,1.5,-M.x));
  for(int k=0;k<3;k++){float a=1.75+float(k)*.62,b=a*.17,ph=(k==0?2.7:k==1?.5:5.4)+.10*sin(T*.25+float(k)*2.);vec2 mo=vec2(cos(ph)*a,sin(ph)*b);float md=length(e-mo)*r,on=float(k)<PK-.01?min(1.,PK-float(k)):0.;
    c+=WH*((.0000040+.000030*on)/(md*md+.0000050+.000010*on));}
  return c;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec3 c=vec3(0);
  float ln=uv.y-(LN.x+LN.y*uv.x),band=1.-smoothstep(LN.z*.45,LN.z,abs(ln));
  if(band>.001){
    if(I<2){vec2 p=uv*S+XY;if(DAWN>.003)c+=dawn(p)*DAWN;if(TRACE>.003)c+=trace(p,uv)*TRACE;}
    else if(I==5)c=planet(uv);else if(I==7)c=prnt(uv);else c=plate(uv);
    c*=band*DIM;}
  float fx=exp(-abs(uv.x-LN.w)*1.7);
  c+=BA.w*(mix(AM,WH,fx)*exp(-abs(ln)*R.y*.6)*(.10+1.5*fx)+vec3(1.,.17,.015)*(exp(-abs(ln)*40.)*.16+exp(-abs(ln)*10.)*.045)*fx+mix(AM,WH,.6)*.0005/(pow(uv.x-LN.w,2.)+ln*ln*3.+.0006)*exp(-length(vec2(uv.x-LN.w,ln))*7.));
  c*=1.42;c=c*(1.+c*.30)/(1.+c);c=pow(c,vec3(1./2.2));
  O=vec4(c,1);}
`;

export const FIN = `#version 300 es
// the film finish. MODE 0 shrink, 1 blur, 2 streak, 3 print
precision highp float;uniform sampler2D A,B,C;uniform vec2 R,D;uniform int MODE;uniform float T,FOC,LB;out vec4 O;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 u=gl_FragCoord.xy/R;vec3 c=vec3(0);
  if(MODE==0){for(int i=0;i<4;i++)c+=texture(A,u+(vec2(i&1,i>>1)*2.-1.)*D).rgb*.25;O=vec4(c,1);return;}
  if(MODE==1){float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);c+=texture(A,u+D*float(i)).rgb*g;w+=g;}O=vec4(c/w,1);return;}
  if(MODE==2){float w=0.;for(int i=-14;i<=14;i++){float g=exp(-abs(float(i))/5.5);vec3 s=texture(A,u+D*float(i)).rgb;c+=s*smoothstep(.62,.98,max(s.r,s.g))*g;w+=g;}O=vec4(c/w,1);return;}
  vec2 q=u-.5;float asp=R.x/R.y,e=dot(q*vec2(asp,1.),q*vec2(asp,1.))/(.25*(asp*asp+1.));
  vec2 ca=q*e*.0022;c=vec3(texture(A,u+ca).r,texture(A,u).g,texture(A,u-ca).b);
  vec3 b=texture(B,u).rgb,k=texture(C,u).rgb;c=mix(c,b,FOC);
  float bl=dot(b,vec3(.3,.59,.11));
  vec3 g=b*smoothstep(.16,.85,bl)*.30+vec3(b.r*b.r,b.r*b.r*.22,.0)*.085+k*vec3(1.,.60,.30)*.34;
  c=1.-(1.-min(c,1.))*(1.-min(g,1.));
  c=mix(c,c*c*(3.-2.*c),.24);float l=dot(c,vec3(.3,.59,.11));
  c+=mix(vec3(-.004,.002,.009),vec3(.012,.003,-.010),smoothstep(.05,.6,l))*smoothstep(.0,.08,l);
  c*=1.-.40*pow(e,1.5);
  c+=(h(gl_FragCoord.xy+fract(T*7.)*91.)-.5)*(.018+.036*l*(1.-l));
  c*=smoothstep(LB-1.5/R.y,LB+1.5/R.y,min(u.y,1.-u.y)+1e-4+step(LB,.0001));O=vec4(c,1);}
`;

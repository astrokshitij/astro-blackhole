import bpy,math,sys,random
import numpy as np
from mathutils import Vector
import os
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:];HERE=os.environ.get('CHAI',os.getcwd());STEP=int(os.environ.get('STEP','2'));MODE=A[0] # still f1,f2 w spp | anim a b w spp
random.seed(4);rng=np.random.default_rng(4)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
N=96;sc.frame_start,sc.frame_end=1,N;sc.render.fps=24
def mat(name):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial')
    def n(t,**k):
        x=nt.nodes.new(t)
        for a,b in k.items():
            if a.startswith('_'):x.inputs[a[1:].replace('_',' ')].default_value=b
            else:setattr(x,a,b)
        return x
    def l(a,ao,b,bi):nt.links.new(a.outputs[ao],b.inputs[bi])
    return m,n,l,o
def ramp(n,stops):
    r=n('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for q,(p,c) in zip(e,stops):q.position=p;q.color=(*c,1) if len(c)==3 else c
    return r
def obj(name,v,f,m,smooth=True):
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(name,me);sc.collection.objects.link(o)
    if m:me.materials.append(m)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def lathe(name,prof,m,seg=192,flute=None,cx=0,cy=0,cz=0):
    v=[];f=[]
    for i,(r,z) in enumerate(prof):
        for k in range(seg):
            a=2*math.pi*k/seg;rr=r*(flute(i,z,a) if flute else 1);v.append((cx+rr*math.cos(a),cy+rr*math.sin(a),cz+z))
    for i in range(len(prof)-1):
        for k in range(seg):
            k2=(k+1)%seg;f.append((i*seg+k,i*seg+k2,(i+1)*seg+k2,(i+1)*seg+k))
    return obj(name,v,f,m)
def box(name,x0,x1,y0,y1,z0,z1,m,bev=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));o=bpy.context.object;o.name=name;o.scale=(x1-x0,y1-y0,z1-z0);bpy.ops.object.transform_apply(location=False)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    o.data.materials.append(m);return o
# ---- materials
def wood(name,dark,mid,light,rough=.42,scale=1.):
    m,n,l,o=mat(name);tc=n('ShaderNodeTexCoord');oi=n('ShaderNodeObjectInfo');mp=n('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.32*scale,3.4*scale,3.4*scale)
    ad=n('ShaderNodeVectorMath',operation='ADD');sc_=n('ShaderNodeVectorMath',operation='SCALE');sc_.inputs['Scale'].default_value=37;cx=n('ShaderNodeCombineXYZ');l(oi,'Random',cx,0);l(oi,'Random',cx,1);l(cx,0,sc_,0);l(tc,'Object',ad,0);l(sc_,0,ad,1);l(ad,0,mp,0)
    a=n('ShaderNodeTexNoise',_Scale=2.2,_Detail=9,_Roughness=.62,_Distortion=1.4);l(mp,0,a,'Vector')
    mp2=n('ShaderNodeMapping');mp2.inputs['Scale'].default_value=(.8,46,46);l(ad,0,mp2,0);b=n('ShaderNodeTexNoise',_Scale=2.5,_Detail=4);l(mp2,0,b,'Vector')
    mx=n('ShaderNodeMath',operation='MULTIPLY_ADD');mx.inputs[1].default_value=.30;l(b,0,mx,0);l(a,0,mx,2)
    r=ramp(n,[(.42,dark),(.60,mid),(.82,light)]);l(mx,0,r,0)
    p=n('ShaderNodeBsdfPrincipled',_Roughness=rough);l(r,0,p,'Base Color');p.inputs['Coat Weight'].default_value=.25;p.inputs['Coat Roughness'].default_value=.22
    rr=ramp(n,[(.3,(.30,)*3),(.8,(.62,)*3)]);l(b,0,rr,0);l(rr,0,p,'Roughness')
    bu=n('ShaderNodeBump',_Strength=.35,_Distance=.02);l(mx,0,bu,'Height');l(bu,0,p,'Normal');l(p,0,o,0);return m
table=wood('table',(.030,.011,.004),(.115,.045,.015),(.24,.105,.038))
frame=wood('frame',(.018,.008,.004),(.055,.024,.010),(.10,.046,.020),.5)
m,n,l,o=mat('glass');p=n('ShaderNodeBsdfPrincipled',_Roughness=.015,_IOR=1.47);p.inputs['Transmission Weight'].default_value=1;p.inputs['Base Color'].default_value=(.97,.99,.98,1)
lp=n('ShaderNodeLightPath');t=n('ShaderNodeBsdfTransparent');t.inputs[0].default_value=(.86,.88,.87,1);mx=n('ShaderNodeMixShader');l(lp,'Is Shadow Ray',mx,0);l(p,0,mx,1);l(t,0,mx,2);l(mx,0,o,0);glass=m
m,n,l,o=mat('chai');g=n('ShaderNodeNewGeometry');no=n('ShaderNodeTexNoise',_Scale=5,_Detail=5,_Distortion=1.2);tc=n('ShaderNodeTexCoord');l(tc,'Object',no,'Vector');r=ramp(n,[(.35,(.40,.235,.145)),(.60,(.49,.305,.200)),(.8,(.62,.43,.30))]);l(no,0,r,0)
p=n('ShaderNodeBsdfPrincipled',_Roughness=.10,_IOR=1.33);l(r,0,p,'Base Color');p.inputs['Subsurface Weight'].default_value=.28;p.inputs['Subsurface Radius'].default_value=(.09,.055,.032);p.inputs['Subsurface Scale'].default_value=1.
bu=n('ShaderNodeBump',_Strength=.05,_Distance=.02);l(no,0,bu,'Height');l(bu,0,p,'Normal');l(p,0,o,0);chai=m
m,n,l,o=mat('foam');p=n('ShaderNodeBsdfPrincipled',_Roughness=.05,_IOR=1.2);p.inputs['Base Color'].default_value=(.95,.80,.62,1);p.inputs['Transmission Weight'].default_value=.30;p.inputs['Subsurface Weight'].default_value=.3;p.inputs['Subsurface Radius'].default_value=(.02,.01,.005);l(p,0,o,0);foam=m
m,n,l,o=mat('wall');no=n('ShaderNodeTexNoise',_Scale=3.2,_Detail=10,_Roughness=.65);r=ramp(n,[(.3,(.050,.034,.024)),(.75,(.105,.072,.050))]);l(no,0,r,0);p=n('ShaderNodeBsdfPrincipled',_Roughness=.9);l(r,0,p,'Base Color');bu=n('ShaderNodeBump',_Strength=.5,_Distance=.05);l(no,0,bu,'Height');l(bu,0,p,'Normal');l(p,0,o,0);wall=m
# ---- table, 1 unit = 10 cm
y=-9.
while y<6.4:
    w=random.uniform(1.25,1.6);box('plank',-14,14,y,min(y+w-.025,6.5),-.45,random.uniform(-.006,.006),table,.022);y+=w
# ---- the cutting-chai glass
R=lambda z:.235+.105*(z/.90)**1.1
prof=[(.002,.0),(.20,.0),(.232,.018)]+[(R(z),z) for z in np.linspace(.04,.90,44)]+[(R(.90)-.008,.912),(R(.90)-.018,.905)]
inner=[(R(z)-.024,z) for z in np.linspace(.89,.12,30)]+[(.19,.085),(.10,.078),(.002,.078)]
no_=len(prof)
def fl(i,z,a):
    if i<3 or i>=no_ or z>.62:return 1.
    k=min(1,(z)/.06)*min(1,(.62-z)/.05);return 1.-.052*k*abs(math.sin(a*6))**.8*1.
G=(0.,0.);lathe('glass',prof+inner,glass,flute=fl,cx=G[0],cy=G[1])
TZ=.745
tp=[(.002,.0795),(.10,.0795),(.189,.0865)]+[(R(z)-.0235,z) for z in np.linspace(.12,TZ,22)]+[(R(TZ)-.034,TZ-.010),(R(TZ)-.06,TZ-.015),(.15,TZ-.016),(.002,TZ-.016)]
lathe('chai',tp,chai,cx=G[0],cy=G[1])
bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=1);s0=bpy.context.object;s0.data.materials.append(foam);s0.data.polygons.foreach_set('use_smooth',[True]*len(s0.data.polygons));sm=s0.data;bpy.data.objects.remove(s0)
for i in range(1500):
    a=random.choice([.5,1.1,2.5,3.9,4.3,5.6])+random.gauss(0,.30) if random.random()<.8 else random.uniform(0,6.283)
    dens=abs(random.gauss(0,.020 if i<1250 else .055));rr=(R(TZ)-.030)-dens;q=min(.0068,random.lognormvariate(-6.05,.42))
    b=bpy.data.objects.new('b',sm);b.scale=(q,q,q*.8);b.location=(rr*math.cos(a),rr*math.sin(a),TZ-.0155+q*.35+max(0,.004-dens)*1.2);sc.collection.objects.link(b)
# ---- a notebook with a hand-drawn curved spacetime
if not os.path.exists(HERE+'/page.png'):
    from PIL import Image,ImageDraw,ImageFilter
    im=Image.new('RGB',(1400,1900),(226,208,174));d=ImageDraw.Draw(im);
    for yy in range(150,1880,62):d.line([(0,yy),(1400,yy)],fill=(196,186,166),width=2)
    ink=(32,28,40);J=lambda:random.gauss(0,1.2)
    def curve(f,ts,w=4):d.line([(f(t)[0]+J(),f(t)[1]+J()) for t in ts],fill=ink,width=w+4,joint='curve')
    dep=lambda x,y:-330/(1+((x)**2+(y)**2)*5.5)**.8
    P=lambda x,y:(700+x*470+y*150,640+y*210-dep(x,y)*1.)
    for u in np.linspace(-1.2,1.2,13):
        curve(lambda t:P(u,t),np.linspace(-1.2,1.2,60),3);curve(lambda t:P(t,u),np.linspace(-1.2,1.2,60),3)
    d.ellipse([655,905,745,995],fill=ink)
    curve(lambda t:(180+t*1040,1330+190*math.sin(t*3.1)*(1-.3*t)),np.linspace(0,1,60),5);d.line([(180,1560),(1240,1560)],fill=ink,width=4);d.line([(180,1560),(180,1160)],fill=ink,width=4)
    im.filter(ImageFilter.GaussianBlur(.8)).save(HERE+'/page.png')
m,n,l,o=mat('page');ti=n('ShaderNodeTexImage');ti.image=bpy.data.images.load(HERE+'/page.png');p=n('ShaderNodeBsdfPrincipled',_Roughness=.8);l(ti,0,p,'Base Color');p.inputs['Subsurface Weight'].default_value=.1;l(p,0,o,0);page=m
m,n,l,o=mat('paper');p=n('ShaderNodeBsdfPrincipled',_Roughness=.85);p.inputs['Base Color'].default_value=(.60,.50,.36,1);l(p,0,o,0);paper=m
def leaf(sx,th):
    nx,ny=30,2;W_,H_=1.45,2.0;v=[];f=[];uv=[]
    for i in range(nx+1):
        for k in range(ny+1):
            t=i/nx;v.append((sx*t*W_,k/ny*H_-H_/2,th+.10*math.sin(math.pi*min(1,t*1.5))*math.exp(-t*2.2)+.004));uv.append((t if sx>0 else 1-t,k/ny))
    for i in range(nx):
        for k in range(ny):
            a=i*(ny+1)+k;q=(a,a+ny+1,a+ny+2,a+1);f.append(q if sx>0 else q[::-1])
    ob=obj('leaf',v,f,page);u=ob.data.uv_layers.new()
    for lo in ob.data.loops:u.data[lo.index].uv=uv[lo.vertex_index]
    return ob
em=bpy.data.objects.new('book',None);sc.collection.objects.link(em)
for sx in(1,-1):
    leaf(sx,.075).parent=em;b=box('pages',0 if sx>0 else -1.45,1.45 if sx>0 else 0,-1,1,.01,.072,paper,.01);b.parent=em
em.location=(1.62,.45,0);em.rotation_euler=(0,0,-.30)
m,n,l,o=mat('brass');p=n('ShaderNodeBsdfPrincipled',_Metallic=1,_Roughness=.24);p.inputs['Base Color'].default_value=(.78,.50,.20,1);l(p,0,o,0);brass=m
m,n,l,o=mat('black');p=n('ShaderNodeBsdfPrincipled',_Roughness=.18);p.inputs['Base Color'].default_value=(.012,.010,.012,1);l(p,0,o,0);black=m
pen=[lathe('pen',[(.001,0),(.012,.10),(.03,.16),(.042,.24),(.044,.8),(.044,.801)],black,48),lathe('ring',[(.046,.78),(.049,.80),(.049,.84),(.046,.86)],brass,48),lathe('cap',[(.044,.86),(.047,.9),(.044,1.32),(.03,1.38),(.001,1.39)],black,48),lathe('nib',[(.001,-.004),(.010,.06),(.02,.13)],brass,24)]
pe=bpy.data.objects.new('pen',None);sc.collection.objects.link(pe)
for q in pen:q.parent=pe
pe.location=(1.25,-.55,.148);pe.rotation_euler=(math.radians(90),0,math.radians(118))
# ---- wall and window
WY=7.;X0,X1,Z0,Z1=-5.2,5.2,.55,8.4
for a in[(-16,X0,-3,14),(X1,16,-3,14),(X0,X1,Z1,14),(X0,X1,-3,Z0)]:box('wall',a[0],a[1],WY,WY+.9,a[2],a[3],wall,0)
F=.24
for a in[(X0,X1,Z0,Z0+F),(X0,X1,Z1-F,Z1),(X0,X0+F,Z0,Z1),(X1-F,X1,Z0,Z1),(-.10,.10,Z0,Z1),(X0,X1,5.55,5.70)]:box('fr',a[0],a[1],WY+.25,WY+.50,a[2],a[3],frame,.03)
box('sill',X0-.3,X1+.3,WY-.55,WY+.3,Z0-.12,Z0+.02,frame,.03)
# ---- mountains
def noise(x,y,s):
    g=np.random.default_rng(s).random((260,260));xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);fx=x-xi;fy=y-yi;fx=fx**3*(fx*(fx*6-15)+10);fy=fy**3*(fy*(fy*6-15)+10);q=lambda a,b:g[(xi+a)%260,(yi+b)%260]
    return (q(0,0)*(1-fx)+q(1,0)*fx)*(1-fy)+(q(0,1)*(1-fx)+q(1,1)*fx)*fy
def ridge(name,y0,y1,hw,top,low,s,m,cx,vw,nx=1100,ny=300,fr=.010):
    X,Y=np.meshgrid(np.linspace(-hw,hw,nx),np.linspace(y0,y1,ny),indexing='ij');h=np.zeros_like(X);a=1.;f=fr;w=np.ones_like(X)
    for o_ in range(8):
        r=1-np.abs(2*noise(X*f+17*o_+s,Y*f+31*o_,s+o_)-1);r=r*r*w;w=np.clip(r*1.7,0,1);h+=a*r;a*=.47;f*=2.07
    env=np.sin(np.pi*np.clip((Y-y0)/(y1-y0),0,1))**.7;h=(h-h.min())/(h.max()-h.min());q_=np.clip(np.abs(X-cx)/vw,0,1);q_=q_*q_*(3-2*q_);Z=low+(top-low)*(.16+.84*q_)*h**1.15*env-6*(1-env)
    V=np.stack([X,Y,Z],-1).reshape(-1,3);i=np.arange((nx-1)*ny).reshape(nx-1,ny)[:,:-1].ravel();Fc=np.stack([i,i+ny,i+ny+1,i+1],1)
    me=bpy.data.meshes.new(name);me.vertices.add(len(V));me.vertices.foreach_set('co',V.ravel().astype(np.float32));me.loops.add(Fc.size);me.loops.foreach_set('vertex_index',Fc.ravel().astype(np.int32));me.polygons.add(len(Fc));me.polygons.foreach_set('loop_start',np.arange(0,Fc.size,4,dtype=np.int32));me.update();me.validate()
    o_=bpy.data.objects.new(name,me);sc.collection.objects.link(o_);me.materials.append(m)
def mount(name,haze,hz):
    m,n,l,o=mat(name);g=n('ShaderNodeNewGeometry');s=n('ShaderNodeSeparateXYZ');l(g,'Normal',s,0);no=n('ShaderNodeTexNoise',_Scale=.16,_Detail=10,_Roughness=.62);l(g,'Position',no,'Vector')
    ad=n('ShaderNodeMath',operation='MULTIPLY_ADD');ad.inputs[1].default_value=.5;l(no,0,ad,0);l(s,2,ad,2);r=ramp(n,[(.86,(.030,.031,.040)),(.99,(.74,.80,.93))]);l(ad,0,r,0)
    p=n('ShaderNodeBsdfDiffuse');l(r,0,p,0);e=n('ShaderNodeEmission');e.inputs[0].default_value=(*hz,1);e.inputs[1].default_value=1;mx=n('ShaderNodeMixShader');mx.inputs[0].default_value=haze;l(p,0,mx,1);l(e,0,mx,2);l(mx,0,o,0);return m
ridge('near',90,330,260,52,-12,3,mount('mn',.06,(.035,.048,.085)),-6,95,fr=.0085)
ridge('far',420,900,700,150,-20,11,mount('mf',.46,(.17,.105,.115)),-30,330,fr=.0036)
# ---- sky: the last minutes before sunrise
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;nt=wd.node_tree;nt.nodes.clear();N_=nt.nodes.new;L=nt.links.new
o=N_('ShaderNodeOutputWorld');bg=N_('ShaderNodeBackground');L(bg.outputs[0],o.inputs[0]);tc=N_('ShaderNodeTexCoord');se=N_('ShaderNodeSeparateXYZ');L(tc.outputs['Generated'],se.inputs[0])
rp=N_('ShaderNodeValToRGB');e=rp.color_ramp.elements;S=[(.0,(1.5,.50,.10)),(.05,(1.35,.52,.13)),(.10,(.62,.23,.10)),(.17,(.17,.105,.135)),(.27,(.030,.040,.092)),(.60,(.004,.007,.024))]
while len(e)<len(S):e.new(.5)
for q,(a,c) in zip(e,S):q.position=a;q.color=(*c,1)
L(se.outputs[2],rp.inputs[0])
vo=N_('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=210;L(tc.outputs['Generated'],vo.inputs['Vector']);st=N_('ShaderNodeValToRGB');st.color_ramp.elements[0].position=.0;st.color_ramp.elements[0].color=(1,1,1,1);st.color_ramp.elements[1].position=.085;st.color_ramp.elements[1].color=(0,0,0,1);L(vo.outputs['Distance'],st.inputs[0])
sp=N_('ShaderNodeSeparateColor');L(vo.outputs['Color'],sp.inputs[0]);pw=N_('ShaderNodeMath');pw.operation='POWER';pw.inputs[1].default_value=7;L(sp.outputs[0],pw.inputs[0]);mr=N_('ShaderNodeMapRange');mr.inputs[1].default_value=.13;mr.inputs[2].default_value=.30;L(se.outputs[2],mr.inputs[0])
a1=N_('ShaderNodeMath');a1.operation='MULTIPLY';L(st.outputs[0],a1.inputs[0]);L(pw.outputs[0],a1.inputs[1]);a2=N_('ShaderNodeMath');a2.operation='MULTIPLY';L(a1.outputs[0],a2.inputs[0]);L(mr.outputs[0],a2.inputs[1]);a3=N_('ShaderNodeMath');a3.operation='MULTIPLY';a3.inputs[1].default_value=6.;L(a2.outputs[0],a3.inputs[0])
ad=N_('ShaderNodeMix');ad.data_type='RGBA';ad.blend_type='ADD';ad.inputs[0].default_value=1;L(rp.outputs[0],ad.inputs[6]);L(a3.outputs[0],ad.inputs[7]);L(ad.outputs[2],bg.inputs[0]);bg.inputs[1].default_value=1.
# ---- light
def area(loc,look,size,en,col,sy=None,gl=True):
    d=bpy.data.lights.new('a','AREA');d.energy=en;d.color=col;d.size=size
    if sy:d.shape='RECTANGLE';d.size_y=sy
    o=bpy.data.objects.new('a',d);o.location=loc;o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;o.visible_glossy=gl;sc.collection.objects.link(o);return o
area((-4.4,-1.6,4.6),(0,0,.3),.8,120,(1.,.64,.34))
kl=area((-1.6,1.9,2.3),(0,0,.7),.7,16,(1.,.80,.60),None,True)
area((-7.5,3.0,5.5),(-3,7,3.5),1.2,70,(1.,.55,.25),None,False)
area((8,2.5,5.5),(4,7,3.5),1.2,26,(1.,.55,.25),None,False)
area((0,6.7,3.6),(0,-1,.2),8,60,(.46,.58,1.),5,False)
area((2.6,6.6,1.6),(0,0,.6),2.4,46,(1.,.46,.18),.7,False)
s_=bpy.data.lights.new('sun','SUN');s_.energy=1.1;s_.color=(1,.50,.26);s_.angle=.02;so=bpy.data.objects.new('sun',s_);so.rotation_euler=(math.radians(83),0,math.radians(62));sc.collection.objects.link(so)
# ---- steam: thin sheets of moving noise, lit by the window
m,n,l,o=mat('steam');tc=n('ShaderNodeTexCoord');uvs=n('ShaderNodeSeparateXYZ');l(tc,'UV',uvs,0);oi=n('ShaderNodeObjectInfo')
mp=n('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.25,1.75,1);l(tc,'UV',mp,0);loc=mp.inputs['Location']
for f_,v_ in((1,(0,0,0)),(N,(.10,-1.9,0))):loc.default_value=v_;loc.keyframe_insert('default_value',frame=f_)
wp=n('ShaderNodeTexNoise',noise_dimensions='4D',_Scale=1.35,_Detail=1.5);l(mp,0,wp,'Vector');W4=wp.inputs['W']
for f_,v_ in((1,0),(N,1.1)):W4.default_value=v_;W4.keyframe_insert('default_value',frame=f_)
su=n('ShaderNodeVectorMath',operation='SUBTRACT');su.inputs[1].default_value=(.5,.5,.5);l(wp,1,su,0);sl=n('ShaderNodeVectorMath',operation='SCALE');sl.inputs['Scale'].default_value=2.1;l(su,0,sl,0);av=n('ShaderNodeVectorMath',operation='ADD');l(mp,0,av,0);l(sl,0,av,1)
no=n('ShaderNodeTexNoise',noise_dimensions='4D',_Scale=1.5,_Detail=2.6,_Roughness=.4);l(av,0,no,'Vector')
rw=n('ShaderNodeMath',operation='MULTIPLY');rw.inputs[1].default_value=9;l(oi,'Random',rw,0);l(rw,0,no,'W')
# filament: bright where noise is near one half
ab=n('ShaderNodeMath',operation='SUBTRACT');ab.inputs[1].default_value=.5;l(no,0,ab,0);ab2=n('ShaderNodeMath',operation='ABSOLUTE');l(ab,0,ab2,0);rf=ramp(n,[(.0,(1,1,1)),(.06,(.42,.42,.42)),(.20,(.0,.0,.0))]);l(ab2,0,rf,0)
ux=ramp(n,[(.10,(0,0,0)),(.42,(1,1,1)),(.58,(1,1,1)),(.90,(0,0,0))]);l(uvs,0,ux,0);uy=ramp(n,[(.0,(.55,)*3),(.06,(1,1,1)),(.38,(.66,)*3),(.96,(0,0,0))]);l(uvs,1,uy,0)
q1=n('ShaderNodeMath',operation='MULTIPLY');l(rf,0,q1,0);l(ux,0,q1,1);q2=n('ShaderNodeMath',operation='MULTIPLY');l(q1,0,q2,0);l(uy,0,q2,1);q3=n('ShaderNodeMath',operation='MULTIPLY');q3.inputs[1].default_value=.19;l(q2,0,q3,0)
so_=q3.inputs[1]
for f_,v_ in((int(N*.70),.19),(int(N*.95),0.)):so_.default_value=v_;so_.keyframe_insert('default_value',frame=f_)
e=n('ShaderNodeEmission');e.inputs[0].default_value=(.86,.84,.90,1);e.inputs[1].default_value=.62;t=n('ShaderNodeBsdfTransparent');mx=n('ShaderNodeMixShader');l(q3,0,mx,0);l(t,0,mx,1);l(e,0,mx,2);l(mx,0,o,0);steam=m
for i in range(4):
    H_,W_=2.3,.62+.12*i;v=[(-W_/2,0,0),(W_/2,0,0),(W_/2,0,H_),(-W_/2,0,H_)];ob=obj('steam',v,[(0,1,2,3)],steam,False);u=ob.data.uv_layers.new()
    for lo,c in zip(ob.data.loops,[(0,0),(1,0),(1,1),(0,1)]):u.data[lo.index].uv=c
    ob.location=(random.uniform(-.05,.05),-.12+i*.08,TZ-.01);ob.rotation_euler=(0,0,random.uniform(-.25,.25));ob.visible_shadow=False;ob.visible_glossy=False;ob.visible_diffuse=False
# ---- one camera move: from the surface of the chai to the horizon
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);sc.collection.objects.link(cam);sc.camera=cam;cd.dof.use_dof=True;cd.sensor_width=36;cd.clip_end=3000
K=[(0,(.30,-.98,1.22),(.0,.10,.735),58,1.12,.9),(.42,(.12,-2.6,1.45),(-.30,.5,.90),46,2.75,1.6),(1,(-.62,-6.7,2.2),(-3.45,7,1.92),29,13.5,2.2)]
def ease(t):return t*t*t*(t*(6*t-15)+10)
def cr(t,j):
    # smooth curve through the three keys
    a,b,c=[np.array(k[j],float) for k in K];m_=K[1][0]
    L0=(t-m_)*(t-1)/(m_);L1=t*(t-1)/(m_*(m_-1));L2=t*(t-m_)/(1-m_);return a*L0+b*L1+c*L2
for f_ in range(1,N+1):
    t=.42*ease((f_-1)/(N-1))+.58*(f_-1)/(N-1);P_=Vector(cr(t,1));Q_=Vector(cr(t,2));cam.location=P_;cam.rotation_euler=(Q_-P_).to_track_quat('-Z','Y').to_euler();cd.lens=float(np.interp(t,[0,.42,1],[58,46,29]))
    near=(Vector((0,-.05,.76))-P_).length;fo=ease(min(1,max(0,(t-.50)/.40)));cd.dof.focus_distance=math.exp(math.log(near)*(1-fo)+math.log(60)*fo);cd.dof.aperture_fstop=float(np.interp(t,[0,.42,.75,1],[1.4,.8,.42,.5]))
    for o_,p_ in((cam,'location'),(cam,'rotation_euler'),(cd,'lens'),(cd.dof,'focus_distance'),(cd.dof,'aperture_fstop')):o_.keyframe_insert(p_,frame=f_)
# ---- render
r=sc.render;r.engine='CYCLES';c=sc.cycles;c.device='CPU';c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE'
if os.environ.get('GPU'):
    pr=bpy.context.preferences.addons['cycles'].preferences
    for t_ in('OPTIX','CUDA'):
        try:pr.compute_device_type=t_;pr.get_devices()
        except Exception as e_:print(e_);continue
        if any(d_.type==t_ for d_ in pr.devices):break
    for d_ in pr.devices:d_.use=d_.type!='CPU';print('DEVICE',d_.name,d_.type,d_.use)
    c.device='GPU'
c.seed=0
c.max_bounces=8;c.transmission_bounces=8;c.transparent_max_bounces=12;c.diffuse_bounces=3;c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=4;c.use_adaptive_sampling=True;c.adaptive_threshold=.05;r.use_persistent_data=True
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - High Contrast';EXPO=lambda f_:.62+.30*(1-min(1,(f_-1)/45))
W=int(A[2] if MODE=='still' else A[3]);r.resolution_x=W;r.resolution_y=int(W*9/16)//2*2;c.samples=int(A[3] if MODE=='still' else A[4]);r.image_settings.file_format='PNG'
import time
fr=[int(x) for x in A[1].split(',')] if MODE=='still' else range(int(A[1]),int(A[2])+1,STEP)
for f_ in fr:
    t0=time.time();sc.frame_set(f_);sc.view_settings.exposure=EXPO(f_);r.filepath=HERE+f'/{"f" if MODE=="still" else "an"}/{f_:03d}.png';bpy.ops.render.render(write_still=True);print('FRAME',f_,round(time.time()-t0,1),flush=True)

# Turntable frames for the industry pages. Run: python plant.py turbine|gearbox outdir W H samples frames [first last]  (needs the bpy package)
# turbine: steam turbine with the upper casing lifted off, driving a generator. gearbox: motor, coupling and open helical gear unit.
import bpy,math,sys
from mathutils import Vector
KIND,OUT,W,H,SMP,N=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:7]);F0,F1=(int(sys.argv[7]),int(sys.argv[8])) if len(sys.argv)>8 else (0,N)
bpy.ops.wm.read_factory_settings(use_empty=True);C=bpy.context;sc=C.scene;V=Vector
def mat(n,col,met,ro,grime=.2,bump=.05,sc_=6):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Metallic'].default_value=met
    tc=t.nodes.new('ShaderNodeTexCoord');no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=sc_;no.inputs['Detail'].default_value=8;t.links.new(tc.outputs['Object'],no.inputs['Vector'])
    r=t.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.32;e[1].position=.66;e[0].color=(*[c*(1-grime) for c in col],1);e[1].color=(*col,1);t.links.new(no.outputs['Fac'],r.inputs[0]);t.links.new(r.outputs[0],b.inputs['Base Color'])
    q=t.nodes.new('ShaderNodeMapRange');q.inputs['To Min'].default_value=ro*1.25;q.inputs['To Max'].default_value=ro*.8;t.links.new(no.outputs['Fac'],q.inputs[0]);t.links.new(q.outputs[0],b.inputs['Roughness'])
    n2=t.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=70;t.links.new(tc.outputs['Object'],n2.inputs['Vector']);bu=t.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=bump;bu.inputs['Distance'].default_value=.01;t.links.new(n2.outputs['Fac'],bu.inputs['Height']);t.links.new(bu.outputs[0],b.inputs['Normal']);return m
steel=mat('steel',(.62,.63,.65),1,.24,.18,.02);blade=mat('blade',(.72,.72,.73),1,.2,.12,.01);cast=mat('cast',(.075,.16,.2),.1,.42,.25,.25);inner=mat('inner',(.32,.31,.3),.85,.45,.3,.1);dark=mat('dark',(.05,.055,.06),.4,.45,.3,.1);grey=mat('grey',(.4,.43,.45),.1,.4,.2,.2);conc=mat('conc',(.2,.2,.195),0,.9,.25,.3);red=mat('red',(.42,.02,.03),.1,.38,.2,.1);hous=mat('hous',(.07,.115,.13),.15,.42,.25,.25);oil=mat('oil',(.55,.27,.03),0,.06,.05,0);rubber=mat('rubber',(.02,.02,.022),0,.75,.3,.3)
def fin(o,m,bev=.012,smooth=True):
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons: p.use_smooth=len(p.vertices)==4
    if bev: q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=2;q.limit_method='ANGLE'
    return o
def cyl(a,b,r,m,v=72,bev=.012,r2=None):
    a,b=V(a),V(b);d=b-a;bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2,rotation=d.to_track_quat('Z','Y').to_euler());return fin(C.object,m,bev)
def box(c,s,m,rot=(0,0,0),bev=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot);o=C.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,m,bev,False)
def mesh(n,vs,fs,m,bev=0,smooth=False):
    d=bpy.data.meshes.new(n);d.from_pydata(vs,[],fs);d.update();o=bpy.data.objects.new(n,d);sc.collection.objects.link(o);d.materials.append(m)
    if smooth:
        for p in d.polygons:p.use_smooth=True
    if bev: q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=2;q.limit_method='ANGLE'
    return o
# half shell (lower casing) following a radius profile along x: outside, inside and the flat split flange
def shell(prof,th,m,fl=.16,seg=48):
    vs=[];fs=[];k=seg+1
    for x,r in prof:
        for R in (r+th,r):
            for i in range(k): t=math.pi+math.pi*i/seg;vs.append((x,R*math.cos(t),R*math.sin(t)))
    w=2*k
    for j in range(len(prof)-1):
        for i in range(seg):
            a=j*w+i;fs.append((a,a+1,a+w+1,a+w));a+=k;fs.append((a+1,a,a+w,a+w+1))
        for e in (0,seg): a=j*w+e;fs.append((a,a+w,a+w+k,a+k))
    for j in (0,len(prof)-1):
        for i in range(seg): a=j*w+i;fs.append((a,a+1,a+k+1,a+k))
    o=mesh('shell',vs,fs,m)
    for s in (-1,1):
        fv=[];ff=[]
        for x,r in prof:
            for y,z in ((r+.01,0),(r+th+fl,0),(r+th+fl,-.13),(r+.01,-.13)): fv.append((x,s*y,z))
        for j in range(len(prof)-1):
            for q in range(4): a=j*4;ff.append((a+q,a+(q+1)%4,a+4+(q+1)%4,a+4+q))
        ff+=[(0,1,2,3),tuple(len(fv)-4+q for q in range(4))];mesh('fl',fv,ff,steel if m is inner else m,.008)
        x=prof[0][0]+.1
        while x<prof[-1][0]-.05:
            j=max(i for i,p in enumerate(prof) if p[0]<=x);j=min(j,len(prof)-2);(xa,ra),(xb,rb)=prof[j],prof[j+1];r=ra+(rb-ra)*(x-xa)/(xb-xa);y=s*(r+th+fl*.55);cyl((x,y,0),(x,y,.09),.032,steel,6,.004);cyl((x,y,.09),(x,y,.17),.018,steel,16,0);x+=.17
    return o
def disc(x,r0,r1,n,w,tw,par):   # one row of twisted turbine blades with a shroud band
    vs=[];fs=[];sec=[(-.5,0),(-.22,.17),(.12,.16),(.5,0),(.12,.05),(-.22,.05)]
    for i in range(n):
        a=2*math.pi*i/n;b0=len(vs)
        for q in range(5):
            f=q/4;r=r0+(r1-r0)*f;g=tw*(.45+f*.9);ch=w*(1-.18*f)
            for u,h in sec:
                X=ch*(u*math.cos(g)-h*math.sin(g));T=ch*(u*math.sin(g)+h*math.cos(g));t=a+T/r;vs.append((x+X,r*math.cos(t),r*math.sin(t)))
        for q in range(4):
            for e in range(6): p=b0+q*6;fs.append((p+e,p+(e+1)%6,p+6+(e+1)%6,p+6+e))
        fs.append(tuple(b0+24+e for e in range(6)))
    o=mesh('bl',vs,fs,blade);o.parent=par
    d=cyl((x-w*.42,0,0),(x+w*.42,0,0),r0+.004,steel,96,.01);d.parent=par
    return o
def gear(c,z,mod,w,hel,par,m=steel,ph=0):   # helical gear, axis y
    R=z*mod/2;pf=[(-.5,R-1.2*mod),(-.27,R-1.15*mod),(-.235,R-.2*mod),(-.12,R+.92*mod),(.12,R+.92*mod),(.235,R-.2*mod),(.27,R-1.15*mod)];L=9;vs=[];fs=[];k=z*len(pf)
    for l in range(L):
        y=-w/2+w*l/(L-1)
        for i in range(z):
            for u,r in pf: t=2*math.pi*(i+u+ph)/z+math.tan(hel)*y/R;vs.append((r*math.cos(t),y,r*math.sin(t)))
    for l in range(L-1):
        for i in range(k): a=l*k;fs.append((a+i,a+(i+1)%k,a+k+(i+1)%k,a+k+i))
    r0=R*.86-1.2*mod
    for l,y in ((0,-w/2),(L-1,w/2)):
        b=len(vs);vs+=[(r0*math.cos(2*math.pi*i/k),y,r0*math.sin(2*math.pi*i/k)) for i in range(k)]
        for i in range(k): fs.append((l*k+i,l*k+(i+1)%k,b+(i+1)%k,b+i))
    o=mesh('gear',vs,fs,m);o.location=c;o.parent=par
    for y0,y1,r in ((-w*.42,w*.42,r0+.01),(-w*.56,w*.56,max(R*.34,.07))): d=cyl(V(c)+V((0,y0,0)),V(c)+V((0,y1,0)),r,m,96,.01);d.parent=o;d.matrix_parent_inverse=o.matrix_basis.inverted()
    return o
spin=[]
def motor(x0,x1,z,r,y=0,axis='x'):
    cyl((x0,y,z),(x1,y,z),r,grey,96,.03);n=44
    for i in range(n):
        t=2*math.pi*i/n
        if abs(math.sin(t)+1)<.12: continue
        box(((x0+x1)/2,y+math.cos(t)*(r+.03),z+math.sin(t)*(r+.03)),((x1-x0)*.8,.09,.018),grey,(t,0,0),.003)
    for x in (x0,x1): cyl((x-.05,y,z),(x+.05,y,z),r+.07,grey,96,.02)
    cyl((x0-.34,y,z),(x0-.05,y,z),r+.03,dark,96,.05)
    box(((x0+x1)/2,y-r-.12,z+.12),(.46,.3,.36),grey)
    for x in (x0+.2,x1-.2): box((x,y,z-r-.05),(.26,2*r+.24,.16),grey)
if KIND=='turbine':
    rot=bpy.data.objects.new('rotor',None);sc.collection.objects.link(rot);spin.append((rot,'x',1))
    s=cyl((-3.1,0,0),(3.2,0,0),.17,steel,96);s.parent=rot
    R=[(-1.95+.27*i,.36+.012*i,.52+.052*i+.0052*i*i) for i in range(12)]
    for i,(x,a,b) in enumerate(R): disc(x,a,b,[54,54,56,56,58,58,60,60,56,54,50,46][i],.13+.007*i,.75-.02*i,rot)
    d=cyl((-2.1,0,0),(1.2,0,0),.31,steel,96,.01,.42);d.parent=rot
    prof=[(-2.35,.4),(-2.2,.62)]+[(x,b+.05) for x,a,b in R]+[(1.35,1.85),(2.0,1.9),(2.15,1.5)]
    shell(prof,.13,cast)
    # fixed vane carriers between the rotor rows
    for i in range(11):
        x=(R[i][0]+R[i+1][0])/2;r=(R[i][2]+R[i+1][2])/2+.05;shell([(x-.028,r-.13),(x+.028,r-.13)],.13,inner,0,40)
    for x in (-2.75,2.6):
        box((x,0,-.55),(.62,.95,1.1),cast,bev=.05);cyl((x-.27,0,0),(x+.27,0,0),.36,cast,64,.03);cyl((x-.3,0,0),(x+.3,0,0),.24,steel,64,.01)
        for y in (-.4,.4): cyl((x,y,0),(x,y,.12),.05,steel,6,.005)
    # oil lines to the bearings
    def pipe(ps,r,m):
        cu=bpy.data.curves.new('p','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=6;q=cu.splines.new('BEZIER');q.bezier_points.add(len(ps)-1)
        for b,p in zip(q.bezier_points,ps): b.co=p;b.handle_left_type=b.handle_right_type='AUTO'
        o=bpy.data.objects.new('p',cu);sc.collection.objects.link(o);cu.materials.append(m)
    for x in (-2.75,2.6): pipe([(x,-.48,-.35),(x,-.8,-.4),(x,-.85,-.8),(x,-.85,-1.5)],.05,red)
    pipe([(-3.2,-.85,-1.42),(0,-.85,-1.42),(3.6,-.85,-1.42)],.06,red)
    cyl((-1.9,-1.9,-.95),(-1.9,-.3,-.55),.24,grey,64);cyl((-1.9,-1.95,-.962),(-1.9,-1.83,-.933),.36,grey,64)
    # coupling and generator
    for x in (3.12,3.24): c=cyl((x-.05,0,0),(x+.05,0,0),.34,steel,64);c.parent=rot
    for i in range(10): t=2*math.pi*i/10;b=cyl((3.02,.26*math.cos(t),.26*math.sin(t)),(3.34,.26*math.cos(t),.26*math.sin(t)),.03,dark,6,.003);b.parent=rot
    g=cyl((3.2,0,0),(3.8,0,0),.17,steel,64);g.parent=rot
    cyl((3.75,0,0),(6.3,0,0),1.05,cast,128,.05)
    for x in (3.8,4.42,5.04,5.66,6.26): cyl((x-.045,0,0),(x+.045,0,0),1.13,cast,128,.02)
    box((5.03,0,1.12),(1.7,1.0,.42),cast,bev=.05)
    for i in range(9): box((4.4+i*.16,-.51,1.12),(.07,.03,.26),dark,bev=0)
    box((5.03,0,-1.0),(2.6,1.9,.5),cast,bev=.04);cyl((6.3,0,0),(6.75,0,0),.42,cast,64,.04)
    box((1.7,0,-1.62),(10.2,3.4,.26),conc,bev=.03)
    for x in (-1.9,0,1.7): box((x,0,-1.35),(.35,2.4,.5),cast)
    box((1.65,0,-1.55),(.9,3.2,.2),dark)
    tgt,dist,hgt,a0,a1,lens=V((1.55,0,-.12)),14.6,5.2,-118,-72,42
else:
    z=0;par=bpy.data.objects.new('g',None);sc.collection.objects.link(par);mod=.052
    # shafts lie on y; the motor sits on the input shaft's line
    z1,z2,z3,z4=21,51,23,57;a=(z1+z2)*mod/2;b=(z3+z4)*mod/2;X1,X2,X3=-1.45,-1.45+a,-1.45+a+b
    g1=gear((X1,.42,z),z1,mod,.56,.3,par);g2=gear((X2,.42,z),z2,mod,.54,-.3,par);g3=gear((X2,-.32,z),z3,mod,.72,-.24,par);g4=gear((X3,-.32,z),z4,mod,.7,.24,par)
    r1=1;r2=-z1/z2;r3=r2;r4=-r2*z3/z4*1
    spin+= [(g1,'y',r1),(g2,'y',r2),(g3,'y',r3),(g4,'y',-r3*z3/z4)]
    for x,g,ra,y0,y1 in ((X1,g1,.13,-1.0,2.0),(X2,g2,.17,-1.0,1.0),(X3,g4,.25,-2.1,1.0)):
        s=cyl((x,y0,z),(x,y1,z),ra,steel,72)
        for y in (-.86,.86):
            cyl((x,y-.07,z),(x,y+.07,z),ra+.17,dark,72);cyl((x,y-.085,z),(x,y+.085,z),ra+.13,steel,72);cyl((x,y-.09,z),(x,y+.09,z),ra+.06,dark,72)
            for i in range(12): t=2*math.pi*i/12;cyl((x+math.cos(t)*(ra+.095),y-.095,math.sin(t)*(ra+.095)),(x+math.cos(t)*(ra+.095),y+.095,math.sin(t)*(ra+.095)),.03,blade,16,0)
    xl,xr=X1-.75,X3+z4*mod/2+.3;D=z4*mod/2+.28
    # lower housing half: walls up to the shaft line, oil in the sump
    for y in (-.86,.86):
        box(((xl+xr)/2,y,-D/2-.13),(xr-xl,.2,D-.06),hous,bev=.03)
        for x,ra in ((X1,.13),(X2,.17),(X3,.25)): shell_y=cyl((x,y-.2*(1 if y>0 else 1),z-.001),(x,y+.2,z-.001),.001,hous,8,0)
        x=xl+.2
        while x<xr: box((x,y*1.13,-D/2-.2),(.06,.09,D-.3),hous,bev=.01);x+=.62
    for x in (xl,xr): box((x,0,-D/2-.13),(.2,1.92,D-.06),hous,bev=.03)
    # split flange with bolts, open at the bearings
    seg=[];x=xl-.16
    for bx,ra in ((X1,.33),(X2,.37),(X3,.45)): seg.append((x,bx-ra));x=bx+ra
    seg.append((x,xr+.16))
    for x in (xl-.05,xr+.05):
        for y in (-.93,.93): box((x,y,-.055),(.33,.37,.122),hous,bev=.015)
    for y in (-.93,.93):
        for p,q in seg:
            if q-p>.05: box(((p+q)/2,y,-.06),(q-p,.36,.12),hous,bev=.015)
            n=max(1,int((q-p)/.34))
            for i in range(n): xx=p+(q-p)*(i+.5)/n;cyl((xx,y*1.06,0),(xx,y*1.06,.07),.05,steel,6,.005)
        for bx,ra in ((X1,.33),(X2,.37),(X3,.45)): box((bx,y,-ra-.12),(2*ra+.08,.36,.24),hous,bev=.02)
    for x in (xl-.05,xr+.05): box((x,0,-.06),(.32,2.2,.12),hous,bev=.015)
    box(((xl+xr)/2,0,-D*.66),(xr-xl-.1,1.6,.02),oil,bev=0);box(((xl+xr)/2,0,-D-.2),(xr-xl+.5,2.5,.18),hous,bev=.03)
    # coupling, motor turned onto the y axis
    for y in (1.35,1.5): c=cyl((X1,y-.06,0),(X1,y+.06,0),.3,steel if y<1.4 else dark,72)
    cyl((X1,1.38,0),(X1,1.47,0),.27,red,72);
    r=.72;y0,y1=2.0,4.0;cyl((X1,y0,0),(X1,y1,0),r,grey,96,.03)
    for i in range(48):
        t=2*math.pi*i/48
        if math.sin(t)<-.82: continue
        box((X1+math.cos(t)*(r+.035),(y0+y1)/2,math.sin(t)*(r+.035)),(.1,1.7,.02),grey,(0,-t,0),.003)
    for y in (y0,y1): cyl((X1,y-.06,0),(X1,y+.06,0),r+.09,grey,96,.02)
    cyl((X1,y1+.05,0),(X1,y1+.45,0),r+.05,dark,96,.06);box((X1-.05,2.75,r+.2),(.5,.62,.3),grey)
    for y in (2.3,3.7): box((X1,y,-r-.2),(1.5,.3,.5),grey)
    box((X1,3.0,-1.52),(1.9,2.7,1.2),conc,bev=.04)
    c=cyl((X3,-2.2,0),(X3,-1.75,0),.52,steel,72,.02)
    for i in range(12): t=2*math.pi*i/12;cyl((X3+.4*math.cos(t),-2.25,.4*math.sin(t)),(X3+.4*math.cos(t),-2.18,.4*math.sin(t)),.05,dark,6,.004)
    tgt,dist,hgt,a0,a1,lens=V((.05,.75,-.35)),12.5,6.4,-128,-80,46
bpy.ops.mesh.primitive_plane_add(size=80,location=(0,0,-1.75 if KIND=='turbine' else -D-.29));C.object.is_shadow_catcher=True
def light(loc,to,e,sx,sy,col=(1,1,1)):
    d=bpy.data.lights.new('l','AREA');d.shape='RECTANGLE';d.energy=e;d.size=sx;d.size_y=sy;d.color=col;o=bpy.data.objects.new('l',d);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(V(to)-V(loc)).to_track_quat('-Z','Y').to_euler()
light((-5,-8,9),tgt,1500,7,2.5,(1,.96,.9));light((9,-6,5),tgt,700,2,6,(.85,.92,1));light((2,8,8),tgt,1500,9,2,(.8,.9,1));light((2,-3,11),tgt,700,10,1.2)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.45,.52,.6,1);bg.inputs[1].default_value=.32
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);sc.collection.objects.link(cam);cd.lens=lens;sc.camera=cam
r=sc.render;r.engine='CYCLES';sc.cycles.samples=SMP;sc.cycles.use_denoising=True;r.use_persistent_data=True;r.film_transparent=True;r.resolution_x=W;r.resolution_y=H;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';r.image_settings.color_mode='RGBA'
from bpy_extras.object_utils import world_to_camera_view as pv
PTS=dict(bearing=(2.6,0,.3),oil=(-2.75,-.85,-.6),blades=(.2,-.3,1.0),generator=(5.0,-1.0,.3)) if KIND=='turbine' else dict(gear=(X3,-.6,1.2),bearing=(X2,-.9,.2),motor=(X1,2.9,.75))
for f in range(F0,F1):
    u=f/(N-1) if N>1 else .5;a=math.radians(a0+(a1-a0)*u);cam.location=tgt+V((math.cos(a)*dist,math.sin(a)*dist,hgt));cam.rotation_euler=(tgt-cam.location).to_track_quat('-Z','Y').to_euler()
    for o,ax,k in spin: setattr(o.rotation_euler,ax,k*u*math.radians(300 if KIND!='turbine' else 90))
    C.view_layer.update()
    if f in (0,N//2,N-1):
        for n,p in PTS.items(): v=pv(sc,cam,V(p));print('PT',f,n,round(v.x*100,1),round((1-v.y)*100,1),flush=True)
    r.filepath=f'{OUT}/{f:03d}.png';bpy.ops.render.render(write_still=True)

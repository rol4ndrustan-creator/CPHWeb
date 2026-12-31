# Nickel smelter illustration. Run: python kiln.py out.png 1920 860 40 (needs the bpy package).
import bpy,math,sys,random
from mathutils import Vector
W,H,SMP=int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;C=bpy.context
def mat(n,col,met,ro,grime=.35):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF']
    b.inputs['Metallic'].default_value=met
    no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=1.6;no.inputs['Detail'].default_value=9
    tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],no.inputs['Vector'])
    r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.68
    r.color_ramp.elements[0].color=(*[c*(1-grime) for c in col],1);r.color_ramp.elements[1].color=(*col,1)
    t.links.new(no.outputs['Fac'],r.inputs[0]);t.links.new(r.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=ro
    bu=t.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.12;n2=t.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=25;t.links.new(tc.outputs['Object'],n2.inputs['Vector']);t.links.new(n2.outputs['Fac'],bu.inputs['Height']);t.links.new(bu.outputs[0],b.inputs['Normal'])
    return m
shell=mat('shell',(.36,.25,.19),.55,.55,.5);steel=mat('steel',(.45,.46,.48),.9,.35,.4);dark=mat('dark',(.10,.11,.125),.5,.5);grey=mat('grey',(.42,.45,.48),.35,.5)
conc=mat('conc',(.5,.49,.46),0,.9,.25);yel=mat('yel',(.75,.45,.03),.1,.5,.3);red=mat('red',(.45,.03,.03),.2,.5,.3);graph=mat('graph',(.035,.035,.04),.2,.6)
hot=bpy.data.materials.new('hot');hot.use_nodes=True;b=hot.node_tree.nodes['Principled BSDF'];b.inputs['Emission Color'].default_value=(1,.23,.03,1);b.inputs['Emission Strength'].default_value=3.2
def fin(o,m,bev=.02):
    o.data.materials.append(m)
    if bev: q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=2;q.limit_method='ANGLE'
    return o
def cyl(a,b,r,m,v=64,bev=.02,r2=None):
    a,b=Vector(a),Vector(b);d=b-a
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2,rotation=d.to_track_quat('Z','Y').to_euler())
    o=C.object
    for p in o.data.polygons: p.use_smooth=len(p.vertices)==4
    return fin(o,m,bev)
def box(c,s,m,rot=(0,0,0),bev=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot);o=C.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,m,bev)
def rail(a,b,h=.55,n=8):
    a,b=Vector(a),Vector(b)
    for z in (h,h*.55): cyl(a+Vector((0,0,z)),b+Vector((0,0,z)),.016,yel,8,0)
    for i in range(n+1): p=a.lerp(b,i/n);cyl(p,p+Vector((0,0,h)),.016,yel,8,0)
# rotary drum on riding rings, support rollers, girth gear and drive
def drum(x0,x1,z0,z1,r,rings,gear,y=0,sh=shell):
    f=lambda x:z0+(z1-z0)*(x-x0)/(x1-x0);A=lambda x:Vector((x,y,f(x)));u=(A(x1)-A(x0)).normalized()
    cyl(A(x0),A(x1),r,sh,96)
    x=x0+.5
    while x<x1-.2: cyl(A(x)-u*.018,A(x)+u*.018,r+.012,steel,96,0);x+=.95
    for X in rings:
        cyl(A(X)-u*.17,A(X)+u*.17,r+.16,steel,96,.03)
        cyl(A(X)-u*.3,A(X)+u*.3,r+.05,dark,96)
        for s in (-1,1):
            a=math.radians(32);R=.3;p=A(X)+Vector((0,s*math.sin(a)*(r+.16+R),-math.cos(a)*(r+.16+R)))
            cyl(p-u*.23,p+u*.23,R,steel,48,.03);cyl(p-u*.5,p+u*.5,.08,dark,24)
            for e in (-.42,.42): box(p+u*e+Vector((0,0,-.09)),(.18,.36,.34),grey)
        base=f(X)-math.cos(math.radians(32))*(r+.46)-.27
        box((X,y,base-.05),(1.35,2*r+1.5,.1),dark);box((X,y,(base-.1)/2),(1.15,2*r+1.3,base-.1),conc,bev=.05)
    if gear:
        p=A(gear);cyl(p-u*.12,p+u*.12,r+.2,dark,96)
        n=72
        for i in range(n):
            t=2*math.pi*i/n;box(p+Vector((0,math.cos(t)*(r+.23),math.sin(t)*(r+.23))),(.24,.045,.1),steel,(t-math.pi/2,0,0),0)
        q=p+Vector((0,-(r+.52),-.55));cyl(q-u*.18,q+u*.18,.24,steel,32)
        cyl(q,q+Vector((1.1,0,0)),.07,steel,24);bz=q.z
        box(q+Vector((1.35,0,-.02)),(.75,.6,.7),grey);cyl(q+Vector((1.7,0,.05)),q+Vector((2.0,0,.05)),.09,steel,24)
        cyl(q+Vector((2.0,0,.05)),q+Vector((2.95,0,.05)),.29,dark,40)
        for k in range(8): cyl(q+Vector((2.1+k*.1,0,.05)),q+Vector((2.13+k*.1,0,.05)),.32,dark,40,0)
        box((q.x+1.9,q.y,(bz-.4)/2),(2.9,1.0,bz-.4),conc,bev=.05)
    return A
# rotary dryer (left), kiln (centre), electric furnace (right)
drum(-10.6,-5.6,2.15,1.95,.72,[-9.6,-6.7],-8.3,y=.2)
box((-11.0,.2,1.6),(1.0,2.0,3.2),grey,bev=.05);cyl((-11.0,.2,3.2),(-11.0,.2,5.0),.28,grey);
box((-5.15,.2,1.6),(1.1,2.1,3.2),grey,bev=.05)
drum(-3.6,5.2,3.35,2.7,.98,[-2.4,.9,4.1],-.7)
box((-4.05,0,2.6),(1.1,2.6,3.6),dark,bev=.05);box((-4.05,0,.4),(1.0,2.4,.8),conc)
# gas duct, cyclones and stack behind the feed end
cyl((-4.05,.2,4.3),(-4.05,1.6,5.4),.3,grey);cyl((-4.05,1.6,5.4),(-2.6,2.6,5.4),.3,grey)
for x in (-2.6,-1.5): cyl((x,2.6,4.2),(x,2.6,5.9),.48,grey);cyl((x,2.6,2.7),(x,2.6,4.2),.12,grey,48,.02,.48);
for x in (-3.0,-2.2,-1.1):
    for y in (2.1,3.1): cyl((x,y,0),(x,y,4.3),.05,dark,12,0)
cyl((-.1,3.2,0),(-.1,3.2,7.6),.36,grey,64,.02,.27)
for z in (6.4,7.0): cyl((-.1,3.2,z),(-.1,3.2,z+.3),.31,red,64,0)
cyl((-1.5,2.6,5.6),(-.1,3.2,5.6),.24,grey)
# conveyor from dryer to kiln feed
a,b=Vector((-5.0,-1.2,.9)),Vector((-4.1,-1.0,4.6))
def conv(a,b,w=.6):
    d=b-a;q=d.to_track_quat('X','Z').to_euler();c=(a+b)/2;box(c,(d.length,w,.08),graph,q,0)
    for s in (-1,1): off=Vector((0,s*w/2,0));cyl(a+off,b+off,.05,yel,12,0)
    n=int(d.length/.45)
    for i in range(1,n): p=a.lerp(b,i/n);cyl(p+Vector((0,-w/2,-.08)),p+Vector((0,w/2,-.08)),.05,steel,12,0)
    for t in (.3,.7): p=a.lerp(b,t);cyl((p.x,p.y-w/2,0),(p.x,p.y-w/2,p.z),.035,dark,8,0);cyl((p.x,p.y+w/2,0),(p.x,p.y+w/2,p.z),.035,dark,8,0)
# kiln discharge hood
box((5.75,0,2.5),(1.2,2.7,2.7),dark,bev=.05);box((5.75,0,.55),(1.1,2.5,1.1),conc);cyl((5.75,-1.36,2.7),(5.75,-1.42,2.7),.3,hot,40,0);cyl((5.75,-1.3,2.7),(5.75,-1.46,2.7),.38,steel,40);cyl((5.75,-1.4,2.7),(5.75,-1.5,2.7),.3,hot,40,0)
cyl((6.2,0,2.0),(7.4,0,3.1),.22,grey)
# electric furnace
F=Vector((9.0,0,0));cyl(F,F+Vector((0,0,.7)),1.95,conc,96,.05);cyl(F+Vector((0,0,.7)),F+Vector((0,0,2.6)),1.8,dark,96,.05)
for z in (1.0,1.7,2.4): cyl(F+Vector((0,0,z)),F+Vector((0,0,z+.1)),1.87,steel,96)
for i in range(20): t=2*math.pi*i/20;box(F+Vector((math.cos(t)*1.86,math.sin(t)*1.86,1.65)),(.1,.12,1.8),grey,(0,0,t),0)
cyl(F+Vector((0,0,2.6)),F+Vector((0,0,2.95)),1.8,grey,96,.03,1.35)
for i in range(3):
    t=math.radians(90+120*i);p=F+Vector((math.cos(t)*.68,math.sin(t)*.68,0));cyl(p+Vector((0,0,2.7)),p+Vector((0,0,5.3)),.24,graph,48);cyl(p+Vector((0,0,2.9)),p+Vector((0,0,3.1)),.34,steel,48)
    cyl(p+Vector((0,0,4.2)),p+Vector((0,0,4.6)),.33,steel,48);m=F+Vector((math.cos(t)*.68,1.75,0));cyl(m+Vector((0,.2,2.6)),m+Vector((0,.2,4.5)),.09,steel,24);box((p+m)/2+Vector((0,.1,4.4)),(.16,abs(m.y-p.y)+.3,.16),yel)
box(F+Vector((-.5,-1.95,1.05)),(.6,.5,.3),steel);box(F+Vector((-.5,-2.1,1.13)),(.22,.7,.1),hot,(math.radians(14),0,0),0)
# ladle on its car under the tap hole
L=F+Vector((-.5,-2.95,0));cyl(L+Vector((0,0,.38)),L+Vector((0,0,1.0)),.38,dark,48,.03,.48);cyl(L+Vector((0,0,.96)),L+Vector((0,0,1.01)),.42,hot,48,0);box(L+Vector((0,0,.3)),(1.3,.9,.14),yel)
for x in (-.45,.45):
    for y in (-.36,.36): cyl(L+Vector((x,y-.05,.14)),L+Vector((x,y+.05,.14)),.14,steel,24)
# walkway along the kiln
for x0,x1,z in ((-3.4,4.9,1.75),): 
    box(((x0+x1)/2,1.95,z),(x1-x0,.7,.06),steel,bev=0);rail((x0,2.3,z),(x1,2.3,z),n=12)
bpy.ops.mesh.primitive_plane_add(size=80);g=C.object;g.is_shadow_catcher=True
def light(loc,to,e,size,col=(1,1,1)):
    d=bpy.data.lights.new('l','AREA');d.energy=e;d.size=size;d.color=col;o=bpy.data.objects.new('l',d);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
light((-9,-13,13),(-1,0,2),3400,6,(1,.96,.9));light((13,-10,7),(5,0,2),1300,7,(.85,.92,1));light((0,11,11),(0,0,3),2600,9,(.8,.9,1))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.62,.7,1);w.node_tree.nodes['Background'].inputs[1].default_value=.45
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);sc.collection.objects.link(cam);cam.location=(-5.5,-27,10);cam.rotation_euler=(Vector((-.2,0,2.25))-cam.location).to_track_quat('-Z','Y').to_euler();cd.lens=40;sc.camera=cam
sc.render.engine='CYCLES';sc.cycles.samples=SMP;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.render.filepath=sys.argv[1];sc.render.image_settings.color_mode='RGBA'
from bpy_extras.object_utils import world_to_camera_view as pv
C.view_layer.update()
for n,p in dict(grease=(.9,-.95,1.75),drive=(-.7,-1.45,2.6),hydraulic=(8.4,.3,4.4)).items(): v=pv(sc,cam,Vector(p));print('PT',n,round(v.x*W,1),round((1-v.y)*H,1))
bpy.ops.render.render(write_still=True)

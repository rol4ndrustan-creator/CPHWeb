import bpy,json,math,sys,os,time
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
V=os.path.dirname(os.path.abspath(__file__)); OUT=V+'/map'; N=int(sys.argv[1]); A,B=int(sys.argv[2]),int(sys.argv[3]); W,H,SM=int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; P=lambda lng,lat:((lng-119.5),(lat+3.2))
def mat(n,c,r,m=0,e=None):
    M=bpy.data.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m
    if e: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=e
    return M
home=mat('home',(.20,.215,.23),.6); other=mat('oth',(.035,.04,.045),.8); red=mat('red',(.60,.006,.022),.35,0,.25); sea=mat('sea',(.012,.014,.017),.5)
for k,o in enumerate(json.load(open(V+'/land.json'))):
    r=o['r'][:-1]
    if len(r)<4: continue
    c=bpy.data.curves.new('l%d'%k,'CURVE');c.dimensions='2D';c.fill_mode='BOTH';sp=c.splines.new('POLY');sp.points.add(len(r)-1)
    for i,(x,y) in enumerate(r): a,b=P(x,y); sp.points[i].co=(a,b,0,1)
    sp.use_cyclic_u=True; h=.13 if o['home'] else .05; c.extrude=h; c.bevel_depth=.018; c.bevel_resolution=2
    ob=bpy.data.objects.new('l%d'%k,c); ob.location.z=h; ob.data.materials.append(home if o['home'] else other); bpy.context.collection.objects.link(ob)
bpy.ops.mesh.primitive_plane_add(size=120); bpy.context.object.data.materials.append(sea)
B5=[('makassar',119.55,-5.14,1.3),('kendari',122.4,-3.97,1.3),('morowali',121.85,-2.6,1.3),('palu',119.95,-.95,1.3),('jakarta',106.88,-6.3,1.3)]
pins=[]
for n,x,y,h in B5:
    a,b=P(x,y); bpy.ops.mesh.primitive_cylinder_add(radius=.17,depth=1,vertices=64,location=(a,b,0)); o=bpy.context.object;o.data.materials.append(red)
    bv=o.modifiers.new('b','BEVEL');bv.width=.03;bv.segments=3
    for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    pins.append((n,o,h))
def area(loc,size,pw,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA');l.energy=pw;l.size=size;l.color=col;o=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,-1,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-9,7,10),6,2100,(1,.96,.9)); area((10,-3,7),5,1100,(.85,.92,1)); area((0,-12,9),8,700)
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.023,.028,1)
s.render.engine='CYCLES';s.cycles.samples=SM;s.cycles.use_denoising=True;s.cycles.max_bounces=4;s.render.use_persistent_data=True;s.render.resolution_x=W;s.render.resolution_y=H;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.4
s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));bpy.context.collection.objects.link(c);s.camera=c;c.data.lens=42
ss=lambda x:(lambda t:t*t*t*(t*(6*t-15)+10))(max(0,min(1,x)))
pos={}
for i in range(N):
    u=i/(N-1);e=ss(u); 
    # Start low over Java looking east, end over Sulawesi with all five warehouses in frame
    cam=Vector((-15.5,-12.0,4.6)).lerp(Vector((1.0,-10.4,8.6)),e); tgt=Vector((-10.5,-1.8,0)).lerp(Vector((.3,.45,0)),e); c.location=cam;c.rotation_euler=(tgt-cam).to_track_quat('-Z','Y').to_euler()
    for k,(n,o,h) in enumerate(pins):
        order=[4,0,1,2,3].index(k); g=ss((u-(.10 if order==0 else .42+order*.09))/.18); o.scale.z=max(.001,h*g); o.location.z=.26+h*g/2
    bpy.context.view_layer.update(); pos[i]={n:[*[round(q,4) for q in world_to_camera_view(s,c,Vector((o.location.x,o.location.y,.26+o.scale.z)))[:2]],round(o.scale.z/h,3)] for n,o,h in pins}
    f=f'{OUT}/m{i:03d}.jpg'
    if A<=i<B and not os.path.exists(f):
        t=time.time();s.render.filepath=f;bpy.ops.render.render(write_still=True);print('F',i,round(time.time()-t,1),flush=True)
json.dump(pos,open(V+'/mappos.json','w'))

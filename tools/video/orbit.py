"""Cutaway OTR radial tire, rendered offline with Blender (pip install bpy).

  python tools/parts/tire.py OUT_DIR WIDTH HEIGHT SAMPLES T [T ...]

T runs 0..1: 0 is the whole tire, 1 has tread, belts and casing cut back in steps.
Dimensions follow a 29.5R25 (OD 1903 mm, section 755 mm, 25 in rim). The tread is
generic and the sidewall carries only the size, so no maker is implied.
"""
import sys, math, time
import numpy as np, bpy
from PIL import Image, ImageDraw, ImageFont

R, HALF, RIM = .9515, .3775, .3175
OUT, WD, HT, SMP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
TS = [float(x) for x in sys.argv[5:]]
D = math.pi / 180

def spline(pts, n):
    p = np.array(pts, float); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, 40, endpoint=False)[:, None]; a, b, c, d = p[i - 1:i + 3]
        out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    q = np.vstack(out + [p[-2][None]]); s = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; u = np.linspace(0, s[-1], n)
    return np.c_[np.interp(u, s, q[:, 0]), np.interp(u, s, q[:, 1])]

half = [(R, 0), (R - .004, .15), (R - .014, .27), (R - .034, .335), (R - .085, .358), (.79, .366), (.69, .3775), (.58, .368), (.47, .335), (.39, .306), (.345, .300), (RIM + .004, .292)]
casing = [(.836, 0), (.833, .15), (.822, .245), (.788, .312), (.725, .343), (.62, .353), (.50, .326), (.405, .293), (.352, .283), (RIM + .014, .274)]
CAS = [(r, -z) for r, z in casing[:0:-1]] + casing
full = [(r, -z) for r, z in half[:0:-1]] + half
def normals(p):
    g = np.gradient(p, axis=0); n = np.c_[g[:, 1], -g[:, 0]]; n /= np.linalg.norm(n, axis=1)[:, None]
    return n if n[len(n) // 2, 0] > 0 else -n
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def text_map():
    W, H = 6000, 260; im = Image.new('L', (W, H), 0); d = ImageDraw.Draw(im)
    f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 150); g = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 62)
    for k in range(2):
        d.text((700 + k * 3000, 45), '29.5R25', font=f, fill=255); d.text((1750 + k * 3000, 90), 'RADIAL   TUBELESS   E4 / L4', font=g, fill=255)
    from PIL import ImageFilter
    return np.asarray(im.filter(ImageFilter.GaussianBlur(2.2)), float) / 255
TXT = text_map()

NP = 26; PITCH = 2 * math.pi / NP
def tread_depth(th, z, r):
    """Metres removed from the outer surface. th in radians, z across the tire."""
    a = np.abs(z); side = np.sign(z); u = np.clip(a / .345, 0, 1.15)
    ph = th + np.where(side > 0, 0, PITCH / 2) - side * 0 - .20 * PITCH * np.sin(u * 2.6)
    x = (ph / PITCH - np.round(ph / PITCH)) * PITCH * R                      # metres from groove centre
    w = .013 + .026 * ss(.12, 1.0, u)
    lat = 1 - ss(w - .006, w + .010, np.abs(x)); lat *= ss(.02, .06, a)
    zz = .118 + .024 * np.sign(np.sin(2 * (th + np.where(side > 0, 0, PITCH / 2)) * NP / 2 + .9)) * ss(0, .5, np.abs(np.sin((th + np.where(side > 0, 0, PITCH / 2)) * NP + .9)))
    cir = (1 - ss(.008, .020, np.abs(a - zz))) * .72
    cz = .020 * np.sin(th * NP); cen = (1 - ss(.006, .017, np.abs(z - cz))) * .55
    fade = ss(R - .165, R - .075, r)
    return .058 * np.maximum(np.maximum(lat, cir), cen) * fade

def mat(name, col, rough, metal=0, bump=None, coat=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if bump == 'rubber':
        tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 260; n.inputs['Detail'].default_value = 6
        n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 7; n2.inputs['Detail'].default_value = 8
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .22; bp.inputs['Distance'].default_value = .002
        rp = nt.nodes.new('ShaderNodeMapRange'); rp.inputs['To Min'].default_value = rough - .10; rp.inputs['To Max'].default_value = rough + .16
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*col, 1); mx.inputs[7].default_value = (col[0] * 2.1, col[1] * 2.0, col[2] * 1.85, 1)
        cr = nt.nodes.new('ShaderNodeMapRange'); cr.inputs['From Min'].default_value = .45; cr.inputs['From Max'].default_value = .75
        L = nt.links; L.new(tc.outputs['Object'], n.inputs['Vector']); L.new(tc.outputs['Object'], n2.inputs['Vector']); L.new(n.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs['Normal'], b.inputs['Normal'])
        L.new(n2.outputs['Fac'], rp.inputs['Value']); L.new(rp.outputs['Result'], b.inputs['Roughness']); L.new(n2.outputs['Fac'], cr.inputs['Value']); L.new(cr.outputs['Result'], mx.inputs[0]); L.new(mx.outputs[2], b.inputs['Base Color'])
    return m

def mesh(name, V, F, m, smooth=True):
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype(np.float32).ravel())
    me.loops.add(F.size); F = F[:, ::-1]; me.loops.foreach_set('vertex_index', F.astype(np.int32).ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, 4, dtype=np.int32))
    me.update(calc_edges=True); me.validate()
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(F), bool))
    me.materials.append(m); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); return o

def grid(a, b, flip=False):
    i, j = np.meshgrid(np.arange(a - 1), np.arange(b - 1), indexing='ij'); k = (i * b + j).ravel(); q = np.c_[k, k + 1, k + b + 1, k + b]
    return q[:, ::-1] if flip else q
def pos(r, z, th): return np.stack([-r * np.sin(th), z, r * np.cos(th)], -1)

def shell(name, prof, thick, a, b, m, relief=None, cap=None, res=900):
    """Solid ring segment from angle a to b: outer relief, inner face, cut faces, side edges."""
    n = len(prof); nt = max(24, int(res * (b - a) / (2 * math.pi))); th = np.linspace(a, b, nt); N = normals(prof)
    T, J = np.meshgrid(th, np.arange(n), indexing='ij'); d = relief(T, prof[J, 1], prof[J, 0]) if relief else np.zeros_like(T)
    ro, zo = prof[J, 0] - N[J, 0] * d, prof[J, 1] - N[J, 1] * d; inn = thick if np.ndim(thick) else prof - N * thick; mesh(name, pos(ro, zo, T).reshape(-1, 3), grid(nt, n), m); mesh(name + 'i', pos(inn[J, 0], inn[J, 1], T).reshape(-1, 3), grid(nt, n, True), m)
    if b - a < 2 * math.pi - 1e-4:
        for e, k in ((0, 0), (1, nt - 1)):
            V = np.vstack([pos(ro[k], zo[k], np.full(n, th[k])), pos(inn[:, 0], inn[:, 1], np.full(n, th[k]))]); mesh(name + 'c%d' % e, V, grid(2, n, bool(e)), cap or m, False)
    for e in (0, n - 1):
        V = np.vstack([pos(ro[:, e], zo[:, e], th), pos(np.full(nt, inn[e, 0]), np.full(nt, inn[e, 1]), th)]); mesh(name + 'e%d' % e, V, grid(2, nt, e == 0), m, False)

def cords(name, prof, slope, a, b, gap, rad, m, core=6):
    """Real cord geometry across a profile. slope = radians of turn per metre across the width (0 = radial)."""
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(prof, axis=0).T))]; off = slope * (s - s[-1] / 2); N = normals(prof); Vs, Fs, base = [], [], 0
    ph = np.linspace(0, 2 * math.pi, core + 1); step = gap / R; f = a - abs(off).max()
    while f < b + abs(off).max():
        th = f + off; ok = (th >= a) & (th <= b); f += step
        if ok.sum() < 3: continue
        idx = np.where(ok)[0]; idx = idx[:np.argmax(np.diff(np.r_[idx, 10 ** 9]) > 1) + 1]; c = pos(prof[idx, 0], prof[idx, 1], th[idx])
        nn = np.stack([-N[idx, 0] * np.sin(th[idx]), N[idx, 1], N[idx, 0] * np.cos(th[idx])], -1); tg = np.gradient(c, axis=0); tg /= np.linalg.norm(tg, axis=1)[:, None]; bi = np.cross(tg, nn)
        V = c[:, None] + rad * (np.cos(ph)[None, :, None] * nn[:, None] + np.sin(ph)[None, :, None] * bi[:, None]); Vs.append(V.reshape(-1, 3)); Fs.append(grid(len(idx), core + 1) + base); base += V.shape[0] * V.shape[1]
    if Vs: mesh(name, np.vstack(Vs), np.vstack(Fs), m)

def build(t):
    for o in list(bpy.data.objects):
        if o.type == 'MESH': bpy.data.objects.remove(o)
    for me in list(bpy.data.meshes): bpy.data.meshes.remove(me)
    e = lambda a, b: float(ss(a, b, np.array(t)))
    END = 360 * D; start = lambda deg, a, b: (deg * e(a, b)) * D     # each layer is cut back in its own part of the timeline
    rub = MATS['rubber']; P = spline(full, 420); N = normals(P); r = P[:, 0]; crown = ss(R - .15, R - .06, r)
    ply = spline(CAS, 420); NC = normals(ply); lift = .004 + .036 * ss(.80, .828, ply[:, 0]); inner = ply + NC * lift[:, None]
    def relief(T, z, rr):
        d = tread_depth(T, z, rr); a = np.abs(z)
        for q, w, h in ((.755, .006, -.006), (.735, .004, -.004), (.505, .010, -.007), (.415, .006, -.005)): d = d + h * np.exp(-((rr - q) / w) ** 2) * (a > .28)
        band = (rr > .56) & (rr < .70) & (z > .3); x = ((T / (2 * math.pi)) % 1) * (TXT.shape[1] - 1); y = np.clip((.70 - rr) / .14, 0, 1) * (TXT.shape[0] - 1)
        return d - .0045 * TXT[y.astype(int), x.astype(int)] * band
    full_ring = t <= 1e-4; A = [start(x, *w) for x, w in ((116, (.02, .40)), (99, (.24, .55)), (84, (.30, .62)), (69, (.36, .69)), (34, (.52, .88)), (6, (.72, 1.0)))]
    shell('tread', P, inner, A[0] if not full_ring else 0, END, rub, relief, MATS['cut'], 2600)
    if full_ring: return
    for i in range(3):
        w = (.250, .285, .262)[i]; q = ply + NC * (.0345 - .0105 * i); q = q[(np.abs(q[:, 1]) < w) & (q[:, 0] > .80)]; q = spline(q[::6], 90)
        shell('belt%d' % i, q, .0088, A[1 + i], END - .002, MATS['skim'], None, MATS['skim'], 900); cords('bc%d' % i, q + normals(q) * .0004, (3.0, -3.0, 2.4)[i], A[1 + i] - .012, END - .004, .036, .0036, MATS['steel'])
    ply = spline(CAS, 160)
    shell('ply', ply, .0095, A[4], END - .003, MATS['skim'], None, MATS['skim'], 900); cords('pc', ply + normals(ply) * .0002, 0, A[4] - .010, END - .005, .0165, .0042, MATS['steel'], 7)
    lin = ply - normals(ply) * .0097; shell('liner', lin, .007, A[5] if e(.72, 1) > 0 else 0, END - .004, MATS['liner'], None, MATS['liner'], 700)
    for sd in (-1, 1):                                                 # bead: hexagonal bundle of wire, runs the full circle
        for row, cnt in enumerate((5, 6, 7, 6, 5)):
            for k in range(cnt):
                rr = RIM + .030 + row * .0066; zz = sd * .262 + (k - (cnt - 1) / 2) * .0074; bpy.ops.mesh.primitive_torus_add(major_radius=rr, minor_radius=.0036, major_segments=220, minor_segments=8, rotation=(math.pi / 2, 0, 0), location=(0, zz, 0))
                o = bpy.context.object; o.data.materials.append(MATS['bronze']); o.data.polygons.foreach_set('use_smooth', np.ones(len(o.data.polygons), bool))

def area(loc, size, power, col=(1, 1, 1), sy=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.color = col; l.size = size; l.shape = 'RECTANGLE'; l.size_y = sy or size; o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc
    from mathutils import Vector
    o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
MATS = {'rubber': mat('rubber', (.0085, .0085, .009), .50, 0, 'rubber'), 'cut': mat('cut', (.016, .016, .017), .62, 0, 'rubber'), 'skim': mat('skim', (.012, .0115, .0115), .6, 0, 'rubber'),
        'steel': mat('steel', (.50, .47, .43), .34, 1), 'bronze': mat('bronze', (.72, .47, .26), .28, 1), 'liner': mat('liner', (.020, .021, .024), .42)}
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SMP; S.cycles.use_denoising = True; S.cycles.max_bounces = 6; S.render.use_persistent_data = False
S.render.resolution_x, S.render.resolution_y = WD, HT; S.render.film_transparent = True; S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = .55
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.36, .36, .37, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .16
area((-3.2, 3.4, 3.4), 2.4, 330, (1, .97, .93)); area((3.6, 1.6, 1.8), .8, 230, (.86, .93, 1), 3.2); area((-3.4, -1.8, 1.2), .7, 260, (1, 1, 1), 3.0); area((.2, 3.8, -1.8), 2.6, 60)
from mathutils import Vector
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); bpy.context.collection.objects.link(cam); S.camera = cam; cam.data.lens = 90
import os
build(0.0); N=60; a0=0; a1=60
piv=bpy.data.objects.new('piv',None); bpy.context.collection.objects.link(piv)
for o in bpy.data.objects:
    if o.type=='MESH': o.parent=piv
S.render.use_persistent_data=True
for i in range(a0,a1):
    f=f'{OUT}/o{i:03d}.png'
    if os.path.exists(f): continue
    u=i/(N-1); t0=time.time(); az=(66-40*u)*D; dist=5.9; tgt=Vector((0,.02,0)); cam.location=(-math.sin(az)*dist,math.cos(az)*dist,1.25-.35*u); cam.rotation_euler=(tgt-cam.location).to_track_quat('-Z','Y').to_euler(); piv.rotation_euler=(0,u*45*D,0)
    S.render.filepath=f; bpy.ops.render.render(write_still=True); print('F',i,round(time.time()-t0,1),flush=True)

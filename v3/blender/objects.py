"""The objects on the site, modeled and rendered with Blender (pip install bpy==5.3.1 pillow).

python objects.py OUT [--only name] [--size 1600] [--samples 128] [--frames 33]

Each object has one action, posed from 0 to 1, which the site plays with the scroll.
"""
import argparse, math, os
import bpy
from mathutils import Matrix, Vector
from math import cos, sin, pi, radians

INK, RED, PAPER, GROUND = '#14265a', '#cc1236', '#fff3e2', '#eeb480'


def linear(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c] + [1]


def material(name, color, rough=.42, coat=.25, metal=0, glass=0):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    for k, v in {'Base Color': linear(color), 'Roughness': rough, 'Coat Weight': coat, 'Coat Roughness': .2, 'Metallic': metal, 'Transmission Weight': glass, 'IOR': 1.45}.items(): b.inputs[k].default_value = v
    return m


def grain(m, scale, strength):
    """A fine tooth on the surface, like uncoated card."""
    t = m.node_tree
    if 'Bump' in t.nodes: return m
    n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 3
    b = t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = strength; b.inputs['Distance'].default_value = .02
    c = t.nodes.new('ShaderNodeTexCoord'); t.links.new(c.outputs['Object'], n.inputs['Vector'])
    t.links.new(n.outputs[0], b.inputs['Height']); t.links.new(b.outputs['Normal'], t.nodes['Principled BSDF'].inputs['Normal']); return m


# Matte on purpose: painted card and paper, not plastic.
def ink(): return grain(material('ink', INK, .78, 0), 45, .22)
def red(): return grain(material('red', RED, .72, 0), 45, .16)
def paper(): return grain(material('paper', PAPER, .9, 0), 60, .22)
def steel(): return material('steel', '#e9d9c4', .5, 0, .2)
def film():  # Thin clear glass: a faint sheet that hardly shades what is under it.
    m = material('film', '#ffffff', .3, 0); m.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value = .07; return m


def glass(): return material('glass', '#ffffff', .02, 0, 0, 1)


def done(o, mat, bevel=0, smooth=True, parent=None, seg=5):
    o.data.materials.append(mat)
    if bevel:
        b = o.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.harden_normals = False
    if smooth and o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
        w = o.modifiers.new('normals', 'WEIGHTED_NORMAL'); w.keep_sharp = True
    if parent: o.parent = parent
    return o


def box(size, loc, mat, bevel=.04, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object
    o.data.transform(Matrix.Diagonal((*size, 1)))
    return done(o, mat, bevel, parent=parent)


def slab(w, d, h, r, loc, mat, bevel=.03, rot=(0, 0, 0), parent=None):
    """A plate with round corners."""
    pts = [(sx * (w / 2 - r) + r * cos(a), sy * (d / 2 - r) + r * sin(a)) for sx, sy, s in ((1, 1, 0), (-1, 1, 1), (-1, -1, 2), (1, -1, 3)) for a in [s * pi / 2 + i * pi / 24 for i in range(13)]]
    n = len(pts); me = bpy.data.meshes.new('slab')
    me.from_pydata([(x, y, z) for z in (-h / 2, h / 2) for x, y in pts], [], [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)])
    o = bpy.data.objects.new('slab', me); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    return done(o, mat, bevel, parent=parent)


def cyl(r, h, loc, mat, bevel=.03, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=96, location=loc, rotation=rot)
    return done(bpy.context.object, mat, bevel, parent=parent)


def ring(r, t, loc, mat, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=t, major_segments=128, minor_segments=32, location=loc, rotation=rot)
    return done(bpy.context.object, mat, parent=parent)


def tube(pts, r, mat, parent=None, closed=False):
    c = bpy.data.curves.new('tube', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 12; c.resolution_u = 32; c.use_fill_caps = True
    s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.use_cyclic_u = closed
    for b, p in zip(s.bezier_points, pts): b.co = p; b.handle_left_type = b.handle_right_type = 'AUTO'
    o = bpy.data.objects.new('tube', c); bpy.context.collection.objects.link(o); c.materials.append(mat)
    if parent: o.parent = parent
    return o


def lathe(profile, mat, loc=(0, 0, 0), steps=128, parent=None):
    """Turn a list of (radius, height) around the z axis."""
    n = len(profile); me = bpy.data.meshes.new('lathe')
    v = [(r * cos(2 * pi * s / steps), r * sin(2 * pi * s / steps), z) for s in range(steps) for r, z in profile]
    f = [[s * n + i, ((s + 1) % steps) * n + i, ((s + 1) % steps) * n + i + 1, s * n + i + 1] for s in range(steps) for i in range(n - 1)]
    me.from_pydata(v, [], f); me.validate()
    o = bpy.data.objects.new('lathe', me); bpy.context.collection.objects.link(o); o.location = loc
    m = o.modifiers.new('weld', 'WELD'); m.merge_threshold = .0005
    for p in me.polygons: p.use_smooth = True
    me.materials.append(mat)
    if parent: o.parent = parent
    if mat.name == 'glass': o.visible_shadow = False  # Clear glass doesn't darken what is behind it.
    return o


def words(text, size, loc, mat, rot=(0, 0, 0), parent=None, align='LEFT', depth=.008):
    """Printed words, in the site's own title type. FONT is a .ttf cut from it (see README)."""
    c = bpy.data.curves.new('words', 'FONT'); c.body = text; c.size = size; c.align_x = align; c.extrude = depth; c.space_line = .82
    if os.environ.get('FONT'): c.font = bpy.data.fonts.load(os.environ['FONT'], check_existing=True)
    o = bpy.data.objects.new('words', c); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; c.materials.append(mat)
    if parent: o.parent = parent
    return o


def ease(t, a=0, b=1):
    """How far along t is between a and b, starting and stopping softly."""
    t = min(1, max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t)


def mix(a, b, t): return a + (b - a) * t


def empty(loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    o = bpy.data.objects.new('group', None); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    if parent: o.parent = parent
    return o


# ---- The objects. x is right, y is away from the camera, z is up.
# Each returns its action: a function that poses it at t, from 0 to 1.

def microscope(g):
    slab(2.5, 1.7, .3, .5, (.1, 0, .15), ink(), .07, parent=g)
    box((.62, .62, .9), (.78, 0, .6), ink(), .14, parent=g)
    t = empty((.78, 0, .98), (0, radians(-17), 0), g)  # Everything above the joint leans back towards the eye.
    cyl(.27, .86, (0, 0, 0), steel(), .05, (pi / 2, 0, 0), t)
    tube([(0, 0, -.05), (.34, 0, .7), (.3, 0, 1.6), (-.25, 0, 2.2), (-.9, 0, 2.3)], .25, ink(), t)
    x = -1.0
    slab(1.35, 1.25, .13, .16, (x + .28, 0, .55), ink(), .04, parent=t)
    box((.62, .3, .03), (x, 0, .635), paper(), .01, parent=t); cyl(.07, .02, (x, 0, .66), red(), .005, parent=t)
    cyl(.24, .26, (x, 0, .3), steel(), .04, parent=t)
    cyl(.34, 1.25, (x, 0, 2.25), ink(), .06, parent=t); cyl(.36, .12, (x, 0, 1.62), steel(), .03, parent=t)
    cyl(.13, .3, (x, 0, 1.0), ink(), .03, parent=t); cyl(.2, .3, (x, 0, 1.2), steel(), .03, parent=t); cyl(.27, .3, (x, 0, 1.45), steel(), .04, parent=t)
    cyl(.27, .62, (x, 0, 3.1), paper(), .04, parent=t); cyl(.33, .2, (x, 0, 3.44), red(), .05, parent=t)
    for y in (-1, 1):
        cyl(.3, .2, (.32, y * .42, 1.1), red(), .06, (pi / 2, 0, 0), t); cyl(.12, .3, (.32, y * .3, 1.1), steel(), .02, (pi / 2, 0, 0), t)

    def pose(t): g.rotation_euler.z = radians(mix(6, 122, t))
    return pose


def notebook(g):
    n = empty((-.1, 0, 0), (0, 0, radians(14)), g)
    slab(3.0, 3.9, .1, .16, (0, 0, .05), ink(), .03, parent=n); slab(2.84, 3.74, .26, .1, (.02, 0, .22), paper(), .02, parent=n)
    words('What if?', .62, (-.9, 1.12, .356), ink(), parent=n, depth=.003)
    for i in range(1, 6): box((2.0 if i != 5 else 1.2, .05, .012), (.12 if i != 5 else -.28, 1.05 - i * .42, .355), material('rule', '#d9bfa0', .7, 0), .004, parent=n)
    for i in range(9): ring(.16, .035, (-1.46, -1.6 + i * .4, .2), steel(), (pi / 2, 0, 0), n)
    m = empty((.55, -.5, .52), (radians(4), radians(-3), radians(-38)), g)
    ring(.95, .13, (0, 0, 0), ink(), parent=m)
    lathe([(0, -.06), (.5, -.045), (.9, -.01), (.9, .01), (.5, .045), (0, .06)], glass(), parent=m)
    cyl(.1, .3, (0, -1.2, 0), steel(), .02, (pi / 2, 0, 0), m); cyl(.17, 1.5, (0, -2.05, 0), red(), .09, (pi / 2, 0, 0), m)

    def pose(t):  # The glass reads down the page.
        k = ease(t); g.rotation_euler.z = radians(mix(-26, 14, t))
        m.location = (mix(-.75, .75, k), mix(1.0, -.65, k), .52); m.rotation_euler.z = radians(mix(-62, -30, k))
    return pose


def board(g):
    def panel(w, x, y, a):
        p = empty((x, y, 0), (0, 0, a), g); box((w, .09, 2.9), (0, 0, 1.45), paper(), .025, parent=p); return p
    mid = panel(2.5, 0, .5, 0)
    side = [panel(1.25, 0, 0, 0) for s in (-1, 1)]; bars = []
    f = -.065
    up = (pi / 2, 0, 0); words('Can a cheap filter\ntake lead out of water?', .29, (-1.08, f + .016, 2.46), ink(), up, mid, depth=.002)
    for i, h in enumerate((1.25, 1.0, .74, .48, .24)):
        b = empty((-.72 + i * .36, f, .52), parent=mid); box((.26, .08, h), (0, 0, h / 2), red() if i == 4 else ink(), .02, parent=b); bars.append(b)
    box((2.0, .05, .05), (0, f, .5), ink(), .01, parent=mid); words('Lead left after each pass', .17, (0, f + .016, .24), ink(), up, mid, 'CENTER', .002)
    line = material('rule', '#d9bfa0', .7, 0)
    for s, p in zip((-1, 1), side):
        words('Method' if s < 0 else 'Results', .27, (-.43, f + .016, 2.4), ink(), up, p, depth=.002)
        if s < 0:
            for i in range(7): box((.85 if i % 3 != 2 else .5, .04, .06), (0 if i % 3 != 2 else -.175, f, 2.05 - i * .22), line, .01, parent=p)
        else:
            cyl(.34, .05, (0, f, 1.75), ink(), .02, (pi / 2, 0, 0), p)
            for i in range(4): box((.85 if i % 3 != 2 else .5, .04, .06), (0 if i % 3 != 2 else -.175, f, 1.17 - i * .22), line, .01, parent=p)

    def pose(t):  # It unfolds, and the results rise.
        g.rotation_euler.z = radians(mix(-16, 20, t)); a = radians(mix(152, 34, ease(t, 0, .72)))
        for s, p in zip((-1, 1), side): p.location = (s * (1.27 + .62 * cos(a)), .5 - .62 * sin(a), 0); p.rotation_euler.z = -s * a
        for i, b in enumerate(bars): b.scale.z = mix(.06, 1, ease(t, .34 + i * .07, .68 + i * .07))
    return pose


def journals(g):
    books = []
    for i, (c, a, dx) in enumerate(((ink(), 5, 0), (red(), -7, .06), (paper(), 9, -.05), (ink(), -4, .02))):
        b = empty((dx, 0, .06 + i * .46), (0, 0, radians(a)), g); w, d, h = 2.7, 3.5, .4; books.append((b, a, i))
        slab(w, d, .05, .06, (0, 0, 0), c, .015, parent=b); slab(w, d, .05, .06, (0, 0, h), c, .015, parent=b)
        box((.06, d - .08, h), (-w / 2 + .03, 0, h / 2), c, .02, parent=b); box((w - .14, d - .16, h - .05), (.01, 0, h / 2), material('pages', '#ffe9cf', .8, 0), .01, parent=b)
        if i == 3:
            words('Student\nResearch', .62, (-1.1, 1.05, h + .028), paper(), parent=b, depth=.004)
            cyl(.42, .02, (-.55, -1.0, h + .03), red(), .005, parent=b)
    p = empty((1.0, -.9, 2.02), (0, radians(90), radians(62)), g)
    cyl(.1, 2.0, (0, 0, 0), red(), .01, parent=p); cyl(.105, .16, (0, 0, -1.05), steel(), .01, parent=p); cyl(.1, .2, (0, 0, -1.2), paper(), .05, parent=p)
    lathe([(.1, 1.0), (.035, 1.28)], material('wood', '#e6bd8e', .7, 0), parent=p); lathe([(.035, 1.28), (0, 1.38)], ink(), parent=p)

    def pose(t):  # Loose volumes settle into one stack, and the pencil lands on top.
        g.rotation_euler.z = radians(mix(4, 40, t))
        for b, a, i in books:
            k = ease(t, .04 + i * .13, .5 + i * .13); b.location.z = .06 + i * mix(.95, .46, k); b.rotation_euler.z = radians(a + (1 - k) * (-34 if i % 2 else 30))
        k = ease(t, .5, .95); p.location.z = 2.02 + (1 - k) * .8; p.rotation_euler.z = radians(62 + (1 - k) * 60); v = min(1, k * 5); p.scale = (v, v, v)
        for o in p.children: o.hide_render = k == 0
    return pose


def draft(g):
    """A student's page, and a mentor's red pencil going over it."""
    b = empty((0, 0, 0), (0, 0, radians(8)), g); line = material('rule', '#d9bfa0', .7, 0)
    slab(3.2, 4.1, .05, .06, (.22, -.12, .03), ink(), .01, (0, 0, radians(-7)), b); slab(3.2, 4.1, .05, .06, (0, 0, .09), paper(), .01, parent=b)
    words('My first\ndraft', .72, (-1.3, 1.2, .118), ink(), parent=b, depth=.003)
    rows = [(-1.3, .1, 2.6), (-1.3, -.22, 2.35), (-1.3, -.54, 2.6), (-1.3, -.86, 1.5), (-1.3, -1.32, 2.5), (-1.3, -1.64, 1.9)]
    for x, y, w in rows: box((w, .1, .012), (x + w / 2, y, .118), line, .004, parent=b)
    # Three marks: a loop round a phrase, an underline, a tick. Each is drawn from start to end.
    loop = [(.25 + .62 * cos(a), -.22 + .27 * sin(a), .14) for a in [2.3 + i * 2 * pi / 11 for i in range(13)]]
    marks = [(loop, .04, .42), ([(-1.25, -1.06, .14), (-.7, -1.01, .14), (-.1, -1.07, .14), (.25, -1.02, .14)], .5, .68), ([(.82, -1.5, .14), (1.0, -1.72, .14), (1.4, -1.15, .14)], .78, .95)]
    drawn = []
    for pts, t0, t1 in marks:
        o = tube(pts, .034, red(), b)
        if len(pts) == 3:  # The tick keeps its corner.
            for q in o.data.splines[0].bezier_points: q.handle_left_type = q.handle_right_type = 'VECTOR'
        drawn.append((o, pts, t0, t1))
    p = empty((0, 0, 0), (0, radians(152), radians(152)), b)  # The tip is the origin.
    z = -1.52; lathe([(.11, 1.1 + z), (.038, 1.4 + z)], material('wood', '#e6bd8e', .7, 0), parent=p); lathe([(.038, 1.4 + z), (0, 1.52 + z)], red(), parent=p)
    cyl(.11, 2.2, (0, 0, z), red(), .01, parent=p); cyl(.115, .18, (0, 0, -1.15 + z), steel(), .01, parent=p); cyl(.11, .22, (0, 0, -1.32 + z), paper(), .05, parent=p)

    def along(pts, k):
        k *= len(pts) - 1; i = min(int(k), len(pts) - 2); return Vector(pts[i]).lerp(Vector(pts[i + 1]), k - i)

    def pose(t):  # The pencil draws a mark, lifts, and moves to the next.
        g.rotation_euler.z = radians(mix(-16, 6, t)); at = None
        for i, (o, pts, t0, t1) in enumerate(drawn):
            k = min(1, max(0, (t - t0) / (t1 - t0))); o.data.bevel_factor_end = k; o.hide_render = k == 0
            if k > 0: at = along(pts, k)
            if k == 1 and i + 1 < len(drawn):
                m = ease(t, t1, drawn[i + 1][2]); at = at.lerp(Vector(drawn[i + 1][1][0]), m); at.z += .5 * sin(pi * m)
        p.location = at or Vector(loop[0]) + Vector((0, 0, .4 * (1 - t / .04)))
    return pose


def clipboard(g):
    ticks = []
    b = empty((0, 0, 0), (0, 0, radians(-9)), g)
    slab(3.0, 4.0, .14, .22, (0, 0, .07), ink(), .04, parent=b); slab(2.6, 3.4, .04, .05, (0, -.16, .17), paper(), .008, parent=b)
    slab(1.3, .42, .16, .12, (0, 1.72, .24), steel(), .05, parent=b); cyl(.2, .2, (0, 1.95, .24), steel(), .05, parent=b)
    for i in range(4):
        y = .95 - i * .68
        slab(.34, .34, .05, .07, (-.92, y, .205), red() if i == 0 else ink(), .015, parent=b)
        box((1.45, .1, .015), (.22, y + .08, .197), material('rule', '#d9bfa0', .7, 0), .004, parent=b); box((.95, .1, .015), (-.03, y - .12, .197), material('rule', '#d9bfa0', .7, 0), .004, parent=b)
        k = empty((-.92, y, .245), parent=b); tube([(-.08, 0, 0), (-.02, -.07, 0), (.1, .09, 0)], .022, paper(), k); ticks.append(k)
    p = empty((1.15, -.75, .33), (0, radians(90), radians(68)), g)
    cyl(.11, 2.2, (0, 0, 0), red(), .01, parent=p); cyl(.115, .18, (0, 0, -1.15), steel(), .01, parent=p); cyl(.11, .22, (0, 0, -1.32), paper(), .05, parent=p)
    lathe([(.11, 1.1), (.038, 1.4)], material('wood', '#e6bd8e', .7, 0), parent=p); lathe([(.038, 1.4), (0, 1.52)], ink(), parent=p)

    def pose(t):  # The boxes are ticked one by one.
        g.rotation_euler.z = radians(mix(-14, 8, ease(t)))
        for i, k in enumerate(ticks): v = ease(t, .12 + i * .2, .26 + i * .2); k.scale = (v, v, v); k.hide_render = v == 0
    return pose


def slide(g):
    g.location.z = .55; g.rotation_euler = (radians(16), 0, 0)
    slab(6.6, 2.3, .16, .1, (0, 0, 0), paper(), .04, parent=g)
    slab(1.7, 2.3, .17, .1, (-2.45, 0, .012), ink(), .04, parent=g)
    for i, w in enumerate((1.0, 1.0, .6)): box((w, .09, .02), (-2.95 + w / 2, .38 - i * .34, .105), paper(), .008, parent=g)
    cyl(.66, .05, (.95, 0, .1), red(), .02, parent=g); cyl(.2, .05, (1.08, .1, .13), ink(), .02, parent=g)
    c = empty((.95, 0, .2), parent=g); slab(2.0, 2.0, .035, .05, (0, 0, 0), film(), .01, parent=c)
    for a in range(4): b = box((2.0, .03, .045), (0, 1.0, 0), steel(), .01, parent=c); b.matrix_local = Matrix.Rotation(a * pi / 2, 4, 'Z') @ Matrix.Translation((0, 1.0, 0))

    def pose(t):  # The cover glass comes down over something red.
        k = ease(t); c.location.z = mix(1.5, .17, k); c.rotation_euler = (radians(mix(-24, 0, k)), radians(mix(14, 0, k)), 0); g.rotation_euler.z = radians(mix(34, 12, t))
    return pose


# name: (build, aspect, camera height angle, point looked at, width of the view)
OBJECTS = {
    'microscope': (microscope, 1, 14, (0, 0, 2.05), 5.6),
    'notebook': (notebook, 1.2, 40, (-.1, -.25, .1), 5.9),
    'board': (board, 1.4, 11, (.02, .1, 1.32), 5.1),
    'journals': (journals, 1.05, 27, (0, 0, 1.4), 6.1),
    'draft': (draft, 1.15, 44, (.62, .1, .3), 6.5),
    'slide': (slide, 1.6, 38, (-.1, 0, .7), 7.8),
    'clipboard': (clipboard, 1, 50, (.1, -.1, .1), 5.6),
}


def light(loc, size, power, color=(1, 1, 1)):
    d = bpy.data.lights.new('area', 'AREA'); d.shape = 'DISK'; d.size = size; d.energy = power; d.color = color
    o = bpy.data.objects.new('area', d); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector((0, 0, 1)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return d


def render(name, out, size, samples, frames, only):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    build, aspect, up, at, width = OBJECTS[name]; s = bpy.context.scene
    g = empty(); pose = build(g)
    bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.is_shadow_catcher = True
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = linear('#ffe6cc'); bg.inputs[1].default_value = .55
    light((-5, -4.5, 7.5), 4.5, 760, (1, .96, .9)); light((6, -2, 4), 5, 170, (1, .9, .8)); light((2, 6, 6), 3, 240).use_shadow = False
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); s.collection.objects.link(cam); s.camera = cam
    cam.data.lens = 85; dist = width * 85 / 36; a = radians(up)
    cam.location = Vector(at) + Vector((0, -cos(a), sin(a))) * dist; cam.rotation_euler = (Vector(at) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    r = s.render; r.engine = 'CYCLES'; c = s.cycles; c.samples = samples; c.use_denoising = True; c.film_transparent_glass = True; c.max_bounces = 10 if name in ('notebook', 'slide') else 3; c.use_adaptive_sampling = True; c.adaptive_threshold = .04; c.caustics_reflective = c.caustics_refractive = False
    r.resolution_x = size; r.resolution_y = round(size / aspect); r.film_transparent = True; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.use_persistent_data = True
    s.view_settings.view_transform = 'Standard'; s.view_settings.exposure = -.42
    for i in only or range(frames):
        r.filepath = os.path.join(out, name + (f'-{i:02d}' if frames > 1 else '') + '.png')
        if os.path.exists(r.filepath): continue  # Frames that are already there are kept.
        pose(i / (frames - 1) if frames > 1 else 1)
        bpy.ops.render.render(write_still=True)


if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('out'); p.add_argument('--only', action='append'); p.add_argument('--size', type=int, default=1600); p.add_argument('--samples', type=int, default=128); p.add_argument('--frames', type=int, default=1); p.add_argument('--frame', type=int, action='append')
    o = p.parse_args(); os.makedirs(o.out, exist_ok=True)
    for n in o.only or OBJECTS: render(n, os.path.abspath(o.out), o.size, o.samples, o.frames, o.frame)

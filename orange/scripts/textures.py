"""Makes the orange's textures. python scripts/textures.py <slice-photo.jpg> public/tex
Rind maps are drawn from scratch. The cut face is Lucas George Wendt's photo (Unsplash License)."""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom, distance_transform_edt, binary_opening, binary_fill_holes, label
src, out = sys.argv[1], sys.argv[2]
rng = np.random.default_rng(7)
W, H = 2048, 1024

def blur(a, s): return gaussian_filter(a, s, mode=('nearest', 'wrap'))
def noise(cells, seed):
    r = np.random.default_rng(seed); g = r.standard_normal((cells, cells * 2))
    g = np.pad(g, ((3, 3), (3, 3)), mode='wrap')
    k = H / cells; z = zoom(g, k, order=3)
    o = int(3 * k); a = z[o:o + H, o:o + W]; return a / a.std()

# Pores: spread evenly over the sphere, so they do not bunch at the poles.
N = 9000
i = np.arange(N) + .5
th = np.arccos(1 - 2 * i / N) + rng.normal(0, .010, N)
ph = (np.pi * (1 + 5 ** .5) * i + rng.normal(0, .014, N) / np.maximum(np.sin(th), .05)) % (2 * np.pi)
h = np.zeros((H, W), np.float32)
for t, p in zip(th, ph):
    r = rng.uniform(.0085, .0165); depth = rng.uniform(.45, 1)
    cy = t / np.pi * H; cx = p / (2 * np.pi) * W; s = max(np.sin(t), .03)
    ry = int(np.ceil(r * 2 / np.pi * H)) + 1; rx = min(int(np.ceil(r * 2 / s / (2 * np.pi) * W)) + 1, W // 2)
    ys = np.arange(int(cy) - ry, int(cy) + ry + 1); ys = ys[(ys >= 0) & (ys < H)]
    xs = np.arange(int(cx) - rx, int(cx) + rx + 1)
    dy = (ys - cy)[:, None] * np.pi / H; dx = (xs - cx)[None] * 2 * np.pi / W * s
    d2 = (dx * dx + dy * dy) / (r * r)
    ix = np.ix_(ys, xs % W); h[ix] = np.minimum(h[ix], -depth * np.exp(-d2 * 1.6))
lump = noise(12, 1) * .5 + noise(28, 2) * .35
pores = h.copy()
h = h + lump * .16
st = np.maximum(np.sin((np.arange(H) + .5) / H * np.pi), .06)[:, None]
gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2 / st; gy = np.gradient(h, axis=0)
k = 2.1
n = np.dstack([-gx * k, gy * k, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
Image.fromarray(((n * .5 + .5) * 255).astype('uint8')).save(f'{out}/rind-n.webp', quality=84, method=6)

base = np.array([246, 124, 8.]); deep = np.array([226, 88, 2.]); pale = np.array([255, 160, 34.])
m = np.clip(.5 + noise(5, 3) * .16 + noise(14, 4) * .07, 0, 1)[..., None]
c = deep * (1 - m) + pale * m; c = c * .55 + base * .45
c = c * (1 + pores[..., None] * np.array([.13, .22, .3]))
v = (np.arange(H) + .5) / H * np.pi
top = np.exp(-(v / .20) ** 2)[:, None, None]; c = c * (1 - .45 * top) + np.array([214, 150, 30.]) * .45 * top
bot = np.exp(-((np.pi - v) / .09) ** 2)[:, None, None]; c = c * (1 - .6 * bot) + np.array([150, 80, 20.]) * .6 * bot
Image.fromarray(np.clip(c, 0, 255).astype('uint8')).save(f'{out}/rind.webp', quality=82, method=6)

# The peeled outside of a segment: thin skin with stringy white pith.
Sw, Sh = 512, 1024
yy, xx = np.mgrid[0:Sh, 0:Sw] / np.array([Sh, Sw])[:, None, None]
fib = np.zeros((Sh, Sw))
for j in range(46):
    x0 = rng.uniform(0, 1); a = rng.uniform(-.25, .25); f = rng.uniform(1, 4); q = rng.uniform(0, 6)
    y0, y1 = sorted(rng.uniform(-.1, 1.1, 2)); w = rng.uniform(.002, .008); s = rng.uniform(.25, .9)
    x = x0 + a * (yy - .5) + .02 * np.sin(yy * f * 6 + q)
    fib = np.maximum(fib, s * np.exp(-((xx - x) / w) ** 2) * (yy > y0) * (yy < y1))
g = rng.standard_normal((Sh, Sw)); cell = gaussian_filter(g, (16, 4)); cell /= cell.std()
cloud = gaussian_filter(rng.standard_normal((Sh, Sw)), 40); cloud /= cloud.std()
ends = np.exp(-(yy / .09) ** 2) + np.exp(-((1 - yy) / .09) ** 2)
white = np.clip(gaussian_filter(fib, .8) * .85 + np.clip(cloud - .5, 0, 1) * .22 + ends * .75, 0, .92)[..., None]
o = np.array([250, 132, 18.]) * (1 + cell[..., None] * np.array([.02, .055, .1]))
o = o * (1 - white) + np.array([255, 236, 208.]) * white

# Cut face, lifted off its teal background.
im = Image.open(src).convert('RGB'); s4 = im.resize((im.width // 4, im.height // 4)); a = np.asarray(s4).astype(float)
fg = (a[..., 0] > a[..., 2] * 1.12) & (a[..., 0] > 105); fg = binary_fill_holes(binary_opening(fg, iterations=3))
lab, cnt = label(fg); sizes = sorted(range(1, cnt + 1), key=lambda q: -(lab == q).sum())[:2]
best = max(sizes, key=lambda q: np.argwhere(lab == q)[:, 0].mean())
pts = np.argwhere(lab == best); (y0, x0), (y1, x1) = pts.min(0), pts.max(0); print('slice', x0 * 4, y0 * 4, x1 * 4, y1 * 4)
pad = 4; box = [(x0 - pad) * 4, (y0 - pad) * 4, (x1 + pad) * 4, (y1 + pad) * 4]
crop = im.crop(box); mk = (lab == best)[y0 - pad:y1 + pad, x0 - pad:x1 + pad].astype(float)
mk = np.asarray(Image.fromarray((mk * 255).astype('uint8')).resize(crop.size, Image.BICUBIC)) / 255.
mk = np.clip((gaussian_filter(mk, 5) - .56) / .2, 0, 1)
rgba = np.dstack([np.asarray(crop), (mk * 255).astype('uint8')])
# The photographed fruit was still green at the rim. Its peel becomes the orange of the other fruit, its pith a warm white.
rim = Image.fromarray(rgba).resize((1600, 1600), Image.LANCZOS); px = np.asarray(rim).astype(float)
near = distance_transform_edt(np.pad(px[..., 3] > 128, 1))[1:-1, 1:-1]
hsv = np.asarray(rim.convert('RGB').convert('HSV')).astype(float); hue = hsv[..., 0] / 255 * 360; sat = hsv[..., 1:2] / 255
lum = px[..., :3].max(-1, keepdims=True) / 255
yellow = np.maximum(np.clip((hue - 38) / 9, 0, 1) * np.clip((150 - near) / 40, 0, 1), np.clip((44 - near) / 10, 0, 1))
edge = gaussian_filter(np.random.default_rng(3).standard_normal(near.shape), 14); edge = 25 + 4 * edge / edge.std()
skin = np.clip((edge - near) / 5, 0, 1)
pith = np.array([255, 233, 196.]) * lum ** .6; pith = pith * (1 - .22 * sat) + np.array([255, 150, 40.]) * .22 * sat
peel = np.array([255, 138, 30.]) * lum ** .45
want = pith * (1 - skin[..., None]) + peel * skin[..., None]; k = gaussian_filter(np.maximum(yellow, skin), 1.2)[..., None]
px[..., :3] = px[..., :3] * (1 - k) + want * k; rgba = np.clip(px, 0, 255).astype(np.uint8)
Image.fromarray(rgba).resize((1600, 1600), Image.LANCZOS).save(f'{out}/slice.webp', quality=82, method=6)

# One segment, unrolled: side wall, outside, side wall. The walls borrow a single sector of the same photo.
S = np.asarray(Image.open(f'{out}/slice.webp').convert('RGB')).astype(float)
cx = cy = 800
def sector(a0, a1, w, hh):
    ang = np.radians(a0 + (a1 - a0) * np.abs(((np.arange(hh) / hh * 4) % 2) - 1)); rad = np.linspace(150, 640, w)
    X = (cx + np.cos(ang)[:, None] * rad).astype(int); Y = (cy + np.sin(ang)[:, None] * rad).astype(int)
    return S[Y, X]
L = 370; mid = Sw * 2 - 2 * L
wall = gaussian_filter(sector(100, 117, L, Sh), (1.2, 1.2, 0))
lum = wall.mean(2, keepdims=True); wall = np.clip(lum + (wall - lum) * 1.25, 0, 255)
veil = np.array([255, 176, 84.]); wall = wall * .74 + veil * .26
outer = np.asarray(Image.fromarray(np.clip(o, 0, 255).astype('uint8')).resize((mid + 80, Sh))).astype(float)
sheet = np.zeros((Sh, Sw * 2, 3)); sheet[:, :L] = wall; sheet[:, -L:] = wall[:, ::-1]
ramp = np.ones(mid + 80); ramp[:40] = np.linspace(0, 1, 40); ramp[-40:] = np.linspace(1, 0, 40); ramp = ramp[None, :, None]
a, b = L - 40, L + mid + 40
sheet[:, a:L] = wall[:, -1:]*0 + wall[:, -40:]; sheet[:, L:L + mid] = outer[:, 40:-40]; 
sheet[:, a:b] = sheet[:, a:b] * (1 - ramp) + outer * ramp
tip = np.exp(-(np.arange(Sw * 2) / 26.) ** 2) + np.exp(-((Sw * 2 - np.arange(Sw * 2)) / 26.) ** 2)
tip = np.clip(tip, 0, .9)[None, :, None]; sheet = sheet * (1 - tip) + np.array([255, 240, 214.]) * tip
Image.fromarray(np.clip(sheet, 0, 255).astype('uint8')).save(f'{out}/segment.webp', quality=82, method=6)

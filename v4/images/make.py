"""Prints the site's pictures from raw microscope frames.

Source: JUMP Cell Painting dataset cpg0016, source_4, plate BR00117035, in the Cell Painting Gallery
(CC0 1.0). Each frame is five separate greyscale photographs, one per fluorescent stain. Three are used as printing
inks. Changes made: contrast, ink colours, rotation and cropping. Nothing is drawn, generated or retouched.
Run: python3 images/make.py   (needs numpy, pillow, tifffile, imagecodecs)
"""
import io, os, sys, urllib.request
import numpy as np, tifffile
from PIL import Image, ImageFilter
ROOT = 'https://cellpainting-gallery.s3.amazonaws.com/cpg0016-jump/source_4/images/2021_04_26_Batch1/images/BR00117035__2021-05-02T16_02_51-Measurement1/Images/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'img')
CACHE = os.environ.get('CELL_CACHE', '/tmp/mars-cells')
YELLOW, PLUM, TEAL = '#f8ed43', '#8c4c62', '#064f6e'  # combination 168, Sanzo Wada

def frame(name, ch):
    os.makedirs(CACHE, exist_ok=True)
    f = f'{name}p01-ch{ch}sk1fk1fl1.tiff'; p = os.path.join(CACHE, f)
    if not os.path.exists(p): open(p, 'wb').write(urllib.request.urlopen(ROOT + f, timeout=60).read())
    a = tifffile.imread(p).astype(np.float32); lo = np.percentile(a, 3)
    return np.clip((a - lo) / (np.percentile(a, 99.6) - lo), 0, 1)
curve = lambda a, lo, hi, g: np.clip((a - lo) / (hi - lo), 0, 1) ** g
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255

def plates(name, turn):
    """Three printing plates: cell bodies, mitochondria, nuclei. Nuclei knock out the other two, and mitochondria knock out the body, so each ink prints clean."""
    c = {k: np.rot90(frame(name, k), turn) for k in (1, 2, 3, 5)}
    body = curve(.55 * c[2] + .45 * c[3], .07, .62, .8); mito = curve(c[1], .13, .8, 1.05) * .9; nuc = curve(c[5], .14, .62, .9)
    keep = 1 - .92 * nuc; solid = np.maximum(np.maximum(body * .55, mito * .8) * keep, nuc)
    return dict(body=body * keep * (1 - .8 * mito), mito=mito * keep, nuc=nuc, solid=solid)

def ink(layers):
    o = np.ones(layers[0][0].shape + (3,), np.float32)
    for a, h in layers: o *= 1 - a[..., None] * (1 - rgb(h))
    return Image.fromarray((np.clip(o, 0, 1) * 255).astype('uint8'))

def save(im, name, box=None, width=None, q=80):
    if box: im = im.crop(box)
    if width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    if width and width > 1080: im = im.filter(ImageFilter.UnsharpMask(1.6, 60, 2))
    im.save(os.path.join(OUT, name + '.webp'), quality=q, method=6)
    print(name, im.size, os.path.getsize(os.path.join(OUT, name + '.webp')) // 1024, 'KB')

os.makedirs(OUT, exist_ok=True)
hero = plates('r13c23f05', 0)
save(ink([(hero['body'], YELLOW), (hero['mito'], PLUM), (hero['nuc'], TEAL)]), 'cells', (113, 60, 1080, 1080), 1500)

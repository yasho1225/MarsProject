"""Makes the web pictures for Closer from the originals.
   python3 scripts/photos.py ORIGINALS_FOLDER
Pictures are cropped and resized only. Two things are added where noted in the credits: a transparent sky for the hero, and soft edges for maps in the dive."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
SRC = Path(sys.argv[1]); HERE = Path(__file__).resolve().parent.parent / 'closer'; OUT = HERE / 'public/mars'; OUT.mkdir(parents=True, exist_ok=True)
C = 'https://commons.wikimedia.org/wiki/File:'
data = {}

def soften(im, f):
    """Transparent edges, f = share of the shorter side."""
    w, h = im.size; k = max(2, int(min(w, h) * f))
    x = np.minimum(np.arange(w), np.arange(w)[::-1]) / k; y = np.minimum(np.arange(h), np.arange(h)[::-1]) / k
    a = np.clip(np.minimum(x[None, :], y[:, None]), 0, 1); a = a * a * (3 - 2 * a)
    im = im.convert('RGB'); im.putalpha(Image.fromarray((a * 255).astype('uint8'))); return im

def save(name, im, sizes, **info):
    sizes = [s for s in sizes if s <= im.width * 1.05] or [im.width]
    for s in sizes:
        im.resize((s, round(s * im.height / im.width)), Image.LANCZOS).save(OUT / f'{name}-{s}.webp', quality=78, method=5)
    data[name] = {**info, 'sizes': sizes, 'ratio': round(im.width / im.height, 4)}

def rgb(n): return Image.open(SRC / f'{n}.jpg').convert('RGB')
JPL = 'NASA/JPL-Caltech/MSSS'
def pj(n): return f'https://images.nasa.gov/details/{n}'

# Hero. The ground is also saved without its sky, so the headline can stand behind the mountains.
im = rgb('PIA19912').crop((6, 4, 2274, 1112)); a = np.asarray(im).astype(int); h, w = a.shape[:2]
sky = np.zeros((h, w), bool); ref = a[20:60].mean(0)
near = np.abs(a - ref[None]).sum(2) < 62
for x in range(w):
    bad = np.flatnonzero(~near[60:, x]); sky[:60 + (bad[0] if len(bad) else 0), x] = True
mask = Image.fromarray(((~sky) * 255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(0.9))
S = [900, 1500, 2268]
save('hero', im, S, what='Mount Sharp, seen from the rover', alt='Layered hills on Mars under a pale sky, with a dark ridge in front and tan cliffs behind.', credit=JPL, id='PIA19912', page=pj('PIA19912'), note='Colors are NASA’s white-balanced version, as the rocks would look in daylight on Earth. The sky is continued in flat color above the picture.')
land = im.copy(); land.putalpha(mask); save('heroland', land, S, what='', alt='', credit=JPL, id='PIA19912', page=pj('PIA19912'))

# The dive
g = Image.open(SRC / 'global.jpg').convert('RGB'); W, H = g.size; lx, ly = (137.4417 + 180) / 360 * W, (90 + 4.5895) / 180 * H
# The map ends at 180 degrees east, so it is wrapped to put the landing site in the middle.
g = Image.fromarray(np.roll(np.asarray(g), int(W / 2 - lx), axis=1)); lx = W / 2 + (lx % 1)
def km(wide, tall): return g.crop((int(lx - wide / 2), int(ly - tall / 2), int(lx + wide / 2), int(ly + tall / 2)))
save('planet', km(7800, 6000), [1300, 2000], what='Map of Mars', alt='A wide map of the Martian surface: smooth northern plains above, cratered highlands below.', credit='NASA/JPL/USGS', id='Viking MDIM 2.1', page='https://astrogeology.usgs.gov/search/map/mars_viking_colorized_global_mosaic_232m', note='Cropped from the 1 km per pixel global mosaic.')
save('region', soften(km(1300, 1000), .1), [1300], what='', alt='', credit='NASA/JPL/USGS', id='Viking MDIM 2.1', page='')
save('gale', soften(rgb('PIA15687').crop((2, 6, 1562, 1526)), .1), [800, 1560], what='Gale crater from orbit', alt='Gale crater from above, a wide bowl with a tall layered mountain in the middle.', credit='NASA/JPL-Caltech/ESA/DLR/FU Berlin/MSSS', id='PIA15687', page=pj('PIA15687'), note='The thin oval is NASA’s planned landing area. Edges softened.')
save('fan', soften(rgb('PIA16158').crop((174, 104, 2650, 2480)), .07), [1000, 1800], what='Elevation map of the landing area', alt='A colored elevation map with a fan of sediment marked below a channel called Peace Vallis, and a cross where the rover landed.', credit='NASA/JPL-Caltech/UofA', id='PIA16158', page=pj('PIA16158'), note='Labels and colors are NASA’s: red is high, blue is low. Edges softened.')
save('rover', soften(rgb('PIA16141').crop((3, 3, 571, 640)), .16), [568], what='The rover and its first tracks, from orbit', alt='The Curiosity rover from orbit, a small bright dot at the end of two thin wheel tracks.', credit='NASA/JPL-Caltech/Univ. of Arizona', id='PIA16141', page=pj('PIA16141'), note='Color is exaggerated by NASA to bring out detail. Edges softened.')
wide = rgb('PIA16156'); m = np.asarray(wide).max(2) > 26
m = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(61)).filter(ImageFilter.GaussianBlur(22)); wide.putalpha(m)
save('slabwide', wide, [936], what='', alt='', credit=JPL, id='PIA16156', page='')
hot = rgb('PIA17062')
save('slab', hot, [1000, 1800], what='Hottah, a broken slab of gravel turned to stone', alt='A tilted slab of rock broken along its edge, with rounded gray pebbles set into it.', credit=JPL, id='PIA17062', page=pj('PIA17062'), note='The scale on this site follows the 5 cm bar in this picture.')
save('stone', hot.crop((700, 60, 2700, 1460)), [1000, 2000], what='Rounded pebbles in Hottah', alt='Close view of smooth gray pebbles held in pale, sandy rock.', credit=JPL, id='PIA17062', page=pj('PIA17062'), note='A closer crop of the same picture.')
save('pebbles', hot.crop((0, 200, 4372, 2350)), [900, 1800, 2900], what='The upper part of Hottah', alt='The upper edge of the Hottah slab. Gray and white pebbles sit in the rock and on the reddish ground below it.', credit=JPL, id='PIA17062', page=pj('PIA17062'), note='A crop of the same picture, used for measuring.')
save('twins', rgb('PIA16189'), [900, 1800], what='Gravel on Mars and gravel on Earth', alt='Two pictures side by side. Left, rounded gravel in a rock on Mars. Right, rounded gravel in a stream deposit on Earth. They look alike.', credit='NASA/JPL-Caltech/MSSS and PSI', id='PIA16189', page=pj('PIA16189'))

# Other pages
save('layers', rgb('PIA21042').crop((6, 6, 1338, 1194)), [800, 1332], what='Murray Buttes, lower Mount Sharp', alt='Two buttes of thin, stacked rock layers with a dusty slope between them.', credit=JPL, id='PIA21042', page=pj('PIA21042'))
save('valley', rgb('PIA26011').crop((95, 142, 2800, 1180)), [900, 1600, 2200], what='Marker Band Valley, seen from above', alt='A dark valley far below a slope covered in broken rock.', credit=JPL, id='PIA26011', page=pj('PIA26011'), note='Colors adjusted by NASA to daylight on Earth.')
save('sunset', rgb('PIA19400').crop((4, 4, 1340, 1060)), [800, 1336], what='Sunset in Gale crater', alt='The Sun, small and white in a blue glow, setting behind dark hills on Mars.', credit='NASA/JPL-Caltech/MSSS/Texas A&M Univ.', id='PIA19400', page=pj('PIA19400'))
(HERE / 'src/photos.json').write_text(json.dumps(data, indent=1, ensure_ascii=False) + '\n')
Image.open(OUT / 'hero-2268.webp').convert('RGB').crop((380, 60, 2268, 1052)).resize((1200, 630), Image.LANCZOS).save(HERE / 'public/og.jpg', quality=84)
print(sum(f.stat().st_size for f in OUT.iterdir()) // 1024, 'KB', len(list(OUT.iterdir())), 'files')

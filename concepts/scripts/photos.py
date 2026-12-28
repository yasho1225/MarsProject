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

def island(im, seed):
    """Transparent, uneven edges, so a map never shows as a rectangle."""
    w, h = im.size; rng = np.random.default_rng(seed)
    rough = np.asarray(Image.fromarray((rng.random((9, 9)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC)).astype(float) / 255
    x, y = np.meshgrid(np.linspace(-1, 1, w), np.linspace(-1, 1, h)); d = (np.abs(x) ** 3 + np.abs(y) ** 3) ** (1 / 3)
    a = np.clip((1 - d - 0.16 * rough) / 0.34, 0, 1); a = a * a * (3 - 2 * a)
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
im = rgb('PIA19912').crop((6, 4, 2274, 1112)); 
# The sky is blue and the ground is not, so warmth finds the ridge line cleanly.
a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.6))).astype(int); h, w = a.shape[:2]
warm = a[..., 0] - a[..., 2] > -7; sky = np.arange(h)[:, None] < np.argmax(warm[60:], 0)[None] + 60
mask = Image.fromarray(((~sky) * 255).astype('uint8')).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(0.9))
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
save('fan', island(rgb('PIA16158').crop((174, 104, 2650, 2480)), 3), [1000, 1800, 2476], what='Elevation map of the landing area', alt='A colored elevation map with a fan of sediment marked below a channel called Peace Vallis, and a cross where the rover landed.', credit='NASA/JPL-Caltech/UofA', id='PIA16158', page=pj('PIA16158'), note='Labels and colors are NASA’s: red is high, blue is low. Edges softened.')
save('orbit', island(rgb('PIA16057'), 5), [1000, 2000, 3022], what='The landing site from orbit', alt='Dusty ground from orbit with a small blue smudge where the rover landed.', credit='NASA/JPL-Caltech/Univ. of Arizona', id='PIA16057', page=pj('PIA16057'), note='Color is exaggerated by NASA. Edges softened.')
save('rover', soften(rgb('PIA16141').crop((3, 3, 571, 640)), .16), [568], what='The rover and its first tracks, from orbit', alt='The Curiosity rover from orbit, a small bright dot at the end of two thin wheel tracks.', credit='NASA/JPL-Caltech/Univ. of Arizona', id='PIA16141', page=pj('PIA16141'), note='Color is exaggerated by NASA to bring out detail. Edges softened.')
link = rgb('PIA16188'); LINK = dict(credit=JPL, id='PIA16188', page=pj('PIA16188'))
save('link', link, [960], what='Link, a broken slab of gravel turned to stone', alt='Tilted slabs of pale rock full of rounded gravel, on reddish ground with loose pebbles around them.', note='The scale on this site follows the 1 cm bar in this picture.', **LINK)
mars = rgb('PIA16189').crop((4, 4, 898, 1346)); PEB = dict(credit=JPL, id='PIA16189', page=pj('PIA16189'))
save('stone', soften(mars, .1), [894], what='', alt='Close view of smooth, rounded pebbles lying beside a slab of gravel rock.', **PEB)
save('pebbles', rgb('PIA16189').crop((4, 380, 798, 1300)), [794], what='Loose gravel beside Link', alt='Rounded gray and tan pebbles, most of them smaller than a fingertip, lying on red soil beside a slab of rock.', note='A crop of the left half, used for measuring.', **PEB)
save('twins', rgb('PIA16189'), [900, 1800], what='Gravel on Mars and gravel on Earth', alt='Two pictures side by side. Left, rounded gravel in a rock on Mars. Right, rounded gravel in a stream deposit on Earth. They look alike.', credit='NASA/JPL-Caltech/MSSS and PSI', id='PIA16189', page=pj('PIA16189'))

# Other pages
save('layers', rgb('PIA21042').crop((6, 6, 1338, 1194)), [800, 1332], what='Murray Buttes, lower Mount Sharp', alt='Two buttes of thin, stacked rock layers with a dusty slope between them.', credit=JPL, id='PIA21042', page=pj('PIA21042'))
save('valley', rgb('PIA26011').crop((95, 142, 2800, 1180)), [900, 1600, 2200], what='Marker Band Valley, seen from above', alt='A dark valley far below a slope covered in broken rock.', credit=JPL, id='PIA26011', page=pj('PIA26011'), note='Colors adjusted by NASA to daylight on Earth.')
save('sunset', rgb('PIA19400').crop((4, 4, 1340, 1060)), [800, 1336], what='Sunset in Gale crater', alt='The Sun, small and white in a blue glow, setting behind dark hills on Mars.', credit='NASA/JPL-Caltech/MSSS/Texas A&M Univ.', id='PIA19400', page=pj('PIA19400'))
(HERE / 'src/photos.json').write_text(json.dumps(data, indent=1, ensure_ascii=False) + '\n')
Image.open(OUT / 'hero-2268.webp').convert('RGB').crop((380, 60, 2268, 1052)).resize((1200, 630), Image.LANCZOS).save(HERE / 'public/og.jpg', quality=84)
print(sum(f.stat().st_size for f in OUT.iterdir()) // 1024, 'KB', len(list(OUT.iterdir())), 'files')

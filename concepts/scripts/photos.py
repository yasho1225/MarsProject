"""Makes the web pictures for Look closer from the originals.
   python3 scripts/photos.py ORIGINALS_FOLDER
Pictures are cropped, resized and toned to the two page colors. The ground of the hero is also saved with a transparent sky."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
SRC = Path(sys.argv[1]); HERE = Path(__file__).resolve().parent.parent / 'closer'; OUT = HERE / 'public/mars'; OUT.mkdir(parents=True, exist_ok=True)
C = 'https://commons.wikimedia.org/wiki/File:'
data = {}

def save(name, im, sizes, **info):
    sizes = [s for s in sizes if s <= im.width * 1.05] or [im.width]
    for s in sizes:
        im.resize((s, round(s * im.height / im.width)), Image.LANCZOS).save(OUT / f'{name}-{s}.webp', quality=78, method=5)
    data[name] = {**info, 'sizes': sizes, 'ratio': round(im.width / im.height, 4)}

def rgb(n): return Image.open(SRC / f'{n}.jpg').convert('RGB')
def tone(im, white=250.0, keep=.12, deep=1.0):
    """Brings a photograph to the two page colors: dark parts to basalt, light parts to ivory. A little of its own color stays."""
    a = np.asarray(im.convert('RGB')).astype(float); g = np.clip((a @ [.3, .59, .11]) / white, 0, 1)[..., None] ** deep
    dark, light = np.array([24, 18, 16.]), np.array([232, 225, 211.])
    return Image.fromarray(np.clip((dark + (light - dark) * g) * (1 - keep) + a * keep, 0, 255).astype('uint8'))
JPL = 'NASA/JPL-Caltech/MSSS'
def pj(n): return f'https://images.nasa.gov/details/{n}'

# Hero. The ground is also saved without its sky, so the headline can stand behind the mountains.
im = rgb('PIA19912').crop((6, 4, 2274, 1112)); 
# The sky is blue and the ground is not, so warmth finds the ridge line cleanly.
a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.6))).astype(int); h, w = a.shape[:2]
warm = a[..., 0] - a[..., 2] > -7; sky = np.arange(h)[:, None] < np.argmax(warm[60:], 0)[None] + 60
mask = Image.fromarray(((~sky) * 255).astype('uint8')).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(0.9))
S = [900, 1500, 2268]; im = tone(im, 219)
save('hero', im, S, what='Mount Sharp, seen from the rover', alt='Layered hills on Mars under a pale sky, with a dark ridge in front and tan cliffs behind.', credit=JPL, id='PIA19912', page=pj('PIA19912'), note='Toned to the colors of this site. The sky is continued in flat color above the picture.')
land = im.copy(); land.putalpha(mask); save('heroland', land, S, what='', alt='', credit=JPL, id='PIA19912', page=pj('PIA19912'))

# Other pages
save('layers', tone(rgb('PIA21042').crop((6, 6, 1338, 1194)), 190, deep=1.7), [800, 1332], what='Murray Buttes, lower Mount Sharp', alt='Two buttes of thin, stacked rock layers with a dusty slope between them.', credit=JPL, id='PIA21042', page=pj('PIA21042'), note='Toned to the colors of this site.')
save('valley', tone(rgb('PIA26011').crop((95, 142, 2800, 1180)), 235), [900, 1600, 2200], what='Marker Band Valley, seen from above', alt='A dark valley far below a slope covered in broken rock.', credit=JPL, id='PIA26011', page=pj('PIA26011'), note='Toned to the colors of this site.')
save('sunset', tone(rgb('PIA19400').crop((4, 4, 1340, 1060)), 215), [800, 1336], what='Sunset in Gale crater', alt='The Sun, small and white, setting behind dark hills on Mars.', credit='NASA/JPL-Caltech/MSSS/Texas A&M Univ.', id='PIA19400', page=pj('PIA19400'), note='Toned to the colors of this site.')
# How a project works. The top fades out, so the land rises from the page.
im = tone(rgb('PIA19839').crop((6, 40, 2466, 1128)), 215)
h = im.height; fade = Image.fromarray((np.clip((np.arange(h) - 6) / 90, 0, 1)[:, None] * np.ones((1, im.width)) * 255).astype('uint8')); im.putalpha(fade)
save('slabs', im, [900, 1600, 2460], what='Flat sandstone slabs at Kimberley, Gale crater', alt='Broken, flat slabs of rock leading toward low hills on Mars.', credit=JPL, id='PIA19839', page=pj('PIA19839'), note='Toned to the colors of this site. The top fades into the page.')
(HERE / 'src/photos.json').write_text(json.dumps(data, indent=1, ensure_ascii=False) + '\n')
Image.open(OUT / 'hero-2268.webp').convert('RGB').crop((380, 60, 2268, 1052)).resize((1200, 630), Image.LANCZOS).save(HERE / 'public/og.jpg', quality=84)
print(sum(f.stat().st_size for f in OUT.iterdir()) // 1024, 'KB', len(list(OUT.iterdir())), 'files')

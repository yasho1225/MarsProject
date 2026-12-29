"""Makes the pictures for Daybreak: python3 scripts/planet.py GLOBAL_MAP.jpg ELEVATION.jpg PHOTO_FOLDER
The planet is drawn in the browser from two public USGS maps, cut to the side of Mars that is shown."""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
OUT = Path(__file__).resolve().parent.parent / 'daybreak/public/mars'
# Longitudes 180 W to 50 E. Must match LON0 and SPAN in Planet.tsx.
SPAN = 230 / 360
g = Image.open(sys.argv[1]).convert('RGB'); g = g.crop((0, 0, round(g.width * SPAN), g.height))
def grade(im):
    # The colorized map leans pink. Its colors are moved toward the rust and tan the rovers record.
    a = np.asarray(im).astype(np.float32) / 255
    y = a @ np.array([.3, .59, .11], np.float32)
    warm = np.stack([y ** .82 * 1.12, y ** 1.08 * .84, y ** 1.32 * .62], -1)
    return Image.fromarray((np.clip(a * .3 + warm * .7, 0, 1) * 255).astype('uint8'))
for w in (3400, 1800):
    grade(g.resize((w, w * 180 // 230), Image.LANCZOS)).save(OUT / f'map-{w}.webp', quality=62, method=5)
d = Image.open(sys.argv[2]).convert('L').resize((1024, 512), Image.LANCZOS)
d.crop((0, 0, round(1024 * SPAN), 512)).filter(ImageFilter.GaussianBlur(.7)).save(OUT / 'height.webp', quality=92)
P = Path(sys.argv[3]); info = {}
def save(name, file, box, sizes, **k):
    im = Image.open(P / f'{file}.jpg').convert('RGB'); im = im.crop(box) if box else im
    sizes = [s for s in sizes if s <= im.width]
    for s in sizes: im.resize((s, round(s * im.height / im.width)), Image.LANCZOS).save(OUT / f'{name}-{s}.webp', quality=76, method=5)
    info[name] = {**k, 'id': file, 'page': f'https://images.nasa.gov/details/{file}', 'sizes': sizes, 'ratio': round(im.width / im.height, 4)}
save('dusk', 'PIA24937', (0, 0, 1932, 640), [900, 1932], what='Gale crater, morning and afternoon', alt='A wide Martian valley under a sky that runs from amber to deep blue, with a long sunlit slope on the right.', credit='NASA/JPL-Caltech', note='NASA combined black-and-white pictures from a morning and an afternoon and added the color. The rover is cropped out.')
save('dunes', 'PIA18244', None, [900, 1600, 2400], what='Dunes in Nili Patera, from orbit', alt='Smooth red sand dunes seen from straight above, flowing around islands of pale rock.', credit='NASA/JPL-Caltech/Univ. of Arizona', note='Color enhanced by NASA.')
save('ripples', 'PIA24036', None, [900, 1600, 2400], what='A dune and ripples, from orbit', alt='A tall blue-gray dune crossing a field of fine, curling sand ripples, seen from straight above.', credit='NASA/JPL-Caltech/Univ. of Arizona', note='Color enhanced by NASA.')
save('slabs', 'PIA19839' if (P / 'PIA19839.jpg').exists() else 'PIA19839', (10, 60, 2462, 1080), [900, 1600, 2400], what='The Kimberley, Gale crater', alt='Broad slabs of sandstone leading toward the layered foothills of a mountain on Mars.', credit='NASA/JPL-Caltech/MSSS', note='Colors are NASA’s white-balanced version.')
(OUT.parent.parent / 'src/photos.json').write_text(json.dumps(info, indent=1, ensure_ascii=False) + '\n')

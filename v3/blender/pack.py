"""Turn the renders into small WebP files for the site: python pack.py RENDERS ../public/objects"""
import os, sys
from PIL import Image, ImageChops
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
for f in sorted(os.listdir(src)):
    if not f.endswith('.png'): continue
    i = Image.open(os.path.join(src, f)).convert('RGBA'); w, h = i.size; e = w * .045
    # Shadows fade out before the edge of the picture.
    fade = lambda n: Image.frombytes('L', (n, 1), bytes(int(255 * min(1, x / e, (n - 1 - x) / e)) for x in range(n)))
    # The faintest shade, spread over the whole floor, is dropped so no halo shows.
    clear = i.getchannel('A').point(lambda a: max(0, round((a - 20) * 255 / 235)))
    mask = ImageChops.multiply(fade(w).resize((w, h)), fade(h).rotate(90, expand=True).resize((w, h)))
    i.putalpha(ImageChops.multiply(clear, mask))
    i.save(os.path.join(out, f[:-4] + '.webp'), quality=82, alpha_quality=100, method=4)
    # A phone gets a smaller copy.
    os.makedirs(os.path.join(out, 'small'), exist_ok=True); i.thumbnail((560, 560), Image.LANCZOS)
    i.save(os.path.join(out, 'small', f[:-4] + '.webp'), quality=76, alpha_quality=90, method=4)

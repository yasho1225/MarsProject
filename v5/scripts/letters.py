"""Turns the five poster lines into outlines, so each one can stretch to fill its band. Needs fonttools and brotli."""
import json, os
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
here = os.path.dirname(os.path.abspath(__file__))
font = TTFont(here + '/../node_modules/@fontsource/chango/files/chango-latin-400-normal.woff2')
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
lines = ['high school students', 'get a free mentor', 'to do real research', 'online, one-on-one', 'here’s how to join']
out = []
for line in lines:
    x, box, pen = 0, [9e9, 9e9, -9e9, -9e9], SVGPathPen(glyphs, ntos=lambda v: str(round(v)))
    for c in line:
        g = glyphs[cmap[ord(c)]]; g.draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
        b = BoundsPen(glyphs); g.draw(b)
        if b.bounds: box = [min(box[0], x + b.bounds[0]), min(box[1], -b.bounds[3]), max(box[2], x + b.bounds[2]), max(box[3], -b.bounds[1])]
        x += g.width * (.62 if c == ' ' else 1)
    out.append({'text': line, 'box': ' '.join(str(round(v)) for v in (box[0], box[1], box[2] - box[0], box[3] - box[1])), 'path': pen.getCommands()})
with open(here + '/../src/letters.json', 'w') as f: json.dump(out, f, ensure_ascii=False)

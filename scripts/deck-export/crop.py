"""Crop a region (given in 1920px slide coordinates) out of a slide capture."""
import sys
from PIL import Image

src, dst, x, y, w, h = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:7])
im = Image.open(src)
k = im.size[0] / 1920
im.crop((round(x * k), round(y * k), round((x + w) * k), round((y + h) * k))).save(dst)

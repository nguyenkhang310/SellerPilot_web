"""Combine slide captures into one PDF."""
import sys
from PIL import Image

out, *files = sys.argv[1:]
images = [Image.open(f).convert("RGB") for f in files]
images[0].save(out, save_all=True, append_images=images[1:], resolution=144)

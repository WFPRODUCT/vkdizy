# Cuts the cover banners out of the cover presentations for the VK page mock (public/covers).
# Usage: python scripts/vk-covers.py "<folder with originals>"
import sys, os
from PIL import Image
src = sys.argv[1]; fs = sorted(os.listdir(src))
# name: (index in sorted folder listing, left, top, right, bottom) in original pixels
B = {'dvizh': (8, 101, 300, 1107, 600), 'cult-sneaker': (11, 110, 305, 1089, 600),
     'tsifrovoy-dom': (13, 97, 295, 1098, 618), 'bang-media': (15, 101, 295, 1089, 637), 'voiny-dukha': (35, 101, 302, 1089, 578),
     'sergey-didenko': (37, 101, 341, 1098, 664)}
os.makedirs('public/covers', exist_ok=True)
for n, (i, *box) in B.items():
  im = Image.open(os.path.join(src, fs[i])).convert('RGB').crop(tuple(box))
  w = 720; im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(f'public/covers/{n}.webp', 'WEBP', quality=82, method=6)
  # small copy for the hero capsule
  im.resize((360, round(im.height * 360 / im.width)), Image.LANCZOS).save(f'public/covers/{n}-sm.webp', 'WEBP', quality=80, method=6)
  print(n, im.size)

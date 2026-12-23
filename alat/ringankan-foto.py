# Membuat salinan kecil foto untuk ruang 3D: foto/*.jpg -> foto/kecil/*.webp.  Jalankan lagi setiap kali foto diganti:  python3 alat/ringankan-foto.py
from PIL import Image, ImageOps
import glob, os
os.makedirs('foto/kecil', exist_ok=True)
for f in sorted(glob.glob('foto/*.jpg')):
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB'); w = 900 if 'berdua' in f else 720
    im.thumbnail((w, 1600), Image.LANCZOS); o = 'foto/kecil/' + os.path.basename(f)[:-4] + '.webp'; im.save(o, quality=82, method=6); print(o, os.path.getsize(f) // 1000, 'K ->', os.path.getsize(o) // 1000, 'K')

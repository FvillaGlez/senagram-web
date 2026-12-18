#!/usr/bin/env python3
"""Genera versiones WebP responsivas (640, 1280, 1600 px) desde img/ hacia assets/img/.
Respeta la orientación EXIF y nunca amplía una imagen. Uso: python3 tools/optimize-images.py
"""
import json, os, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'img'), os.path.join(ROOT, 'assets', 'img')
WIDTHS = (640, 1280, 1600)
QUALITY = 82

# slug nuevo -> archivo original en img/ (orden = orden de aparición en el sitio anterior)
MAP = {}
for i in range(1, 10):  MAP[f'arena-{i}'] = f'arena{i}.jpg'
for i in range(1, 8):   MAP[f'vidanta-{i}'] = f'vidanta{i}.jpg'
for i, f in enumerate(['la perla (7).jpg', 'la perla (27).jpg', 'la perla (8).jpg', 'la perla (11).jpg',
                       'la perla (16).jpg', 'perla9.jpg', 'perla10.jpg'], 1): MAP[f'perla-{i}'] = f
for i in range(1, 11):  MAP[f'betterware-{i}'] = f'bet{i}.jpg'
for i in range(1, 11):  MAP[f'mosaico-{i}'] = f'mos{i}.jpg'
for i in range(1, 5):   MAP[f'capacidad-{i}'] = f'cap{i}.jpg'
MAP.update({'nosotros': 'somos2.jpg', 'vision': 'vamos.jpg', 'servicio-diseno': 'diseno.jpg',
            'servicio-fabricacion': 'fab.jpg', 'servicio-instalacion': 'instala.jpg'})

manifest = {}
os.makedirs(OUT, exist_ok=True)
for slug, fname in MAP.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, fname))).convert('RGB')
    w0, h0 = im.size
    made = []
    for w in WIDTHS:
        tw = min(w, w0)
        if made and made[-1][0] == tw:
            continue
        th = round(h0 * tw / w0)
        im.resize((tw, th), Image.LANCZOS).save(os.path.join(OUT, f'{slug}-{tw}.webp'), 'WEBP', quality=QUALITY, method=4)
        made.append((tw, th))
    manifest[slug] = {'src': fname, 'w': w0, 'h': h0, 'sizes': made}
json.dump(manifest, open(os.path.join(ROOT, 'tools', 'imagenes.json'), 'w'), indent=1, ensure_ascii=False)
print(len(manifest), 'imágenes procesadas')

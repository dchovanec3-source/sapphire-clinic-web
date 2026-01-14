from PIL import Image
import os

src = "public/brand/logo_original.png"
dst = "public/brand/logo.png"

img = Image.open(src).convert("RGBA")
pixels = img.getdata()

new_pixels = []
# tolerancia bieleho pozadia (čím vyššie, tým viac “vyžerie” aj svetlé časti)
T = 245

for r, g, b, a in pixels:
    if r >= T and g >= T and b >= T:
        new_pixels.append((r, g, b, 0))  # transparent
    else:
        new_pixels.append((r, g, b, a))

img.putdata(new_pixels)

# jemný crop okrajov (odstráni prázdne okolie)
bbox = img.getbbox()
if bbox:
    img = img.crop(bbox)

os.makedirs(os.path.dirname(dst), exist_ok=True)
img.save(dst, "PNG")
print("OK ->", dst)

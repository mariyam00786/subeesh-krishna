import os
from PIL import Image, ImageOps

img_dir = "public/images"
bts_and_hero = [
    "bts-1.jpeg", "bts-2.jpeg", "bts-3.jpeg", "bts-4.jpeg",
    "bts-5.jpeg", "bts-6.jpeg", "bts-7.jpeg", "bts-8.jpeg",
    "bts-9.jpeg", "bts-10.jpeg", "bts-11.jpeg", "bts-12.jpeg",
    "bts-13.jpeg", "bts-14.jpeg", "bts-15.jpeg", "bts-16.jpeg",
    "hero.jpeg"
]

total_before = 0
total_after = 0

for name in bts_and_hero:
    path = os.path.join(img_dir, name)
    if not os.path.exists(path):
        continue
    
    sz_before = os.path.getsize(path)
    total_before += sz_before
    
    with Image.open(path) as im:
        # Correct orientation based on EXIF
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "P"):
            im = im.convert("RGB")
        
        # Resize to max 1400px on longest edge
        im.thumbnail((1400, 1400), Image.Resampling.LANCZOS)
        
        temp_path = path + ".tmp.jpeg"
        im.save(temp_path, "JPEG", quality=82, optimize=True, progressive=True)
    
    sz_after = os.path.getsize(temp_path)
    total_after += sz_after
    
    os.replace(temp_path, path)
    print(f"Optimized {name}: {sz_before / (1024*1024):.2f} MB -> {sz_after / (1024*1024):.2f} MB")

print(f"\nTotal reduction: {total_before / (1024*1024):.2f} MB -> {total_after / (1024*1024):.2f} MB (Saved {((total_before - total_after)/total_before)*100:.1f}%)")

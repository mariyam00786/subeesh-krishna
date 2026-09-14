import os
from PIL import Image, ImageEnhance, ImageFilter
import numpy as np
from scipy.ndimage import gaussian_filter

def generate_perfect_hero():
    src_path = 'public/images/about.jpg'
    img = Image.open(src_path).convert('RGB')
    
    # -------------------------------------------------------------
    # 1. DESKTOP HERO (2560 x 1440, 16:9 Canvas)
    # Subject placed elegantly on the right half with luminous clarity
    # -------------------------------------------------------------
    # Crop Subeesh with natural headroom and full camera rig
    # y: 1420 to 4150, x: 150 to 2650
    cropped_desk = img.crop((150, 1420, 2650, 4150))
    orig_w, orig_h = cropped_desk.size
    
    canvas_w, canvas_h = 2560, 1440
    scale_desk = canvas_h / float(orig_h)
    new_w = int(orig_w * scale_desk)
    new_h = canvas_h
    
    resized_desk = cropped_desk.resize((new_w, new_h), Image.Resampling.LANCZOS)
    arr_desk = np.array(resized_desk, dtype=np.float32)
    
    r = arr_desk[:, :, 0]
    g = arr_desk[:, :, 1]
    b = arr_desk[:, :, 2]
    
    # Hollywood panchromatic portrait luminance curve:
    # Lift face, skin tones, and key-light highlights naturally
    lum = 0.62 * r + 0.33 * g + 0.05 * b
    Y, X = np.mgrid[0:new_h, 0:new_w]
    
    # Elegant shirt attenuation (soft charcoal, preserves fabric texture without overpowering face)
    shirt_cand = (Y > 640) & (X < 2150) & (lum > 70)
    factor = np.ones_like(lum)
    factor[shirt_cand] = 0.32
    factor_smooth = gaussian_filter(factor, sigma=15)
    lum_adjusted = lum * factor_smooth
    
    # Tone curve: luminous midtones, crisp highlights, deep pure blacks
    norm = lum_adjusted / 255.0
    norm_lifted = np.power(norm, 0.88)
    clean_floor = 0.03
    norm_clean = np.maximum(0, (norm_lifted - clean_floor) / (1.0 - clean_floor))
    bw_desk = np.clip(norm_clean * 255.0 * 1.08, 0, 255).astype(np.uint8)
    bw_desk_rgb = np.stack([bw_desk, bw_desk, bw_desk], axis=-1)
    
    # Soft organic feathering for seamless integration into pure black background
    fade_x = np.clip(X / 320.0, 0, 1)
    smooth_x = (1.0 - np.cos(fade_x * np.pi)) / 2.0
    
    fade_y_bot = np.clip((new_h - Y) / 120.0, 0, 1)
    smooth_y_bot = (1.0 - np.cos(fade_y_bot * np.pi)) / 2.0
    
    fade_y_top = np.clip(Y / 80.0, 0, 1)
    smooth_y_top = (1.0 - np.cos(fade_y_top * np.pi)) / 2.0
    
    fade_x_right = np.clip((new_w - X) / 60.0, 0, 1)
    smooth_x_right = (1.0 - np.cos(fade_x_right * np.pi)) / 2.0
    
    mask_desk = smooth_x * smooth_y_bot * smooth_y_top * smooth_x_right
    alpha_desk = Image.fromarray((mask_desk * 255).astype(np.uint8), mode='L')
    
    paste_x = canvas_w - new_w
    paste_y = 0
    
    canvas_desk = Image.new('RGB', (canvas_w, canvas_h), (0, 0, 0))
    canvas_desk.paste(Image.fromarray(bw_desk_rgb), (paste_x, paste_y), alpha_desk)
    
    # Sharpness polish
    enh_desk = ImageEnhance.Sharpness(canvas_desk)
    canvas_desk = enh_desk.enhance(1.15)
    canvas_desk.save('public/images/hero-bw.jpg', quality=96)
    print("Generated public/images/hero-bw.jpg successfully!")

    # -------------------------------------------------------------
    # 2. MOBILE HERO (1120 x 1200, Tailored Portrait Framing)
    # Perfectly centered Subeesh + Cinema Camera for mobile viewports
    # -------------------------------------------------------------
    target_mob_h = 1200
    scale_mob = target_mob_h / float(orig_h)
    target_mob_w = int(orig_w * scale_mob)
    
    resized_mob = cropped_desk.resize((target_mob_w, target_mob_h), Image.Resampling.LANCZOS)
    arr_mob = np.array(resized_mob, dtype=np.float32)
    
    r_m = arr_mob[:, :, 0]
    g_m = arr_mob[:, :, 1]
    b_m = arr_mob[:, :, 2]
    lum_m = 0.62 * r_m + 0.33 * g_m + 0.05 * b_m
    Y_m, X_m = np.mgrid[0:target_mob_h, 0:target_mob_w]
    
    shirt_m = (Y_m > 530) & (X_m < 850) & (lum_m > 70)
    factor_m = np.ones_like(lum_m)
    factor_m[shirt_m] = 0.32
    factor_m_smooth = gaussian_filter(factor_m, sigma=12)
    lum_m_adjusted = lum_m * factor_m_smooth
    
    norm_m = lum_m_adjusted / 255.0
    norm_m_lifted = np.power(norm_m, 0.88)
    norm_m_clean = np.maximum(0, (norm_m_lifted - clean_floor) / (1.0 - clean_floor))
    bw_mob = np.clip(norm_m_clean * 255.0 * 1.08, 0, 255).astype(np.uint8)
    bw_mob_rgb = np.stack([bw_mob, bw_mob, bw_mob], axis=-1)
    
    fade_m_bot = np.clip((target_mob_h - Y_m) / 180.0, 0, 1)
    smooth_m_bot = (1.0 - np.cos(fade_m_bot * np.pi)) / 2.0
    fade_m_top = np.clip(Y_m / 60.0, 0, 1)
    smooth_m_top = (1.0 - np.cos(fade_m_top * np.pi)) / 2.0
    fade_m_left = np.clip(X_m / 100.0, 0, 1)
    smooth_m_left = (1.0 - np.cos(fade_m_left * np.pi)) / 2.0
    fade_m_right = np.clip((target_mob_w - X_m) / 80.0, 0, 1)
    smooth_m_right = (1.0 - np.cos(fade_m_right * np.pi)) / 2.0
    
    mask_mob = smooth_m_bot * smooth_m_top * smooth_m_left * smooth_m_right
    alpha_mob = Image.fromarray((mask_mob * 255).astype(np.uint8), mode='L')
    
    canvas_mob = Image.new('RGB', (target_mob_w, target_mob_h), (0, 0, 0))
    canvas_mob.paste(Image.fromarray(bw_mob_rgb), (0, 0), alpha_mob)
    
    enh_mob = ImageEnhance.Sharpness(canvas_mob)
    canvas_mob = enh_mob.enhance(1.15)
    canvas_mob.save('public/images/hero-mobile.jpg', quality=96)
    print("Generated public/images/hero-mobile.jpg successfully!")

if __name__ == '__main__':
    generate_perfect_hero()

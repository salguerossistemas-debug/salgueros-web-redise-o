import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

out_dir = os.path.join('catalogo_whatsapp', 'diseno_perfil')
os.makedirs(out_dir, exist_ok=True)

# 1. GENERAR FOTO DE PERFIL CIRCULAR PERFECTA (800x800)
# Debe tener margen seguro para que el recorte circular de WhatsApp no corte el sello.
perfil_size = (800, 800)
# Fondo suave crema característico de Salgueros (#FAF7F2)
perfil_img = Image.new('RGB', perfil_size, color=(250, 247, 242))
sello = Image.open('assets/img/sello.png').convert('RGBA')

# El sello al 68% del tamaño para respetar la zona circular segura
sello_dim = int(perfil_size[0] * 0.68)
sello_resized = sello.resize((sello_dim, int(sello_dim * (sello.size[1]/sello.size[0]))), Image.Resampling.LANCZOS)
pos_sello = ((perfil_size[0] - sello_resized.size[0]) // 2, (perfil_size[1] - sello_resized.size[1]) // 2)

perfil_img.paste(sello_resized, pos_sello, sello_resized)
perfil_path = os.path.join(out_dir, 'foto_perfil_whatsapp.jpg')
perfil_img.save(perfil_path, quality=95)
print(f"Foto de perfil guardada en: {perfil_path}")

# 2. GENERAR PORTADA / BANNER DE WHATSAPP (1200x675 - Proporción 16:9)
banner_w, banner_h = 1200, 675
banner = Image.new('RGB', (banner_w, banner_h), color=(68, 33, 0)) # Marrón tostado Salgueros

# Usar el poster de hojaldre o artesanos como fondo con opacidad elegante
if os.path.exists('assets/img/hojaldre-hero-poster.jpg'):
    bg_img = Image.open('assets/img/hojaldre-hero-poster.jpg').convert('RGBA')
    bg_img = bg_img.resize((banner_w, banner_h), Image.Resampling.LANCZOS)
    # Crear un overlay oscuro degradado para que el texto y logo se lean impecables
    overlay = Image.new('RGBA', (banner_w, banner_h), color=(45, 20, 0, 160))
    bg_composited = Image.alpha_composite(bg_img, overlay)
    banner.paste(bg_composited.convert('RGB'), (0, 0))

draw = ImageDraw.Draw(banner)

# Agregar logotipo o sello centrado
sello_portada_h = 240
sello_portada_w = int(sello.size[0] * (sello_portada_h / sello.size[1]))
sello_portada = sello.resize((sello_portada_w, sello_portada_h), Image.Resampling.LANCZOS)

banner.paste(sello_portada, ((banner_w - sello_portada_w) // 2, 70), sello_portada)

# Tipografías del sistema
try:
    font_title = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 44)
    font_sub = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 24)
    font_chips = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 20)
except Exception:
    font_title = ImageFont.load_default()
    font_sub = ImageFont.load_default()
    font_chips = ImageFont.load_default()

title_text = "Hojaldres Artesanales Salgueros"
bbox_t = draw.textbbox((0, 0), title_text, font=font_title)
tw = bbox_t[2] - bbox_t[0]
draw.text(((banner_w - tw) // 2, 340), title_text, fill=(254, 240, 138), font=font_title) # Dorado suave

sub_text = "Horneado fresco cada día en Bogotá · Tradición desde siempre"
bbox_s = draw.textbbox((0, 0), sub_text, font=font_sub)
sw = bbox_s[2] - bbox_s[0]
draw.text(((banner_w - sw) // 2, 410), sub_text, fill=(245, 245, 244), font=font_sub)

# Barra inferior con especialidades
features_text = "🥐 Pasteles de Hojaldre   |   🥟 Pasabocas para Eventos   |   🥨 Corazones & Galletas"
bbox_f = draw.textbbox((0, 0), features_text, font=font_chips)
fw = bbox_f[2] - bbox_f[0]

# Rectángulo elegante detrás de los chips
rect_h = 48
rect_y = 510
rect_pad = 28
draw.rounded_rectangle(
    [((banner_w - fw) // 2 - rect_pad, rect_y), ((banner_w + fw) // 2 + rect_pad, rect_y + rect_h)],
    radius=24,
    fill=(217, 119, 6, 200) # Ámbar cálido
)
draw.text(((banner_w - fw) // 2, rect_y + 11), features_text, fill=(255, 255, 255), font=font_chips)

banner_path = os.path.join(out_dir, 'portada_fondo_whatsapp.jpg')
banner.save(banner_path, quality=95)
print(f"Portada de WhatsApp guardada en: {banner_path}")

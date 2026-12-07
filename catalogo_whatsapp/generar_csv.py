import os
import csv
import re

with open('js/data.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Extraer el bloque products: [ ... ]
m = re.search(r'products:\s*\[(.*?)\]\s*,', text, re.DOTALL)
if not m:
    print("No se encontró el bloque products")
    exit(1)

block = m.group(1)
items = re.findall(r'\{([^{}]+)\}', block)

products = []
for item in items:
    id_m = re.search(r'id:\s*"([^"]+)"', item)
    cat_m = re.search(r'cat:\s*"([^"]+)"', item)
    name_m = re.search(r'name:\s*"([^"]+)"', item)
    pack_m = re.search(r'pack:\s*"([^"]+)"', item)
    desc_m = re.search(r'desc:\s*"([^"]+)"', item)
    
    if id_m and name_m:
        products.append({
            'id': id_m.group(1),
            'cat': cat_m.group(1) if cat_m else 'pasteles',
            'name': name_m.group(1),
            'pack': pack_m.group(1) if pack_m else 'Unidad',
            'desc': desc_m.group(1) if desc_m else ''
        })

csv_path = os.path.join('catalogo_whatsapp', 'catalogo_meta_whatsapp.csv')
with open(csv_path, 'w', encoding='utf-8-sig', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(['id', 'title', 'description', 'availability', 'condition', 'price', 'link', 'brand', 'product_type'])
    for p in products:
        writer.writerow([
            p['id'],
            p['name'],
            f"{p['desc']} Presentación: {p['pack']}.",
            'in stock',
            'new',
            '5000 COP',
            f"https://salgueros.com/productos.html#{p['id']}",
            'Salgueros',
            p['cat'].capitalize()
        ])

print(f"CSV generado exitosamente con {len(products)} productos en: {csv_path}")

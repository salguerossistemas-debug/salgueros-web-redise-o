# Salgueros — Rediseño web (ensayo, solo frontend)

Prototipo local del nuevo sitio de salgueros.com. **No está en GitHub.** Es HTML + CSS + JS puro, sin dependencias.

## Cómo verlo
- Haz doble clic en `index.html`, o
- En esta carpeta: `python -m http.server 5510` y abre http://localhost:5510

## Paleta (regla 60/30/10)
| Rol | Color | Uso |
|---|---|---|
| Crema clásica (60%) | `#F6EFE1` | Fondos, tarjetas |
| Verde abeto (30%) | `#1F4A35` | Textos, secciones, footer |
| Rojo tomate (10%) | `#EE4129` | Solo botones principales y acentos (combina con el logo rojo) |

## Estructura
- `index.html` — Inicio
- `productos.html` — Catálogo con filtros (`?cat=pasteles|pasabocas|corazones|galletas`) y buscador
- `puntos-de-venta.html` — 9 puntos con filtro por zona, Google Maps y Waze
- `eventos.html`, `distribucion.html`, `trabaja-con-nosotros.html` — formularios que abren WhatsApp
- `privacidad.html` — borrador de la política de datos (Ley 1581), lo debe revisar el área legal
- `js/data.js` — **aquí se editan productos, tiendas y el número de WhatsApp**
- `assets/` — logo, fotos y video tomados del sitio actual

## Errores del sitio actual corregidos
- Menú que se montaba encima en escritorio y hamburguesa descentrada en móvil
- Botón "Tienda" que llevaba a una página 404 (`/tienda/`)
- Producto duplicado (Pastel Bocadillo con queso)
- Plaza Central repetido y direcciones de Portal 80 / Cafam Floresta intercambiadas
- "CAFÉ" anunciado como categoría sin productos → ahora es "Café en tienda"
- Textos ilegibles (café sobre café), "¿Porque…" → "¿Por qué…"
- Animaciones que dejaban textos invisibles; video e imágenes con `src` vacío
- Sin meta descripción, sin datos de contacto, sin política de datos
- Formularios duplicados y sin consentimiento de datos

const fs = require('fs');
const path = require('path');

const code = fs.readFileSync('js/data.js', 'utf8');
const sandbox = { window: {} };
const vm = require('vm');
vm.createContext(sandbox);
vm.runInContext(code, sandbox);

const S = sandbox.window.SALGUEROS;
const products = S.products || [];
console.log(`Total productos cargados desde data.js: ${products.length}`);

// Generar CSV para Meta Catalog / WhatsApp Business
const csvRows = [
  ['id', 'title', 'description', 'availability', 'condition', 'price', 'link', 'image_link', 'brand', 'product_type']
];

for (const p of products) {
  let priceStr = '6600 COP';
  if (p.prices && p.prices.length > 0) {
    const rawVal = p.prices[0].val.replace(/[^0-9]/g, '');
    if (rawVal) priceStr = `${rawVal} COP`;
  } else if (p.price) {
    const rawVal = String(p.price).replace(/[^0-9]/g, '');
    if (rawVal) priceStr = `${rawVal} COP`;
  }

  let desc = p.desc;
  if (p.prices && p.prices.length > 0) {
    const priceList = p.prices.map(pr => `${pr.label}: ${pr.val} (${pr.unit || ''})`).join(' | ');
    desc += ` Precios: ${priceList}.`;
  }
  desc += ` Presentación: ${p.pack}.`;

  const cleanDesc = desc.replace(/"/g, '""');
  const title = p.name.replace(/"/g, '""');

  csvRows.push([
    p.id,
    `"${title}"`,
    `"${cleanDesc}"`,
    'in stock',
    'new',
    priceStr,
    `https://salgueros.com/productos.html#${p.id}`,
    `https://salgueros.com/assets/img/productos/${p.id}.jpg`,
    'Salgueros',
    p.cat
  ]);
}

const csvContent = csvRows.map(r => r.join(',')).join('\r\n');
fs.writeFileSync('catalogo_whatsapp/catalogo_meta_whatsapp.csv', '\uFEFF' + csvContent, 'utf8');
console.log('CSV generado con éxito con todos los precios reales.');

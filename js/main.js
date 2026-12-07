/* Salgueros — Sitio web oficial. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  let io; // observador de .reveal (declarado arriba para evitar TDZ)
  const S = window.SALGUEROS;
  const page = document.body.dataset.page || "";
  const waLink = (msg, phone) => `https://wa.me/${phone || S.whatsapp}?text=${encodeURIComponent(msg)}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  

  const icons = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.3-1.7a11.8 11.8 0 0 0 5.6 1.4 11.8 11.8 0 0 0 8.4-20.1z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3a5 5 0 0 0 4 4v3.2a8 8 0 0 1-4-1.2v6.5A6.5 6.5 0 1 1 10 9v3.3a3.3 3.3 0 1 0 3.3 3.2V3h3.2z"/></svg>',
    in: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/></svg>'
  };

  /* ---------- Header ---------- */
  const nav = [
    { href: "index.html", label: "Inicio", key: "inicio" },
    { href: "productos.html", label: "Productos", key: "productos" },
    { href: "puntos-de-venta.html", label: "Puntos de venta", key: "puntos" },
    { href: "eventos.html", label: "Eventos", key: "eventos" },
    { href: "distribucion.html", label: "Distribución", key: "distribucion" },
    { href: "trabaja-con-nosotros.html", label: "Trabaja con nosotros", key: "trabaja" }
  ];
  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.className = "site-header";
    headerEl.innerHTML = `
      <div class="awning-strip" aria-hidden="true"></div>
      <div class="container site-header__inner">
        <a class="brand" href="index.html" aria-label="Salgueros, ir al inicio">
          <img src="assets/img/logo.webp" alt="Salgueros" width="130" height="85" fetchpriority="high" decoding="async">
        </a>
        <nav class="main-nav" id="main-nav" aria-label="Principal">
          <ul>
            ${nav.map((n) => `<li><a href="${n.href}"${n.key === page ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}
          </ul>
          <a class="btn btn--primary btn--block mobile-cta" href="${waLink("Hola Salgueros, quiero hacer un pedido.")}" target="_blank" rel="noopener noreferrer">${icons.wa} Pedir por WhatsApp</a>
        </nav>
        <div class="header-actions">
          <a class="btn btn--primary btn--sm" href="${waLink("Hola Salgueros, quiero hacer un pedido.")}" target="_blank" rel="noopener noreferrer">${icons.wa} Pedir ahora</a>
          <button class="nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Abrir menú"><span></span></button>
        </div>
      </div>`;

    const toggle = headerEl.querySelector(".nav-toggle");
    const menu = headerEl.querySelector("#main-nav");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    window.matchMedia("(min-width: 1061px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });

    const onScroll = () => headerEl.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer ---------- */
  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.className = "site-footer";
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="assets/img/logo.webp" alt="Salgueros" width="200" height="200" loading="lazy">
            <p>Hojaldres, pasteles y pasabocas horneados cada día en Bogotá.</p>
            <div class="socials">
              <a href="${S.social.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Salgueros">${icons.ig}</a>
              <a href="${S.social.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Salgueros">${icons.fb}</a>
              <a href="${S.social.tiktok}" target="_blank" rel="noopener noreferrer" aria-label="TikTok de Salgueros">${icons.tt}</a>
              <a href="${S.social.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Salgueros">${icons.in}</a>
            </div>
          </div>
          <div>
            <h4>Explora</h4>
            <ul>
              <li><a href="productos.html">Productos</a></li>
              <li><a href="puntos-de-venta.html">Puntos de venta</a></li>
              <li><a href="eventos.html">Eventos empresariales</a></li>
              <li><a href="distribucion.html">Distribución</a></li>
            </ul>
          </div>
          <div>
            <h4>Empresa</h4>
            <ul>
              <li><a href="trabaja-con-nosotros.html">Trabaja con nosotros</a></li>
              <li><a href="privacidad.html">Tratamiento de datos</a></li>
              <li><a href="privacidad.html#terminos">Términos y condiciones</a></li>
              <li><a href="#" id="pqr-link">Cuéntanos tu experiencia (PQR)</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li><a href="${waLink("Hola Salgueros, quiero más información.")}" target="_blank" rel="noopener noreferrer">WhatsApp: ${S.whatsappLabel}</a></li>
              <li>Bogotá, Colombia</li>
              <li>Lunes a domingo, en horario de cada punto</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Salgueros. Todos los derechos reservados.</span>
          <span>Datos personales tratados conforme a la Ley 1581 de 2012.</span>
        </div>
      </div>`;
  }

  /* ---------- Botón flotante WhatsApp ---------- */
  const fab = document.createElement("a");
  fab.className = "wa-float";
  fab.href = waLink("Hola Salgueros, quiero hacer un pedido.");
  fab.target = "_blank"; fab.rel = "noopener noreferrer";
  fab.setAttribute("aria-label", "Escríbenos por WhatsApp");
  fab.innerHTML = `${icons.wa}<span>¿Pedimos?</span>`;
  document.body.appendChild(fab);
  // Aparece al bajar (no tapa el hero) y se oculta al llegar al footer (no tapa textos legales).
  const updateFab = () => {
    const f = document.getElementById("site-footer");
    const nearFooter = f && f.getBoundingClientRect().top < window.innerHeight - 40;
    fab.classList.toggle("is-visible", window.scrollY > 420 && !nearFooter);
  };
  updateFab();
  window.addEventListener("scroll", updateFab, { passive: true });

/* ---------- PQR: modal "Cuéntanos tu experiencia" (envía a WhatsApp) ---------- */
  const PQR_PHONE = "573134638937";
  const pqrModal = document.createElement("div");
  pqrModal.className = "modal hidden";
  pqrModal.id = "pqr-modal";
  pqrModal.setAttribute("aria-hidden", "true");
  pqrModal.innerHTML = `
    <div class="modal__overlay"></div>
    <div class="modal__content" role="dialog" aria-modal="true" aria-labelledby="pqr-title">
      <button class="modal__close" type="button" aria-label="Cerrar">&times;</button>
      <h2 id="pqr-title" class="modal__title">Cuéntale tu experiencia a un asesor</h2>
      <form id="pqr-form" class="modal__form" novalidate>
        <div class="field"><label for="pqr-nombre">Nombre</label><input id="pqr-nombre" type="text" required autocomplete="name" placeholder="Ej. Laura Gómez"></div>
        <div class="field"><label for="pqr-telefono">Teléfono</label><input id="pqr-telefono" type="tel" required autocomplete="tel" placeholder="Ej. 3112345678"></div>
        <div class="field"><label for="pqr-mensaje">Mensaje</label><textarea id="pqr-mensaje" rows="3" required placeholder="Cuéntanos tu petición, queja, reclamo o sugerencia"></textarea></div>
        <button type="submit" class="btn btn--primary btn--block">${icons.wa} Enviar por WhatsApp</button>
      </form>
    </div>`;
  document.body.appendChild(pqrModal);

  const pqrForm = pqrModal.querySelector("#pqr-form");
  const setPqr = (open) => {
    pqrModal.classList.toggle("hidden", !open);
    pqrModal.setAttribute("aria-hidden", String(!open));
    if (open) pqrModal.querySelector("#pqr-nombre").focus();
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest("#pqr-link")) { e.preventDefault(); setPqr(true); }
    else if (e.target.closest(".modal__overlay, .modal__close")) setPqr(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setPqr(false); });
  pqrForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (id) => pqrForm.querySelector(id).value.trim();
    const nombre = v("#pqr-nombre"), tel = v("#pqr-telefono"), msg = v("#pqr-mensaje");
    if (!nombre || !tel || !msg) {
      [...pqrForm.querySelectorAll("input,textarea")].find((el) => !el.value.trim()).focus();
      return;
    }
    const text = `Hola Salgueros, quiero enviar una PQR.\nNombre: ${nombre}\nTeléfono: ${tel}\nMensaje: ${msg}`;
    window.open(waLink(text, PQR_PHONE), "_blank", "noopener,noreferrer");
    pqrForm.reset();
    setPqr(false);
  });

  /* ---------- Tarjetas de producto ---------- */
  const formatMoney = (v) => {
    if (v === null || v === undefined) return "";
    const clean = String(v).replace(/[^0-9]/g, "");
    if (clean) return "$" + Number(clean).toLocaleString("es-CO");
    return String(v);
  };

  const productCard = (p) => {
    const cat = S.categories.find((c) => c.id === p.cat);
    const catDef = S.categoryDefaults && S.categoryDefaults[p.cat];
    const prices = p.prices || (catDef ? catDef.prices : null);
    const price = p.price || (catDef ? catDef.price : null);
    const pack = p.pack || (catDef ? catDef.pack : "");

    let pricesHtml = "";
    if (Array.isArray(prices) && prices.length > 0) {
      pricesHtml = `
        <div class="product-card__prices">
          ${prices.map((pr) => `
            <div class="price-row">
              <span class="price-row__label">${esc(pr.label)}:</span>
              <span class="price-row__val">${esc(formatMoney(pr.val))} <small class="price-row__unit">${pr.unit ? esc(pr.unit) : ""}</small></span>
            </div>
          `).join("")}
        </div>`;
    } else if (price) {
      pricesHtml = `
        <div class="product-card__prices">
          <div class="price-row">
            <span class="price-row__label">Precio:</span>
            <span class="price-row__val">${esc(formatMoney(price))}</span>
          </div>
        </div>`;
    }

    return `
      <article class="product-card reveal">
        <div class="product-card__media">
          <img src="assets/img/productos/${p.id}.jpg?v=34" alt="${esc(p.name)}" width="600" height="600" loading="lazy" decoding="async">
          <span class="tag">${cat ? cat.name : ""}</span>
          ${p.tag ? `<span class="tag tag--red">${esc(p.tag)}</span>` : ""}
        </div>
        <div class="product-card__body">
          <h3>${esc(p.name)}</h3>
          <div class="product-card__meta">${esc(pack)}</div>
          <p class="product-card__desc">${esc(p.desc)}</p>
          ${pricesHtml}
          <div class="product-card__actions">
            <a class="btn btn--primary btn--sm" href="${waLink(`Hola Salgueros, quiero pedir: ${p.name}.`)}" target="_blank" rel="noopener noreferrer">${icons.wa} Pedir</a>
            <a class="btn btn--ghost btn--sm" href="puntos-de-venta.html">Dónde comprar</a>
          </div>
        </div>
      </article>`;
  };

  // Favoritos (inicio)
  const favs = document.getElementById("favoritos-grid");
  if (favs) favs.innerHTML = S.products.filter((p) => p.tag === "Favorito" || p.tag === "Clásico").slice(0, 4).map(productCard).join("");

  // Categorías (inicio)
  const catGrid = document.getElementById("cat-grid");
  if (catGrid) {
    catGrid.innerHTML = S.categories.map((c) => {
      const n = S.products.filter((p) => p.cat === c.id).length;
      return `
        <a class="cat-card reveal" href="productos.html?cat=${encodeURIComponent(c.id)}">
          <div class="cat-card__img"><img src="${esc(c.img)}" alt="${esc(c.name)} Salgueros" width="600" height="450" loading="lazy" decoding="async"></div>
          <div class="cat-card__body">
            <div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)} · ${n} opciones</p></div>
            <span class="cat-card__arrow">${icons.arrow}</span>
          </div>
        </a>`;
    }).join("");
  }

  // Catálogo completo
  const catalog = document.getElementById("catalog-grid");
  if (catalog) {
    const chipsEl = document.getElementById("catalog-chips");
    const searchEl = document.getElementById("catalog-search");
    const countEl = document.getElementById("catalog-count");
    const params = new URLSearchParams(location.search);
    let current = S.categories.some((c) => c.id === params.get("cat")) ? params.get("cat") : "todos";

    const allCats = [{ id: "todos", name: "Todos" }, ...S.categories];
    chipsEl.innerHTML = allCats.map((c) => {
      const n = c.id === "todos" ? S.products.length : S.products.filter((p) => p.cat === c.id).length;
      return `<button type="button" class="chip" data-cat="${esc(c.id)}" aria-pressed="${c.id === current}">${esc(c.name)}<small>${n}</small></button>`;
    }).join("");

    const catalogCta = (rem) => `
      <aside class="cta-band cta-band--inline reveal" data-rem="${rem}" aria-label="Pedidos para eventos">
        <div>
          <h2>¿Pedido grande o para un evento?</h2>
          <p>Armamos bandejas y paquetes a la medida de tu reunión.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn--primary" href="eventos.html">Cotizar evento</a>
        </div>
      </aside>`;

    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const render = () => {
      const q = norm(searchEl.value.trim());
      const list = S.products.filter((p) => (current === "todos" || p.cat === current) && (!q || norm(p.name + " " + p.desc).includes(q)));
      catalog.innerHTML = list.length
        ? list.map(productCard).join("") + catalogCta(list.length % 4)
        : `<div class="empty-state" style="grid-column:1/-1"><h3>No encontramos ese producto</h3><p>Prueba con otra palabra o <a class="link-arrow" href="${waLink("Hola Salgueros, ¿tienen " + searchEl.value + "?")}" target="_blank" rel="noopener noreferrer">pregúntanos por WhatsApp</a></p></div>`;
      countEl.textContent = `${list.length} producto${list.length === 1 ? "" : "s"}`;
      observeReveals();
    };

    chipsEl.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      current = b.dataset.cat;
      chipsEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      const url = new URL(location.href);
      current === "todos" ? url.searchParams.delete("cat") : url.searchParams.set("cat", current);
      history.replaceState(null, "", url);
      render();
    });
    searchEl.addEventListener("input", render);
    render();
  }

  /* ---------- Puntos de venta ---------- */
  const storeCard = (s) => {
    const q = encodeURIComponent(`${s.name} ${s.address}, Bogotá`);
    return `
      <article class="store-card reveal" data-zone="${esc(s.zone)}">
        <div class="store-card__img">
          <img src="assets/img/tiendas/${esc(s.img)}.jpg" alt="Punto de venta Salgueros en ${esc(s.name)}" width="1024" height="614" loading="lazy" decoding="async">
          <span class="tag">${esc(s.zone)}</span>
        </div>
        <div class="store-card__body">
          <h3>${esc(s.name)}</h3>
          <p class="store-card__addr">${icons.pin}<span>${esc(s.address)}, Bogotá${s.note ? `<br><small>${esc(s.note)}</small>` : ""}</span></p>
          <div class="store-card__actions">
            <a class="btn btn--dark btn--sm" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
            <a class="btn btn--ghost btn--sm" href="https://waze.com/ul?q=${q}" target="_blank" rel="noopener noreferrer">Waze</a>
          </div>
        </div>
      </article>`;
  };

  const storeGrid = document.getElementById("stores-grid");
  if (storeGrid) {
    const chips = document.getElementById("stores-chips");
    const zones = ["Todas", ...new Set(S.stores.map((s) => s.zone))];
    let zone = "Todas";
    chips.innerHTML = zones.map((z) => {
      const n = z === "Todas" ? S.stores.length : S.stores.filter((s) => s.zone === z).length;
      return `<button type="button" class="chip" data-zone="${esc(z)}" aria-pressed="${z === zone}">${esc(z)}<small>${n}</small></button>`;
    }).join("");
    const render = () => { storeGrid.innerHTML = S.stores.filter((s) => zone === "Todas" || s.zone === zone).map(storeCard).join(""); observeReveals(); };
    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      zone = b.dataset.zone;
      chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      render();
    });
    render();
  }

  /* ---------- Mapa Interactivo con Leaflet ---------- */
  const mapEl = document.getElementById("stores-map");
  if (mapEl && window.L && S.stores) {
    const map = L.map("stores-map", {
      scrollWheelZoom: false,
      zoomControl: true
    });

    // Capa de Google Maps (oficial, nítida, sin marcas de agua ni API key)
    L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
      maxZoom: 20,
      attribution: '&copy; Google Maps'
    }).addTo(map);

    const createMarkerIcon = () => L.divIcon({
      className: "custom-salgueros-marker",
      html: `
        <div class="marker-pin-wrapper">
          <div class="marker-pin">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
              <line x1="6" y1="17" x2="18" y2="17"/>
            </svg>
          </div>
          <span class="marker-pulse"></span>
        </div>
      `,
      iconSize: [36, 46],
      iconAnchor: [18, 42],
      popupAnchor: [0, -38]
    });

    const markersGroup = L.featureGroup();

    S.stores.forEach((s) => {
      if (s.lat && s.lng) {
        const q = encodeURIComponent(`${s.name} Salgueros Bogotá ${s.address}`);
        const popupHtml = `
          <div class="map-popup-card">
            ${s.img ? `<img src="assets/img/tiendas/${esc(s.img)}.jpg" alt="${esc(s.name)}" class="map-popup-img" onerror="this.style.display='none'">` : ""}
            <div class="map-popup-body">
              <span class="map-popup-zone">${esc(s.zone)}</span>
              <h4 class="map-popup-title">${esc(s.name)}</h4>
              <p class="map-popup-addr">${esc(s.address)}</p>
              ${s.note ? `<p class="map-popup-note">ℹ️ ${esc(s.note)}</p>` : ""}
              <div class="map-popup-actions">
                <a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener noreferrer" class="btn btn--dark btn--xs">Cómo llegar</a>
                <a href="https://waze.com/ul?q=${q}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--xs">Waze</a>
              </div>
            </div>
          </div>
        `;
        const marker = L.marker([s.lat, s.lng], { icon: createMarkerIcon() })
          .bindPopup(popupHtml, { maxWidth: 260 });
        marker.addTo(markersGroup);
      }
    });

    markersGroup.addTo(map);
    if (markersGroup.getLayers().length > 0) {
      map.fitBounds(markersGroup.getBounds().pad(0.08));
    } else {
      map.setView([4.67, -74.08], 12);
    }
  }

  /* ---------- Control inteligente de videos (solo reproduce en pantalla) ---------- */
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(conn && conn.saveData);
  const isSmallScreen = window.innerWidth <= 640;

  const safePlay = (v) => {
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    const p = v.play();
    if (p !== undefined) {
      p.catch(() => {
        const tryPlay = () => {
          if (v.dataset.inView === "1") v.play().catch(() => {});
          window.removeEventListener("touchstart", tryPlay);
          window.removeEventListener("click", tryPlay);
        };
        window.addEventListener("touchstart", tryPlay, { once: true, passive: true });
        window.addEventListener("click", tryPlay, { once: true, passive: true });
      });
    }
  };

  const allVideos = Array.from(document.querySelectorAll("video")).filter((v) => {
    if (v.classList.contains("hero__bg-watermark") && (saveData || isSmallScreen)) {
      v.removeAttribute("autoplay");
      return false;
    }
    return true;
  });

  if ("IntersectionObserver" in window && allVideos.length) {
    const vidObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting) {
          v.dataset.inView = "1";
          if (v.classList.contains("hero__bg-watermark")) {
            setTimeout(() => { if (v.dataset.inView === "1") safePlay(v); }, 180);
          } else {
            safePlay(v);
          }
        } else {
          v.dataset.inView = "0";
          if (!v.paused) v.pause();
        }
      });
    }, { rootMargin: "120px 0px", threshold: 0.05 });
    allVideos.forEach((v) => vidObserver.observe(v));
  } else {
    allVideos.forEach(safePlay);
  }

  document.addEventListener("visibilitychange", () => {
    allVideos.forEach((v) => {
      if (document.hidden) {
        if (!v.paused) v.pause();
      } else if (v.dataset.inView === "1") {
        safePlay(v);
      }
    });
  });

  /* ---------- Cotizador Rápido para Empresas B2B (3 Clics) ---------- */
  document.querySelectorAll(".b2b-calc").forEach((b2bCalc) => {
    let people = 25;
    let moment = "desayuno";

    const packages = {
      "10-desayuno": {
        title: "Paquete Desayuno Ejecutivo (10 personas)",
        items: [
          "20 a 25 pasabocas horneados (pollo, carne y palitos de queso crujiente).",
          "Termo dispensador con café colombiano recién colado o té aromático.",
          "Menaje corporativo incluido: servilletas y vasos térmicos listos para servir."
        ],
        msg: "Hola Salgueros, quiero cotizar un refrigerio empresarial para 10 personas en la Mañana (Paquete Desayuno Ejecutivo con ~25 pasabocas y café). ¿Me confirman disponibilidad y cotización formal para empresa?"
      },
      "25-desayuno": {
        title: "Paquete Desayuno Corporativo (25 personas)",
        items: [
          "50 a 60 pasabocas surtidos de hojaldre dorado (pollo, carne y queso).",
          "Estación de café 100% colombiano + té / aromática en dispensador térmico.",
          "Menaje completo corporativo listo para sala de juntas o capacitación."
        ],
        msg: "Hola Salgueros, quiero cotizar un refrigerio empresarial para 25 personas en la Mañana (Paquete Desayuno Corporativo con 50-60 pasabocas y bebidas calientes). ¿Me envían cotización formal con factura electrónica?"
      },
      "50-desayuno": {
        title: "Paquete Gran Reunión Desayuno (50 personas)",
        items: [
          "100 a 125 pasabocas recién horneados con receta tradicional bogotana.",
          "Estación completa de café y bebidas calientes con termos dispensadores.",
          "Entrega programada y puntual garantizada directa en la sede de tu empresa."
        ],
        msg: "Hola Salgueros, quiero cotizar un refrigerio empresarial para 50 personas en la Mañana (100-125 pasabocas + café). Necesito cotización formal para empresa y tiempos de entrega."
      },
      "100-desayuno": {
        title: "Paquete Convención & Auditorio Desayuno (100+ personas)",
        items: [
          "200 a 300 piezas de hojaldre horneado artesanal (salados y dulces).",
          "Estaciones dobles de café colombiano, té y aromáticas.",
          "Coordinador logístico asignado y empaque listo para distribución masiva."
        ],
        msg: "Hola Salgueros, quiero cotizar un evento corporativo para más de 100 personas en la Mañana. Requiero propuesta formal para empresa con factura electrónica y entrega en Bogotá."
      },
      "10-tarde": {
        title: "Paquete Onces de Tarde (10 personas)",
        items: [
          "20 a 25 pasabocas mixtos (salados, bocadillo con queso y corazones crocantes).",
          "Bebidas calientes (café, té) o jugos fríos según tu elección.",
          "Empaque listo para coffee break en oficina o sala de reuniones."
        ],
        msg: "Hola Salgueros, quiero cotizar un refrigerio para 10 personas en la Tarde / Onces (mix dulce y salado + bebidas). ¿Me confirman opciones y cotización?"
      },
      "25-tarde": {
        title: "Paquete Coffee Break de Tarde (25 personas)",
        items: [
          "50 a 60 pasabocas dulces y salados (incluye bocadillo con queso y corazones).",
          "Bebidas a elección: café colombiano recién preparado, té o jugos.",
          "Menaje corporativo completo para recargar energía en la tarde."
        ],
        msg: "Hola Salgueros, quiero cotizar un refrigerio para 25 personas en la Tarde / Onces (50-60 pasabocas surtidos + bebidas). ¿Me envían cotización formal?"
      },
      "50-tarde": {
        title: "Paquete Capacitación & Tarde (50 personas)",
        items: [
          "100 a 125 pasabocas dorados en receta de la casa (equilibrio dulce y salado).",
          "Estación de bebidas para coffee break prolongado.",
          "Entrega garantizada caliente y lista para consumir en Bogotá."
        ],
        msg: "Hola Salgueros, quiero cotizar un refrigerio para 50 personas en la Tarde (100-125 pasabocas + bebidas). ¿Me confirman cotización formal y logística?"
      },
      "100-tarde": {
        title: "Paquete Gran Conferencia de Tarde (100+ personas)",
        items: [
          "200 a 300 pasabocas surtidos de la más alta calidad hojaldrada.",
          "Surtido premium dulce y salado + variedad de bebidas frías y calientes.",
          "Facturación electrónica inmediata y soporte logístico dedicado."
        ],
        msg: "Hola Salgueros, quiero cotizar un evento corporativo para más de 100 personas en la Tarde. Requiero cotización formal con factura electrónica y logística para Bogotá."
      }
    };

    const titleEl = b2bCalc.querySelector(".b2b-calc__title, #b2b-summary-title, .b2b-summary-title");
    const listEl = b2bCalc.querySelector(".b2b-calc__list, #b2b-summary-list, .b2b-summary-list");
    const btnEl = b2bCalc.querySelector(".b2b-calc__action a, #b2b-cta-btn, .b2b-cta-btn");

    const updateCalc = () => {
      const key = `${people}-${moment}`;
      const data = packages[key] || packages["25-desayuno"];
      if (titleEl) titleEl.textContent = data.title;
      if (listEl) {
        listEl.innerHTML = data.items.map((item) => `
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${item}</span>
          </li>
        `).join("");
      }
      if (btnEl) {
        btnEl.href = waLink(data.msg);
      }
    };

    b2bCalc.querySelectorAll("[data-people]").forEach((btn) => {
      btn.addEventListener("click", () => {
        b2bCalc.querySelectorAll("[data-people]").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        people = parseInt(btn.dataset.people, 10);
        updateCalc();
      });
    });

    b2bCalc.querySelectorAll("[data-moment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        b2bCalc.querySelectorAll("[data-moment]").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        moment = btn.dataset.moment;
        updateCalc();
      });
    });

    updateCalc();
  });

  /* ---------- Formularios → WhatsApp ---------- */
  document.querySelectorAll("form[data-wa-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const title = form.dataset.waForm;
      const lines = [`Hola Salgueros, ${title}:`];
      new FormData(form).forEach((v, k) => {
        const field = form.querySelector(`[name="${k}"]`);
        if (!v || field.type === "checkbox") return;
        const label = form.querySelector(`label[for="${field.id}"]`);
        lines.push(`• ${label ? label.firstChild.textContent.trim() : k}: ${v}`);
      });
      const targetPhone = form.dataset.waPhone ? form.dataset.waPhone.replace(/\D/g, "") : S.whatsapp;
      window.open(waLink(lines.join("\n"), targetPhone), "_blank", "noopener,noreferrer");
      const status = form.querySelector(".form-status");
      if (status) { status.textContent = "¡Listo! Abrimos WhatsApp con tu mensaje para que lo envíes."; status.classList.add("is-visible"); }
      form.reset();
    });
  });

  /* ---------- Links genéricos a WhatsApp ---------- */
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.wa || "Hola Salgueros.");
    a.target = "_blank"; a.rel = "noopener noreferrer";
  });

  /* ---------- Revelado al hacer scroll (accesible, nunca deja texto oculto) ---------- */
  function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    const revealInView = () => {
      const limit = window.innerHeight * 1.1;
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("is-visible");
          if (io) io.unobserve(el);
        }
      });
    };
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-visible")); return; }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting || en.boundingClientRect.top < window.innerHeight) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px 15% 0px", threshold: 0 });
    els.forEach((el) => io.observe(el));
    revealInView();
    if (!window.__salguerosRevealScroll) {
      window.__salguerosRevealScroll = true;
      window.addEventListener("scroll", revealInView, { passive: true });
    }
  }
  observeReveals();

  /* ---------- Nieve Navideña (visible y fluida en GPU) ---------- */
  const initSnow = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || saveData) return;
    const container = document.createElement("div");
    container.className = "snow-container";
    container.setAttribute("aria-hidden", "true");
    const count = window.innerWidth < 640 ? 22 : 44;
    let html = "";
    for (let i = 0; i < count; i++) {
      const left = Math.random() * 100;
      const duration = 6 + Math.random() * 7;
      const delay = -(Math.random() * duration);
      const size = 4.5 + Math.random() * 6;
      const opacity = 0.75 + Math.random() * 0.25;
      const sway = -45 + Math.random() * 90;
      html += `<span class="snowflake" style="--left:${left.toFixed(1)}%;--delay:${delay.toFixed(1)}s;--duration:${duration.toFixed(1)}s;--size:${size.toFixed(1)}px;--opacity:${opacity.toFixed(2)};--sway:${sway.toFixed(1)}px;"></span>`;
    }
    container.innerHTML = html;
    document.body.appendChild(container);
    document.addEventListener("visibilitychange", () => {
      container.classList.toggle("is-paused", document.hidden);
    });
  };
  initSnow();
})();

// Mostrar modal de promoción siempre en la página de inicio
if (document.body.dataset.page === 'inicio') {
  const promo = document.getElementById('promo');
  if (promo) {
    promo.classList.remove('hidden');
    promo.setAttribute('aria-hidden', 'false');

    const closePromo = () => {
      promo.classList.add('hidden');
      promo.setAttribute('aria-hidden', 'true');
    };

    promo.querySelector('.promo__close')?.addEventListener('click', closePromo);
    promo.querySelector('.promo__overlay')?.addEventListener('click', closePromo);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !promo.classList.contains('hidden')) closePromo();
    });
  }
}
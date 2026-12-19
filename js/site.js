/* Pick Up Coffee — componentes compartidos (navbar, carrito, footer), ticket con QR y renderizado de páginas */
(() => {
const C = window.PUC_CONFIG, $ = (id) => document.getElementById(id), page = document.body.dataset.page || '';
const money = (n) => '$' + n.toFixed(2);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* Imagen de relleno (reemplázala con tus fotos) */
const ph = (t = 'Foto de relleno') => 'data:image/svg+xml;utf8,' + encodeURIComponent(
 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E0E5D8"/><stop offset="1" stop-color="#ACC37F"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><g fill="none" stroke="#2F4A2E" stroke-width="8" stroke-linecap="round" opacity=".45"><path d="M140 150h110v60a45 45 0 0 1-45 45h-20a45 45 0 0 1-45-45z"/><path d="M250 165h14a20 20 0 0 1 0 40h-14"/></g></svg>`);
const fillPh = (root = document) => root.querySelectorAll('img[data-ph]').forEach((i) => { i.src = ph(i.dataset.ph); });

/* ---------- NAVBAR ---------- */
const LINKS = [['inicio','Inicio','pickup.html'],['menu','Menú','menu.html'],['sucursales','Sucursales','sucursales.html'],['blog','Blog','blog.html'],['acerca','Acerca','acerca.html'],['delivery','Delivery y Promociones','delivery.html']];
$('site-navbar').outerHTML = `<nav class="navbar glass" id="navbar" aria-label="Principal"><div class="nav-container">
 <a class="logo-text" href="pickup.html">PICKUP COFFEE</a>
 <ul class="nav-links" id="nav-menu">${LINKS.map(([id,l,h]) => `<li><a href="${h}"${page===id?' class="active" aria-current="page"':''}>${l}</a></li>`).join('')}
  <li><a href="pickup.html#arma-tu-bebida" class="highlight-link">Arma tu bebida</a></li></ul>
 <div class="nav-actions"><button class="cart-toggle" id="cart-open-btn" aria-label="Abrir carrito"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 7H6"/></svg><span class="cart-count" id="cart-counter">0</span></button>
 <button class="nav-toggle" id="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-menu"><span></span><span></span><span></span></button></div></div></nav>`;
const menuEl = $('nav-menu'), tgl = $('nav-toggle');
const closeNav = () => { menuEl.classList.remove('open'); tgl.setAttribute('aria-expanded', 'false'); };
tgl.addEventListener('click', () => tgl.setAttribute('aria-expanded', menuEl.classList.toggle('open')));
menuEl.addEventListener('click', (e) => { if (e.target.closest('a')) closeNav(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeNav(); closeCart(); } });

/* ---------- NEWSLETTER (simulado, sin backend) ---------- */
let nlN = 0;
function newsletter(el, title, text) {
  const id = 'nl' + (++nlN);
  el.innerHTML = `<h3>${title}</h3>${text ? `<p>${text}</p>` : ''}<form class="nl-form" novalidate><label class="sr-only" for="${id}">Correo electrónico</label><input type="email" id="${id}" placeholder="tucorreo@ejemplo.com" autocomplete="email" required><button class="btn-primary" type="submit">Enviar</button></form><p class="nl-msg" role="status" aria-live="polite"></p>`;
  el.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = el.querySelector('input'), msg = el.querySelector('.nl-msg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())) { msg.textContent = 'Escribe un correo válido, por favor.'; msg.className = 'nl-msg err'; inp.focus(); return; }
    try { const l = JSON.parse(localStorage.getItem('puc_subs') || '[]'); l.push(inp.value.trim()); localStorage.setItem('puc_subs', JSON.stringify(l)); } catch (_) {}
    msg.textContent = '¡Gracias por suscribirte!'; msg.className = 'nl-msg ok'; inp.value = '';
  });
}

/* ---------- FOOTER ---------- */
const col = (t, ls) => `<div><h4>${t}</h4><ul>${ls.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;
$('site-footer').outerHTML = `<footer class="site-footer"><div class="container">
 <div class="f-top"><div class="f-brand"><h2>PICKUP COFFEE</h2><p>Sucursal Buenavista.</p><div id="footer-nl" class="nl-box"></div></div>
 ${col('Nosotros', [['Acerca','acerca.html'],['Sucursales','sucursales.html'],['Delivery y Promociones','delivery.html']])}
 ${col('Servicio al cliente', [['Contáctanos', 'mailto:' + C.email],['Facturación','info.html?p=facturacion']])}
 ${col('Empresa', [['Términos y condiciones de uso','info.html?p=terminos'],['Aviso de privacidad integral','info.html?p=privacidad'],['Bolsa de trabajo','info.html?p=bolsa']])}</div>
 <div class="footer-socials" aria-label="Redes sociales de Pick Up Coffee"> <a href="https://www.instagram.com/pickupcoffeemx" class="social-btn instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram"> <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"> <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/> </svg> <span>Instagram</span> </a> <a href="https://www.facebook.com/pickupcoffeemexico?_rdr" class="social-btn facebook" target="_blank" rel="noopener noreferrer" aria-label="Facebook"> <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"> <path d="M22.675 0h-21.35C.595 0 0 .593 0 1.326v21.348C0 23.407.595 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.325-.593 1.325-1.326V1.326C24 .593 23.405 0 22.675 0z"/> </svg> <span>Facebook</span> </a> <a href="https://www.youtube.com/@pickupcoffeemx" class="social-btn youtube" target="_blank" rel="noopener noreferrer" aria-label="YouTube"> <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"> <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/> </svg> <span>YouTube</span> </a> <a href="https://www.tiktok.com/@pickupcoffeemx" class="social-btn tiktok" target="_blank" rel="noopener noreferrer" aria-label="TikTok"> <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"> <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/> </svg> <span>TikTok</span> </a> <a href="https://mx.pinterest.com" class="social-btn pinterest" target="_blank" rel="noopener noreferrer" aria-label="Pinterest"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg><span>Pinterest</span></a></div>
 <div class="footer-credits"><p>Proyecto Etapa 1 &amp; 2 · Diseño y Comunicación Gráfica | UVM Campus Reforma</p><p><strong>Equipo:</strong> Aime Rodríguez Careta &amp; Samuel Iain Aparicio Pérez</p></div></div></footer>`;
newsletter($('footer-nl'), 'Suscríbete para novedades y exclusivas', '');
document.querySelectorAll('[data-newsletter]').forEach((el) => newsletter(el, el.dataset.title || 'Recibe nuestras promociones', el.dataset.text || 'Déjanos tu correo y te avisamos de promos y lanzamientos.'));

/* ---------- CARRITO (se guarda entre páginas) ---------- */
$('site-cart').outerHTML = `<div class="cart-modal-overlay" id="cart-modal" aria-hidden="true"><div class="cart-modal-content glass" role="dialog" aria-modal="true" aria-label="Tu pedido">
 <div id="checkout-step-1" class="checkout-step active"><div class="cart-header"><h2>Tu Pedido</h2><button class="close-btn cart-close-btn" aria-label="Cerrar">&times;</button></div>
  <div class="cart-items" id="cart-items-container"></div>
  <div class="cart-footer"><div class="cart-total"><span>Total a pagar:</span><span id="cart-total-price">$0.00</span></div><button id="btn-to-step-2" class="btn-primary full-width">Continuar con el pago</button></div></div>
 <div id="checkout-step-2" class="checkout-step"><div class="cart-header"><h2>Detalles de Entrega</h2><button class="close-btn cart-close-btn" aria-label="Cerrar">&times;</button></div>
  <div class="checkout-form"><div id="drink-names-box"></div><label for="order-user-name">Tu Nombre Completo:</label><input type="text" id="order-user-name" class="glass-input" placeholder="¿A nombre de quién?">
  <label for="order-user-phone">Teléfono o Mesa:</label><input type="text" id="order-user-phone" class="glass-input" placeholder="Para avisarte...">
  <button id="btn-submit-order" class="btn-primary full-width pulse-btn" style="margin-top:20px">Confirmar y Pagar</button><button id="btn-back-to-step-1" class="btn-outline full-width" style="margin-top:10px">Volver al carrito</button></div></div>
 <div id="checkout-step-3" class="checkout-step text-center"><div class="cart-header justify-end"><button class="close-btn cart-close-btn" aria-label="Cerrar">&times;</button></div>
  <h2>¡Orden Recibida!</h2><p>Guarda o imprime tu ticket y muéstralo al recogerlo.</p>
  <img id="ticket-img" class="ticket-img" alt="Ticket del pedido con código QR"><div class="ticket-actions mt-10"><button type="button" id="btn-print-ticket" class="btn-outline">Imprimir</button><button type="button" id="btn-download-ticket" class="btn-outline">Descargar ticket (PNG)</button></div>
  <div class="nl-box ticket-nl" data-newsletter data-title="¿Quieres promos en tu correo?" data-text=""></div>
  <button class="btn-primary full-width cart-close-btn" style="margin-top:20px">Cerrar</button></div></div></div>`;
document.querySelectorAll('#cart-modal [data-newsletter]').forEach((el) => newsletter(el, el.dataset.title, el.dataset.text));

const KEY = 'puc_cart_v1';
let cart = []; try { const d = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(d)) cart = d; } catch (_) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (_) {} };
const modal = $('cart-modal'); let opener = null;
function goStep(n) { if (n === 2) nameFields(); document.querySelectorAll('.checkout-step').forEach((s) => s.classList.remove('active')); $('checkout-step-' + n).classList.add('active'); }
function openCart() { opener = document.activeElement; modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false'); goStep(1); modal.querySelector('.cart-close-btn').focus(); }
function closeCart() { if (!modal.classList.contains('active')) return; modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); if (opener) opener.focus(); }
$('cart-open-btn').addEventListener('click', openCart);
modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('.cart-close-btn')) closeCart(); });
function renderCart() {
  let total = 0;
  $('cart-items-container').innerHTML = cart.length ? cart.map((it, i) => { total += it.price;
    return `<div class="cart-item"><div><h4 style="margin:0">${esc(it.customName || it.name)}</h4>${it.type === 'custom' ? `<p class="cart-item-detail">${esc(it.detail)}</p>` : ''}<p style="margin:0;font-size:.85rem;font-weight:bold">${money(it.price)}</p></div><button class="remove-btn" data-index="${i}" aria-label="Quitar del carrito">X</button></div>`; }).join('')
    : '<p class="empty-cart-msg">Tu carrito está vacío. ¡Elige del menú o arma tu bebida!</p>';
  $('btn-to-step-2').style.display = cart.length ? 'block' : 'none';
  $('cart-counter').textContent = cart.length; $('cart-total-price').textContent = money(total); save();
}
$('cart-items-container').addEventListener('click', (e) => { const b = e.target.closest('.remove-btn'); if (b) { cart.splice(+b.dataset.index, 1); renderCart(); } });
function addToCart(item) { cart.push(item); renderCart(); }
window.PUCCart = { add: addToCart };
document.addEventListener('click', (e) => { /* botones "Agregar" de cualquier página */
  const b = e.target.closest('.add-to-cart-btn'); if (!b) return;
  addToCart({ type: 'menu', name: b.dataset.name, price: parseFloat(b.dataset.price) });
  const old = b.textContent; b.textContent = '¡Añadido!'; setTimeout(() => { b.textContent = old; }, 1000);
});
function nameFields() {
  const box = $('drink-names-box'); box.innerHTML = '';
  const cs = cart.map((item, i) => ({ item, i })).filter((x) => x.item.type === 'custom');
  cs.forEach(({ item, i }, n) => {
    const w = document.createElement('div'); w.className = 'drink-name-field';
    w.innerHTML = `<label for="drink-name-${i}">${cs.length > 1 ? 'Bautiza tu creación ' + (n + 1) : 'Bautiza tu creación'}:<span class="field-hint">${esc(item.detail)}</span></label><input type="text" id="drink-name-${i}" class="glass-input" placeholder="Ej. Elixir de Aime">`;
    const inp = w.querySelector('input'); inp.value = item.customName || ''; inp.addEventListener('input', () => { item.customName = inp.value; save(); });
    box.appendChild(w);
  });
}
$('btn-to-step-2').addEventListener('click', () => goStep(2));
$('btn-back-to-step-1').addEventListener('click', () => goStep(1));

/* ---------- TICKET BONITO + QR REAL (se dibuja en canvas: lo que ves es lo que se imprime/descarga) ---------- */
function wrap(ctx, text, w) { const out = []; let line = ''; text.split(' ').forEach((wd) => { const t = line ? line + ' ' + wd : wd; if (ctx.measureText(t).width > w && line) { out.push(line); line = wd; } else line = t; }); out.push(line); return out; }
function drawTicket(ctx, o, H) {
  const W = 640, P = 24, R = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
  ctx.fillStyle = '#F3F7EA'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.shadowColor = 'rgba(47,74,46,.22)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.fillStyle = '#fff'; R(P, P, W - 2 * P, H - 2 * P, 24); ctx.fill(); ctx.restore();
  ctx.save(); R(P, P, W - 2 * P, H - 2 * P, 24); ctx.clip(); ctx.fillStyle = '#2F4A2E'; ctx.fillRect(P, P, W - 2 * P, 112);
  ctx.fillStyle = 'rgba(172,195,127,.25)'; ctx.beginPath(); ctx.arc(W - P - 10, P + 5, 80, 0, 7); ctx.fill(); ctx.restore();
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '700 30px Poppins, sans-serif'; ctx.fillText('PICKUP COFFEE', W / 2, P + 62);
  ctx.fillStyle = '#ACC37F'; ctx.font = '600 13px Poppins, sans-serif'; ctx.fillText('SUCURSAL BUENAVISTA', W / 2, P + 90);
  let y = P + 160; ctx.fillStyle = '#6b7d62'; ctx.font = '600 12px Poppins, sans-serif'; ctx.fillText('TICKET DE PEDIDO', W / 2, y);
  y += 44; ctx.fillStyle = '#2F4A2E'; ctx.font = '700 40px Poppins, sans-serif'; ctx.fillText('#' + o.folio, W / 2, y);
  y += 28; ctx.fillStyle = '#4b5d44'; ctx.font = '400 14px Poppins, sans-serif'; ctx.fillText(o.date, W / 2, y);
  y += 22; ctx.font = '600 15px Poppins, sans-serif'; ctx.fillText('Cliente: ' + o.name, W / 2, y);
  const dash = (yy) => { ctx.strokeStyle = '#b9c6a6'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(P + 24, yy); ctx.lineTo(W - P - 24, yy); ctx.stroke(); ctx.setLineDash([]); };
  y += 28; dash(y); y += 34; const L = P + 30, Rr = W - P - 30; ctx.textAlign = 'left';
  o.items.forEach((it) => {
    ctx.font = '600 17px Poppins, sans-serif'; ctx.fillStyle = '#2F4A2E';
    const ls = wrap(ctx, it.displayName, 380); ls.forEach((l, i) => ctx.fillText(l, L, y + i * 22));
    ctx.textAlign = 'right'; ctx.fillText(money(it.price), Rr, y); ctx.textAlign = 'left'; y += ls.length * 22;
    if (it.type === 'custom') { ctx.font = '400 12.5px Poppins, sans-serif'; ctx.fillStyle = '#6b7d62'; wrap(ctx, it.detail, Rr - L).forEach((l) => { y += 17; ctx.fillText(l, L, y); }); }
    y += 22;
  });
  dash(y); y += 42; ctx.font = '700 18px Poppins, sans-serif'; ctx.fillStyle = '#2F4A2E'; ctx.fillText('TOTAL', L, y);
  ctx.textAlign = 'right'; ctx.font = '700 34px Poppins, sans-serif'; ctx.fillText(money(o.total), Rr, y + 2); ctx.textAlign = 'center';
  y += 38; ctx.fillStyle = '#F3F7EA'; [P, W - P].forEach((x) => { ctx.beginPath(); ctx.arc(x, y, 15, 0, 7); ctx.fill(); }); dash(y); y += 30;
  ctx.fillStyle = '#4b5d44'; ctx.font = '600 14px Poppins, sans-serif'; ctx.fillText('Muestra este código al recoger tu pedido', W / 2, y); y += 22;
  const q = qrcode(0, 'M'); q.addData(o.qr); q.make();
  const n = q.getModuleCount(), m = Math.max(3, Math.floor(230 / (n + 8))), S = (n + 8) * m, x0 = Math.round((W - S) / 2);
  ctx.fillStyle = '#fff'; R(x0 - 6, y - 6, S + 12, S + 12, 16); ctx.fill(); ctx.strokeStyle = '#ACC37F'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#182217'; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect(x0 + (c + 4) * m, y + (r + 4) * m, m, m);
  y += S + 30; ctx.fillStyle = '#6b7d62'; ctx.font = '500 12px monospace'; ctx.fillText(o.folio + '-BUENAVISTA', W / 2, y);
  y += 28; ctx.fillStyle = '#ACC37F'; R(W / 2 - 130, y - 20, 260, 34, 17); ctx.fill(); ctx.fillStyle = '#2F4A2E'; ctx.font = '700 14px Poppins, sans-serif'; ctx.fillText('Lista en aprox. 15 minutos', W / 2, y + 2);
  y += 44; ctx.fillStyle = '#4b5d44'; ctx.font = '400 13px Poppins, sans-serif'; ctx.fillText('¡Gracias por pedir en Pick Up Coffee!', W / 2, y);
  return y + P + 26;
}
async function makeTicket(o) {
  try { await document.fonts.load('700 30px Poppins'); await document.fonts.load('400 14px Poppins'); await document.fonts.load('600 14px Poppins'); } catch (_) {}
  qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  const probe = document.createElement('canvas').getContext('2d'), H = drawTicket(probe, o, 4000), S = 2;
  const cv = document.createElement('canvas'); cv.width = 640 * S; cv.height = H * S;
  const ctx = cv.getContext('2d'); ctx.scale(S, S); drawTicket(ctx, o, H); return cv.toDataURL('image/png');
}
let lastTicket = null;
$('btn-submit-order').addEventListener('click', async () => {
  const name = $('order-user-name').value.trim() || 'Cliente Estrella', folio = 'PUC-' + Math.floor(1000 + Math.random() * 9000);
  const items = cart.map((i) => ({ ...i, displayName: i.type === 'custom' ? (i.customName || '').trim() || 'Bebida Especial' : i.name }));
  const total = cart.reduce((s, i) => s + i.price, 0);
  const qr = `PICKUPCOFFEE|${folio}|${name}|` + items.map((i) => i.type === 'custom' ? `${i.displayName}[C${i.spec.cafe}/L${i.spec.leche}/J${i.spec.jarabe}]` : i.displayName).join(';') + `|$${total}`;
  const url = await makeTicket({ folio, name, items, total, qr: qr.slice(0, 900), date: new Date().toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' }) });
  lastTicket = { url, folio }; $('ticket-img').src = url; $('ticket-img').alt = `Ticket ${folio} de ${name}, total ${money(total)}, con código QR`;
  cart = []; renderCart(); goStep(3);
});
$('btn-download-ticket').addEventListener('click', () => { if (!lastTicket) return; const a = document.createElement('a'); a.href = lastTicket.url; a.download = `ticket-${lastTicket.folio.toLowerCase()}.png`; document.body.appendChild(a); a.click(); a.remove(); });
$('btn-print-ticket').addEventListener('click', () => {
  if (!lastTicket) return; const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0';
  f.srcdoc = `<!doctype html><title>Ticket ${lastTicket.folio}</title><style>@page{margin:8mm}body{margin:0;text-align:center}img{width:100%;max-width:100mm}</style><img src="${lastTicket.url}">`;
  f.onload = () => { const d = f.contentWindow, im = d.document.images[0], go = () => { d.focus(); d.print(); }; im.complete ? go() : (im.onload = go); };
  document.body.appendChild(f); setTimeout(() => f.remove(), 60000);
});
renderCart();

/* ---------- RENDER DE PÁGINAS ---------- */
const blogCard = (p) => `<a class="bcard glass-light" href="post.html?id=${p.id}"><img ${p.img ? `src="${p.img}"` : 'data-ph="Imagen del blog"'} alt="Imagen del artículo ${esc(p.titulo)}" loading="lazy"><div><h3>${esc(p.titulo)}</h3><p>${esc(p.resumen)}</p><p class="meta">${esc(p.autor)} · ${esc(p.lectura)} de lectura</p></div></a>`;
const TEMP = { C: ['Caliente', 'c'], F: ['Frío', 'f'], CF: ['Caliente/Frío', 'cf'] }, SIZES = { 3: ['Chico', 'Mediano', 'Grande'], 2: ['Chico', 'Mediano'], 1: ['Único'] };
const pcard = (it) => { const sz = SIZES[it.p.length], one = it.p.length === 1, both = it.t === 'CF';
  const nm = (size, temp) => it.n + (one && !both ? '' : ' (' + [one ? '' : size, both ? temp : ''].filter(Boolean).join(', ') + ')');
  return `<article class="pcard glass-light${it.sq ? ' sq' : ''}" data-name="${esc(it.n)}"><div class="menu-img"><img ${it.img ? `src="${encodeURI(it.img)}"` : 'data-ph="Foto"'} alt="${esc(it.n)}" loading="lazy"></div><h3>${esc(it.n)}</h3>${both
    ? `<div class="temps" role="group" aria-label="Temperatura"><button type="button" class="temp-opt hot" aria-pressed="true" data-temp="Caliente">Caliente</button><button type="button" class="temp-opt cold" aria-pressed="false" data-temp="Frío">Frío</button></div>`
    : `<span class="tag ${TEMP[it.t][1]}">${TEMP[it.t][0]}</span>`}
   <div class="sizes" role="group" aria-label="Tamaño">${it.p.map((p, i) => `<button type="button" class="size" aria-pressed="${i === 0}" data-i="${i}" data-price="${p}"><small>${sz[i]}</small>$${p}</button>`).join('')}</div>
   <button type="button" class="btn-outline add-to-cart-btn" data-name="${esc(nm(sz[0], 'Caliente'))}" data-price="${it.p[0]}">Agregar · $${it.p[0]}</button></article>`; };
const bindSizes = (el) => el.addEventListener('click', (e) => {
  const b = e.target.closest('.size, .temp-opt'); if (!b) return; const card = b.closest('.pcard'), add = card.querySelector('.add-to-cart-btn');
  const grp = b.classList.contains('size') ? '.size' : '.temp-opt';
  card.querySelectorAll(grp).forEach((x) => x.setAttribute('aria-pressed', x === b));
  const sizeBtn = card.querySelector('.size[aria-pressed="true"]'), tempBtn = card.querySelector('.temp-opt[aria-pressed="true"]');
  const one = card.querySelectorAll('.size').length === 1;
  const extra = [one ? '' : sizeBtn.querySelector('small').textContent, tempBtn ? tempBtn.dataset.temp : ''].filter(Boolean);
  add.dataset.price = sizeBtn.dataset.price; add.dataset.name = card.dataset.name + (extra.length ? ` (${extra.join(', ')})` : ''); add.textContent = `Agregar · $${sizeBtn.dataset.price}`;
});
/* ---------- PROMOCIONES (se usan en Promociones y en Delivery) ---------- */
const PROMOS = { didi: [['PROMOLATTE2X1', '2x1 en lattes'], ['PROMOFRAPPEYPOSTRE', 'Frappé y postre'], ['PROMOCOMBOMANANERO', 'Combo mañanero']],
  uber: [['PROMOENVIOGRATIS', 'Envío gratis'], ['PROMOMATCHA', 'Promo matcha'], ['PROMOCOMBOPARA2', 'Combo para 2']],
  rappi: [['PROMOTAPIOCA2X1', 'Tapioca 2x1'], ['PROMO20DESCUENTO', '20% de descuento'], ['PROMOOFICINA', 'Combo oficina']] };
const renderPromos = () => Object.entries(PROMOS).forEach(([k, ps]) => { const el = $('promo-' + k); if (el) el.innerHTML = ps.map(([f, t]) => `<div class="promo glass-light"><img src="img/${f}.jpeg" alt="Promoción: ${t}" loading="lazy"><a class="btn-primary" target="_blank" rel="noopener noreferrer" href="${C.delivery[k]}">Lo quiero</a></div>`).join(''); });

const R = {
 inicio() {
  const hm = $('home-menu'); if (hm) { const cs = (hm.dataset.cats || 'con-espresso').split(','); hm.innerHTML = window.PUC_MENU.filter((c) => cs.includes(c.id)).flatMap((c) => c.items).map(pcard).join(''); bindSizes(hm); }
  $('home-blog-grid').innerHTML = window.PUC_BLOG.slice(0, 3).map(blogCard).join(''); },
 blog() { $('blog-grid').innerHTML = window.PUC_BLOG.map(blogCard).join(''); },
 post() {
  const p = window.PUC_BLOG.find((x) => x.id === new URLSearchParams(location.search).get('id')) || window.PUC_BLOG[0]; document.title = p.titulo + ' | Pick Up Coffee';
  $('post').innerHTML = `<h1>${esc(p.titulo)}</h1><p class="meta">${esc(p.autor)} · ${esc(p.lectura)} de lectura</p><img ${p.img ? `src="${p.img}"` : 'data-ph="Imagen del artículo"'} alt="Imagen del artículo ${esc(p.titulo)}" class="post-img">${p.cuerpo.map((t) => `<p>${esc(t)}</p>`).join('')}<a class="btn-outline" href="blog.html">← Volver al blog</a>`;
 },
 menu() {
  $('menu-bar').innerHTML = window.PUC_MENU.map((c) => `<a href="#${c.id}">${c.name}</a>`).join('');
  $('menu-body').innerHTML = window.PUC_MENU.map((c) => `<section class="menu-cat" id="${c.id}"><h2>${c.name}</h2><div class="pgrid">${c.items.map(pcard).join('')}</div></section>`).join('');
  bindSizes($('menu-body'));
  const links = [...document.querySelectorAll('#menu-bar a')];
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { links.forEach((a) => { const on = a.getAttribute('href') === '#' + en.target.id; a.classList.toggle('active', on); if (on) a.scrollIntoView({ block: 'nearest', inline: 'center' }); }); } }), { rootMargin: '-35% 0px -60% 0px' });
  document.querySelectorAll('.menu-cat').forEach((x) => io.observe(x));
  if (location.hash) setTimeout(() => { const t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }, 50);
 },
 sucursales() {
  const D = window.PUC_SUCURSALES, ic = { pin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>', clock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' };
  const draw = (q) => {
    const zs = [...new Set(D.map((s) => s.zona))]; let tot = 0;
    $('branch-list').innerHTML = zs.map((z) => { const l = D.filter((s) => s.zona === z && norm(s.nombre + ' ' + s.zona + ' ' + s.dir).includes(norm(q))); tot += l.length;
      return l.length ? `<h2 class="zone">${z}</h2><div class="bgrid">${l.map((s) => `<article class="branch glass-light"><h3>${esc(s.nombre)}</h3><p>${ic.pin}<span>${esc(s.dir)}</span></p><p>${ic.clock}<span>${s.horarios.map(esc).join('<br>')}</span></p><a class="btn-primary" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Pick Up Coffee ' + s.dir)}">Ver ubicación</a></article>`).join('')}</div>` : ''; }).join('');
    $('branch-empty').hidden = tot > 0;
  };
  $('branch-search').addEventListener('input', (e) => draw(e.target.value)); draw('');
 },
 delivery() { const d = C.delivery; document.querySelectorAll('[data-app]').forEach((a) => { a.href = d[a.dataset.app]; }); renderPromos(); },
 promos() { renderPromos(); },
 info() {
  const I = { terminos: ['Términos y condiciones de uso', ['Al usar este sitio aceptas estos términos. Los pedidos están sujetos a disponibilidad y los precios pueden cambiar sin previo aviso.']],
   privacidad: ['Aviso de privacidad integral', ['Pick Up Coffee recaba tu nombre, teléfono y correo únicamente para gestionar pedidos y enviarte promociones si lo solicitas.']],
   bolsa: ['Bolsa de trabajo', ['¿Quieres unirte al equipo? Déjanos tus datos y te contactamos cuando haya una vacante.'], [['Nombre', 'text'], ['Correo', 'email'], ['Puesto de interés', 'text']]],
   espacio: ['Ofrece tu espacio', ['¿Tienes un local o espacio ideal para una sucursal? Cuéntanos.'], [['Nombre', 'text'], ['Correo', 'email'], ['Dirección del espacio', 'text']]],
   facturacion: ['Facturación', ['Solicita tu factura con el folio de tu ticket.'], [['Folio del ticket', 'text'], ['Correo', 'email']]] };
  const k = new URLSearchParams(location.search).get('p'), [t, ps, f] = I[k] || I.terminos; document.title = t + ' | Pick Up Coffee';
  $('info').innerHTML = `<h1>${t}</h1>${ps.map((x) => `<p>${x}</p>`).join('')}${f ? `<form class="info-form" novalidate>${f.map(([l, ty], i) => `<label for="f${i}">${l}</label><input class="glass-input" id="f${i}" type="${ty}" required>`).join('')}<button class="btn-primary" type="submit">Enviar</button><p class="nl-msg" role="status" aria-live="polite"></p></form>` : ''}`;
  const form = $('info').querySelector('form'); if (form) form.addEventListener('submit', (e) => { e.preventDefault(); const m = form.querySelector('.nl-msg'); const ok = [...form.querySelectorAll('input')].every((i) => i.value.trim() && (i.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value))); m.textContent = ok ? '¡Gracias! Recibimos tus datos.' : 'Revisa que todos los campos estén completos y el correo sea válido.'; m.className = 'nl-msg ' + (ok ? 'ok' : 'err'); if (ok) form.reset(); });
 }
};
if (page === 'promos') R.promos(); else if (R[page]) R[page]();
fillPh();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.pcard,.branch,.bcard,.promo,.step,.platform,.fav,.banner,.cat-circle,.two-col article,.nl-band,.menu-cat h2,.page-title').forEach((el, i) => { el.style.animationDelay = (i % 4) * 90 + 'ms'; el.classList.add('rv'); io.observe(el); });
}
})();

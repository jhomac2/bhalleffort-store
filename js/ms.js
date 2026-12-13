// ═══════════════════════════════════════════════════════════════════
//  MATH STORE · tienda estilo anime
//  Lee productos.json (lo editas desde el panel /admin/) y arma todo.
//  Las piezas comunes (Titi, nube, efectos) están en js/bh.js.
// ═══════════════════════════════════════════════════════════════════
import { CONFIG } from './config.js';
import { CATS, CAT_ORDER, ESPECIALES, subNombre, catPorSlug, ICONO } from './schema.js';
import { html, raw, esc, money, norm, store } from './util.js';
import { aplicarAjustes } from './ajustes.js';
import { LEGAL, LEGAL_ORDER } from './legal.js';

const BH = window.BH;
const ic = (n, c) => raw(BH.ic(n, c));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main');
const NOMBRE = 'Math Store';
const WA_HOLA = 'Hola Math Store, quiero hacer una consulta.';

// ── Datos ───────────────────────────────────────────────────────────
let LISTA = [];
const hoyEc = () => new Intl.DateTimeFormat('en-CA', { timeZone: CONFIG.zonaHoraria }).format(new Date());
function limpiar(p) {
  return {
    ...p, id: String(p.id), precio: Number(p.precio) || 0,
    precio_antes: p.precio_antes ? Number(p.precio_antes) : null,
    imagenes: (Array.isArray(p.imagenes) ? p.imagenes : []).filter((u) => typeof u === 'string' && /^(img\/|\/img\/)[\w\-./]+$/.test(u)),
    opciones: (Array.isArray(p.opciones) ? p.opciones : []).filter((o) => o && o.nombre).map((o) => ({ nombre: String(o.nombre), precio: Number(o.precio) || 0 })),
    campos: Array.isArray(p.campos) ? p.campos : [],
  };
}
async function cargar() {
  const leer = async (k, url) => { try { const r = await (window.__bh?.[k] || fetch(url, { cache: 'no-cache' })); return r.ok ? r.clone().json() : null; } catch { return null; } };
  const [prods, aj] = await Promise.all([leer('productos', '/productos.json'), leer('ajustes', '/ajustes.json')]);
  if (aj) aplicarAjustes(aj);
  if (!Array.isArray(prods)) throw new Error('sin catálogo');
  LISTA = prods.filter((p) => p && p.visible !== false && CATS[p.cat]).map(limpiar);
}
const porId = (id) => LISTA.find((p) => p.id === String(id));
const enOferta = (p) => p.oferta && p.precio_antes && p.precio_antes > p.precio && !(p.promo_hasta && hoyEc() > p.promo_hasta);
const desde = (p) => (p.opciones.length ? Math.min(...p.opciones.map((o) => o.precio)) : p.precio);
const pct = (p) => Math.round((1 - p.precio / p.precio_antes) * 100);
const img = (u) => (u ? (u.startsWith('/') ? u : '/' + u) : '');
const porCat = (k, sub) => LISTA.filter((p) => p.cat === k && (!sub || p.sub === sub));
const rutaCat = (k, sub) => `#/${CATS[k].slug}${sub ? '/' + sub : ''}`;

// ═══════════════════════════════════════════════════════════════════
//  CARRITO
// ═══════════════════════════════════════════════════════════════════
const KEY = 'ms-carrito-v1';
let carrito = (store.get(KEY, []) || []).filter((l) => l && l.id && l.qty > 0);
const guardar = () => { store.set(KEY, carrito); pintarContador(); };
function precioLinea(l) {
  const p = porId(l.id); if (!p) return 0;
  const o = l.op != null ? p.opciones.find((x) => x.nombre === l.op) : null;
  return (o ? o.precio : p.precio) * l.qty;
}
function totales() {
  const lineas = carrito.filter((l) => porId(l.id));
  const sub = lineas.reduce((s, l) => s + precioLinea(l), 0);
  const fisico = lineas.some((l) => CATS[porId(l.id).cat].envio === 'fisico');
  const envio = fisico && sub < CONFIG.envio.gratisDesde ? CONFIG.envio.costo : 0;
  return { lineas, sub, envio, total: sub + envio, fisico, n: lineas.reduce((s, l) => s + l.qty, 0) };
}
// Niveles de poder del carrito (diversión)
const NIVELES = [[0, 'Novato', '#9fb3ff'], [10, 'Guerrero', '#22e3ff'], [25, 'Élite', '#39ff9e'], [50, 'Legendario', '#ffc93c'], [90, 'Dios del ahorro', '#ff3d9a']];
const nivelDe = (t) => { let i = 0; NIVELES.forEach((n, j) => { if (t >= n[0]) i = j; }); return i; };
let nivelPrevio = nivelDe(totales().sub);

function pintarContador(pop) {
  const n = totales().n, el = $('.orb-n');
  if (!el) return;
  el.textContent = n; el.hidden = !n;
  if (pop) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
}
let combo = 0, comboT = 0, adds = 0;
function agregar(p, op, campos, qty = 1, origen) {
  const k = p.id + '|' + (op ?? '') + '|' + JSON.stringify(campos || {});
  const l = carrito.find((x) => x.k === k);
  if (l) l.qty = Math.min(99, l.qty + qty); else carrito.push({ k, id: p.id, op: op ?? null, campos: campos || {}, qty });
  guardar(); pintarContador(true);
  // Efectos
  const r = origen?.getBoundingClientRect?.();
  if (r) { volar(p, r); BH.burst(r.left + r.width / 2, r.top, '¡AGREGADO!'); BH.chispas(r.left + r.width / 2, r.top + r.height / 2, 14); }
  combo++; clearTimeout(comboT); comboT = setTimeout(() => { combo = 0; }, 2500);
  if (combo >= 2 && r) setTimeout(() => BH.burst(r.left + r.width / 2, r.top - 40, `¡COMBO x${combo}!`, '#ff3d9a'), 250);
  adds++;
  const t = totales(), niv = nivelDe(t.sub);
  if (niv > nivelPrevio) {
    BH.nube(`Tu carrito subió a nivel ${NIVELES[niv][1].toUpperCase()}. Te falta un solo paso: enviar tu pedido.`, { titulo: '¡LEVEL UP!', accion: 'Ver mi carrito', fn: abrirCarrito, skin: 'kai' });
  } else if (adds === 1) {
    BH.nube('Te falta un solo paso: abre tu carrito y envía tu pedido por WhatsApp.', { titulo: '¡Hey!', accion: 'Ver mi carrito', fn: abrirCarrito });
  } else {
    const F = ['¡Buena elección! Tu carrito se pone poderoso.', '¡Eso! Cuando quieras, envía tu pedido.', '¡Otro más! Estás a un paso de tenerlo.', '¡Tu carrito brilla! Solo falta enviarlo.'];
    BH.nube(F[adds % F.length], { titulo: '¡Genial!', accion: 'Ver mi carrito', fn: abrirCarrito, ms: 3800 });
  }
  nivelPrevio = niv;
  BH.decir(`${p.nombre} agregado al carrito`);
}
function volar(p, r) {
  if (BH.lite) return;
  const dest = $('.orb-cart')?.getBoundingClientRect(); if (!dest) return;
  const f = document.createElement('div'); f.className = 'vuela';
  f.innerHTML = p.imagenes[0] ? `<img src="${esc(img(p.imagenes[0]))}" alt="">` : `<b>${esc(p.nombre.slice(0, 1))}</b>`;
  f.style.left = r.left + r.width / 2 - 40 + 'px'; f.style.top = r.top + r.height / 2 - 40 + 'px';
  document.body.appendChild(f);
  requestAnimationFrame(() => { f.style.transform = `translate(${dest.left + dest.width / 2 - (r.left + r.width / 2)}px, ${dest.top + dest.height / 2 - (r.top + r.height / 2)}px) scale(.2) rotate(540deg)`; f.style.opacity = '.4'; });
  setTimeout(() => f.remove(), 800);
}

// ── Diálogo del carrito ─────────────────────────────────────────────
const dlg = $('#cart-dlg');
function abrirCarrito() {
  pintarCarrito();
  if (!dlg.open) dlg.showModal();
  const t = totales();
  if (t.n) setTimeout(() => BH.nube('Escribe tu nombre y toca «Enviar pedido». ¡Así de fácil!', { titulo: '¡Último paso!', ms: 4200 }), 350);
}
function cerrarCarrito() { dlg.classList.add('cerrando'); setTimeout(() => { dlg.classList.remove('cerrando'); dlg.close(); }, 220); }
function pintarCarrito() {
  const t = totales(), niv = nivelDe(t.sub), sig = NIVELES[niv + 1];
  const cli = store.get('ms-cliente', {}) || {};
  const barra = sig ? Math.min(100, ((t.sub - NIVELES[niv][0]) / (sig[0] - NIVELES[niv][0])) * 100) : 100;
  dlg.innerHTML = html`<div class="mc-in">
    <header class="mc-head"><h2 class="pow">Tu <em>carrito</em></h2><button class="mc-x" type="button" data-c="cerrar" aria-label="Cerrar">${ic('x')}</button></header>
    <ol class="mc-pasos" aria-label="Pasos"><li class="ok">Elegir</li><li class="${t.n ? 'act' : ''}">Tus datos</li><li>WhatsApp</li></ol>
    ${t.n ? html`
    <div class="mc-nivel" style="--nc:${NIVELES[niv][2]}"><span>Nivel de poder: <b>${NIVELES[niv][1]}</b></span><i style="width:${barra.toFixed(0)}%"></i>${sig ? html`<small>Te faltan ${money(sig[0] - t.sub)} para «${sig[1]}»</small>` : html`<small>¡Nivel máximo!</small>`}</div>
    <ul class="mc-lista">${t.lineas.map((l) => { const p = porId(l.id); return html`<li class="mc-l">
      <span class="mc-img">${p.imagenes[0] ? html`<img src="${img(p.imagenes[0])}" alt="" width="64" height="64" loading="lazy">` : html`<b>${p.nombre.slice(0, 1)}</b>`}</span>
      <div class="mc-info"><b>${p.nombre}</b>${l.op ? html`<small>${l.op}</small>` : ''}${Object.entries(l.campos || {}).map(([k, v]) => html`<small>${k}: ${v}</small>`)}<span class="mc-pr">${money(precioLinea(l))}</span></div>
      <div class="mc-q"><button type="button" data-c="menos" data-k="${l.k}" aria-label="Quitar uno">${ic('minus')}</button><span aria-live="polite">${l.qty}</span><button type="button" data-c="mas" data-k="${l.k}" aria-label="Agregar uno">${ic('plus')}</button></div>
      <button class="mc-del" type="button" data-c="quitar" data-k="${l.k}" aria-label="Eliminar ${p.nombre}">${ic('trash')}</button></li>`; })}</ul>
    <div class="mc-tot"><div><span>Productos</span><b>${money(t.sub)}</b></div>
      ${t.fisico ? html`<div><span>Envío</span><b>${t.envio ? money(t.envio) : '¡Gratis!'}</b></div><p class="mc-nota">Envío a todo el Ecuador${t.envio ? html`; gratis desde ${money(CONFIG.envio.gratisDesde)}` : ''}. Lo confirmamos por WhatsApp.</p>` : ''}
      <div class="mc-total"><span>Total</span><b>${money(t.total)}</b></div></div>
    <form class="mc-form" id="mc-form" novalidate>
      <label>Tu nombre<input name="nombre" required minlength="3" maxlength="60" autocomplete="name" value="${cli.nombre || ''}" placeholder="Ej: María Pérez"></label>
      ${t.fisico ? html`<label>Ciudad y dirección<input name="dir" required minlength="5" maxlength="140" autocomplete="street-address" value="${cli.dir || ''}" placeholder="Ej: Tabacundo, barrio Central"></label>` : ''}
      <p class="mc-err" role="alert"></p>
      <button class="btn btn-wa btn-lg mc-go" type="submit">${ic('whatsapp', 'fill')} Enviar pedido por WhatsApp</button>
      <p class="mc-seg">${ic('lock')} Pagas solo cuando confirmamos tu pedido por WhatsApp.</p>
    </form>` : html`<div class="mc-vacio">${pose('kai-carrito', '', true)}<p>Tu carrito está vacío. ¡Vamos a llenarlo!</p><button class="btn" type="button" data-c="cerrar">Seguir comprando</button></div>`}
  </div>`.toString();
}
dlg.addEventListener('click', (e) => {
  if (e.target === dlg) return cerrarCarrito();
  const b = e.target.closest('[data-c]'); if (!b) return;
  const c = b.dataset.c, l = carrito.find((x) => x.k === b.dataset.k);
  if (c === 'cerrar') return cerrarCarrito();
  if (c === 'mas' && l) l.qty = Math.min(99, l.qty + 1);
  if (c === 'menos' && l) l.qty--;
  if (c === 'quitar' && l) l.qty = 0;
  carrito = carrito.filter((x) => x.qty > 0); guardar(); pintarCarrito();
});
dlg.addEventListener('input', (e) => { const f = e.target.form; if (!f) return; const d = Object.fromEntries(new FormData(f)); store.set('ms-cliente', { nombre: d.nombre || '', dir: d.dir || '' }); });
dlg.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f)), t = totales(), err = $('.mc-err', f);
  if (!d.nombre || d.nombre.trim().length < 3) { err.textContent = 'Escribe tu nombre para enviar el pedido.'; f.nombre.focus(); return; }
  if (t.fisico && (!d.dir || d.dir.trim().length < 5)) { err.textContent = 'Escribe tu ciudad y dirección para el envío.'; f.dir.focus(); return; }
  const id = 'MS-' + Date.now().toString(36).slice(-5).toUpperCase();
  const lineas = t.lineas.map((l, i) => { const p = porId(l.id); let s = `${i + 1}) ${l.qty} × ${p.nombre}${l.op ? ' (' + l.op + ')' : ''} — ${money(precioLinea(l))}`; for (const [k, v] of Object.entries(l.campos || {})) s += `\n   ${k}: ${v}`; return s; });
  const msg = `Hola Math Store, quiero hacer este pedido (${id}):\n\n${lineas.join('\n')}\n\nProductos: ${money(t.sub)}${t.fisico ? `\nEnvío: ${t.envio ? money(t.envio) : 'gratis'}` : ''}\nTotal: ${money(t.total)}\n\nNombre: ${d.nombre.trim()}${t.fisico ? `\nDirección: ${d.dir.trim()}` : ''}`;
  window.open(BH.wa(msg), '_blank', 'noopener');
  const r = $('.mc-go', f).getBoundingClientRect(); BH.burst(r.left + r.width / 2, r.top, '¡ENVIADO!', '#39ff9e'); BH.chispas(r.left + r.width / 2, r.top, 30);
  setTimeout(() => { cerrarCarrito(); BH.nube('¡Pedido listo! Termina de enviarlo en WhatsApp y te respondemos al toque.', { titulo: '¡Misión cumplida!', ms: 6000, pose: 'titi-celebra' }); }, 600);
});
document.addEventListener('click', (e) => { if (e.target.closest('[data-bh-cart]')) abrirCarrito(); });

// ═══════════════════════════════════════════════════════════════════
//  PIEZAS VISUALES
// ═══════════════════════════════════════════════════════════════════
function tarjeta(p, i = 0) {
  const of = enOferta(p), varias = p.opciones.length > 1 || p.campos.length;
  return html`<article class="card rv" style="--i:${Math.min(i, 8)}" data-tilt="8">
    <a class="card-img" href="#/p/${encodeURIComponent(p.id)}" aria-label="${p.nombre}">
      ${p.imagenes[0] ? html`<img src="${img(p.imagenes[0])}" alt="" width="400" height="400" loading="lazy" decoding="async">` : html`<span class="card-ph">${p.nombre.slice(0, 2)}</span>`}
      <span class="card-foil" aria-hidden="true"></span>
      ${p.nuevo ? html`<span class="tag t-new">¡NUEVO!</span>` : ''}${of ? html`<span class="tag t-off">-${pct(p)}%</span>` : ''}${p.agotado ? html`<span class="tag t-out">AGOTADO</span>` : ''}
    </a>
    <div class="card-body">
      <small class="card-cat">${subNombre(p.cat, p.sub) || CATS[p.cat].nombre}</small>
      <h3><a href="#/p/${encodeURIComponent(p.id)}">${p.nombre}</a></h3>
      <div class="card-row"><span class="price">${p.opciones.length > 1 ? html`<small>desde</small> ` : ''}${money(desde(p))}${of && !p.opciones.length ? html` <s>${money(p.precio_antes)}</s>` : ''}</span>
      ${p.agotado ? html`<a class="btn btn-sm btn-ghost" data-wa="Hola Math Store, ¿cuándo vuelve a haber ${p.nombre}?">Avísame</a>`
        : varias ? html`<a class="btn btn-sm" href="#/p/${encodeURIComponent(p.id)}">Elegir</a>`
          : html`<button class="btn btn-sm add" type="button" data-add="${p.id}" aria-label="Agregar ${p.nombre} al carrito">${ic('plus')} Agregar</button>`}</div>
    </div></article>`;
}
const grid = (lista) => (lista.length ? html`<div class="grid">${lista.map((p, i) => tarjeta(p, i))}</div>` : html`<div class="vacio">${pose('kai-busca')}<p>Pronto habrá productos aquí. Pregúntanos por WhatsApp qué tenemos.</p><a class="btn btn-wa" data-wa="${WA_HOLA}">${ic('whatsapp', 'fill')} Preguntar</a></div>`);
const ARTE_CAT = { importados: 'cat-importados', varios: 'cat-varios', digital: 'cat-streaming', excel: 'cat-plantillas', recargas: 'cat-recargas', estudiantil: 'cat-estudiantil', servicios: 'cat-sistemas' };
const POSE = { importados: 'kai-carrito', varios: 'kai-busca', digital: 'yumi-peli', excel: 'titi-piensa', recargas: 'yumi-recarga', estudiantil: 'titi', servicios: 'kai-saluda' };
const pose = (n, c, e) => raw(BH.pose(n, c, e));
const SKIN_CAT = { importados: 'kai', varios: 'rin', digital: 'yumi', excel: 'bolt', recargas: 'yumi', estudiantil: 'rin', servicios: 'kai' };
const COLOR = { importados: 'var(--o)', varios: 'var(--p)', digital: 'var(--v)', excel: '#1fa95b', recargas: 'var(--g)', estudiantil: 'var(--c)', servicios: 'var(--l)' };
const MENU = [['inicio', 'Inicio', 'home', '#/'], ...CAT_ORDER.slice(0, 2).map((k) => [k, k === 'importados' ? 'Importados' : CATS[k].nombre, ICONO[k], rutaCat(k)]),
  ['recargas', 'Recargas', 'smartphone', '#/recargas'], ...CAT_ORDER.slice(2).map((k) => [k, k === 'digital' ? 'Streaming' : 'Plantillas', ICONO[k], rutaCat(k)]),
  ['estudiantil', 'IA estudiantes', 'grad', '#/estudiantil'], ['servicios', 'Sistemas y webs', 'code', '#/servicios']];
function pintarMenu(act) {
  $('#ms-cats').innerHTML = html`<div class="mcats">${MENU.map(([k, n, i, h]) => html`<a href="${h}" style="--cc:${COLOR[k] || 'var(--c)'}" ${k === act ? raw('aria-current="page"') : ''}>${ic(i)}<span>${n}</span></a>`)}</div>`.toString();
  const a = $('#ms-cats [aria-current]'); if (a) a.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
}
const cta = (texto, msg, cls = 'btn-wa') => html`<a class="btn btn-lg ${cls}" data-wa="${msg}" data-pow="¡VAMOS!">${ic('whatsapp', 'fill')} ${texto}</a>`;
const cabecera = (k, titulo, resalte, bajada) => html`<header class="vhead" style="--cc:${COLOR[k]}">${ARTE_CAT[k] ? html`<img class="vhead-bg" src="/img/anime/${ARTE_CAT[k]}.webp" alt="" aria-hidden="true">` : ''}
  <div><h1 class="pow">${titulo} <em>${resalte}</em></h1>${bajada ? html`<p>${bajada}</p>` : ''}</div>
  <span class="vhead-ch">${POSE[k] ? pose(POSE[k], '', true) : raw(BH.chibi(SKIN_CAT[k] || 'kai', 'saluda'))}</span></header>`;

// ═══════════════════════════════════════════════════════════════════
//  VISTAS
// ═══════════════════════════════════════════════════════════════════
function vInicio() {
  const ofertas = LISTA.filter((p) => enOferta(p) && !p.agotado);
  const nuevos = LISTA.filter((p) => p.nuevo && !p.agotado).slice(0, 8);
  const top = (nuevos.length >= 4 ? nuevos : LISTA.filter((p) => !p.agotado).slice(0, 8));
  const cats = [...CAT_ORDER.map((k) => ({ k, n: CATS[k].nombre, b: CATS[k].bajada, h: rutaCat(k), c: porCat(k).length, a: ARTE_CAT[k] })),
    { k: 'recargas', n: 'Recargas', b: 'Todas las operadoras', h: '#/recargas', a: ARTE_CAT.recargas }, { k: 'estudiantil', n: 'IA para estudiantes', b: 'Estudia más fácil', h: '#/estudiantil', a: ARTE_CAT.estudiantil }, { k: 'servicios', n: 'Sistemas y webs', b: 'Para tu negocio', h: '#/servicios', a: ARTE_CAT.servicios }];
  return {
    t: `${NOMBRE} · Lo mejor al mejor precio`, act: 'inicio',
    h: html`<section class="hero">
      <div class="hero-txt">
        <span class="kick">${ic('zap')} Tienda oficial BHALLEFFORT</span>
        <h1 class="pow hero-t">${CONFIG.marca.heroTitulo} <em>${CONFIG.marca.heroResalte}</em></h1>
        <p class="hero-sub">${CONFIG.marca.heroBajada}</p>
        <div class="hero-cta"><a class="btn btn-lg" href="${rutaCat('importados')}" data-pow="¡GO!">${ic('package')} Ver importados</a><a class="btn btn-lg btn-cyan" href="#/recargas">${ic('smartphone')} Recargas</a></div>
        <div class="power"><span>Nivel de ofertas</span><div class="power-bar"><i></i></div><b class="pow">¡+9000!</b></div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <span class="aura"></span><span class="aura a2"></span>
        <img class="hero-logo" src="/img/logo.webp" alt="" width="420" height="420" fetchpriority="high">
        <span class="orbit o1"><img src="/img/productos/demo-audifonos.webp" alt=""></span>
        <span class="orbit o2"><img src="/img/productos/demo-reloj.webp" alt=""></span>
        <span class="orbit o3"><img src="/img/productos/demo-curso-excel.webp" alt=""></span>
        <span class="hero-ch">${pose('kai-poder', '', true)}</span>
      </div>
    </section>
    <div class="ticker" aria-hidden="true"><div>${raw('<span>★ Envíos a todo el Ecuador</span><span>★ Pagas al confirmar por WhatsApp</span><span>★ Streaming al instante</span><span>★ Recargas de todas las operadoras</span><span>★ Plantillas y cursos</span>'.repeat(3))}</div></div>
    <section class="blk"><h2 class="pow sec-t">Elige tu <em>poder</em></h2>
      <div class="pcards">${cats.map((c, i) => html`<a class="pcard rv" href="${c.h}" style="--cc:${COLOR[c.k]};--i:${i}" data-tilt="12">
        <span class="pc-bg" aria-hidden="true"></span>
        <img class="pc-art" src="/img/anime/${c.a}.webp" alt="" loading="lazy" width="640" height="640">
        <b class="pow">${c.n}</b><small>${c.b}${c.c ? ` · ${c.c}` : ''}</small></a>`)}</div>
    </section>
    ${ofertas.length ? html`<section class="blk"><div class="sec-row"><h2 class="pow sec-t con-pose">${pose('kai-oferta', 'sec-pose')}Ofertas <em>relámpago</em></h2><span class="reloj" data-reloj>Terminan en <b>--:--:--</b></span></div>${grid(ofertas.slice(0, 8))}</section>` : ''}
    <section class="blk"><div class="sec-row"><h2 class="pow sec-t">Lo más <em>nuevo</em></h2><a class="ver" href="${rutaCat('importados')}">Ver todo ›</a></div>${grid(top)}</section>
    <section class="banner b-gold rv"><img class="bn-bg" src="/img/anime/banner-recargas.webp" alt="" aria-hidden="true" loading="lazy"><span class="bn-ch">${pose('yumi-dorado')}</span><div><h2 class="pow">Recargas <em>al toque</em></h2><p>Todas las operadoras, Ecuabet y Doradobet. Toca y te atendemos por WhatsApp.</p></div><a class="btn btn-gold btn-lg" href="#/recargas" data-pow="¡RECARGA!">Recargar ahora</a></section>
    <section class="banner b-serv rv"><img class="bn-bg" src="/img/anime/fondo-servicios.webp" alt="" aria-hidden="true" loading="lazy"><span class="bn-ch">${pose('kai-saluda')}</span><div><h2 class="pow">¿Tienes un <em>negocio</em>?</h2><p>Hacemos sistemas de ventas, páginas web, automatizaciones y cursos de IA.</p></div><a class="btn btn-cyan btn-lg" href="#/servicios">Ver servicios</a></section>`,
  };
}
function vCategoria(k, sub, orden) {
  const c = CATS[k];
  let lista = porCat(k, sub);
  if (orden === 'menor') lista = [...lista].sort((a, b) => desde(a) - desde(b));
  if (orden === 'mayor') lista = [...lista].sort((a, b) => desde(b) - desde(a));
  const subs = c.subs.filter(([s]) => porCat(k, s).length);
  const [t1, ...t2] = c.nombre.split(' ');
  return {
    t: `${c.nombre}${sub ? ': ' + subNombre(k, sub) : ''} · ${NOMBRE}`, act: k,
    h: html`${cabecera(k, t1, t2.join(' '), c.bajada)}
    <div class="filtros">${subs.length > 1 ? html`<div class="chips"><a href="${rutaCat(k)}" ${!sub ? raw('aria-current="page"') : ''}>Todo</a>${subs.map(([s, n]) => html`<a href="${rutaCat(k, s)}" ${sub === s ? raw('aria-current="page"') : ''}>${n}</a>`)}</div>` : html`<span></span>`}
      <label class="orden">Ordenar<select data-orden><option value="">Destacados</option><option value="menor" ${orden === 'menor' ? raw('selected') : ''}>Menor precio</option><option value="mayor" ${orden === 'mayor' ? raw('selected') : ''}>Mayor precio</option></select></label></div>
    ${grid(lista)}`,
  };
}
function vProducto(id) {
  const p = porId(id); if (!p) return v404();
  const of = enOferta(p), c = CATS[p.cat];
  const rel = porCat(p.cat, p.sub).filter((x) => x.id !== p.id).slice(0, 4);
  return {
    t: `${p.nombre} · ${NOMBRE}`, act: p.cat,
    h: html`<nav class="migas" aria-label="Ruta"><a href="#/">Inicio</a> › <a href="${rutaCat(p.cat)}">${c.nombre}</a>${p.sub ? html` › <a href="${rutaCat(p.cat, p.sub)}">${subNombre(p.cat, p.sub)}</a>` : ''}</nav>
    <article class="pdp">
      <div class="pdp-gal">
        <div class="pdp-main" data-tilt="6">${p.imagenes[0] ? html`<img id="pdp-img" src="${img(p.imagenes[0])}" alt="${p.nombre}" width="720" height="720">` : html`<span class="card-ph">${p.nombre.slice(0, 2)}</span>`}<span class="card-foil" aria-hidden="true"></span>
          ${p.nuevo ? html`<span class="tag t-new">¡NUEVO!</span>` : ''}${of ? html`<span class="tag t-off">-${pct(p)}%</span>` : ''}</div>
        ${p.imagenes.length > 1 ? html`<div class="pdp-th">${p.imagenes.map((u, i) => html`<button type="button" data-th="${img(u)}" aria-label="Ver foto ${i + 1}" ${i === 0 ? raw('aria-pressed="true"') : raw('aria-pressed="false"')}><img src="${img(u)}" alt="" width="80" height="80" loading="lazy"></button>`)}</div>` : ''}
      </div>
      <div class="pdp-info">
        <small class="card-cat">${subNombre(p.cat, p.sub) || c.nombre}</small>
        <h1 class="pow">${p.nombre}</h1>
        <p class="pdp-price"><b id="pdp-precio">${money(p.opciones.length ? p.opciones[0].precio : p.precio)}</b>${of && !p.opciones.length ? html` <s>${money(p.precio_antes)}</s>` : ''}</p>
        ${p.descripcion ? html`<p class="pdp-desc">${p.descripcion}</p>` : ''}
        <form id="pdp-form" class="pdp-form" novalidate>
          ${p.opciones.length ? html`<fieldset><legend>Elige una opción</legend><div class="chips ops">${p.opciones.map((o, i) => html`<label><input type="radio" name="op" value="${o.nombre}" data-precio="${o.precio}" ${i === 0 ? raw('checked') : ''}><span>${o.nombre} · ${money(o.precio)}</span></label>`)}</div></fieldset>` : ''}
          ${p.campos.map((f) => html`<label class="campo">${f.etiqueta}<input name="c_${f.id}" data-et="${f.etiqueta}" ${f.requerido ? raw('required') : ''} type="${f.tipo === 'tel' ? 'tel' : f.tipo === 'email' ? 'email' : 'text'}" maxlength="80" placeholder="${f.ayuda || ''}" ${f.patron ? raw(`data-patron="${esc(f.patron)}"`) : ''}></label>`)}
          <div class="pdp-buy">
            ${p.agotado ? html`<p class="out">Agotado por ahora.</p><a class="btn btn-lg btn-ghost" data-wa="Hola Math Store, ¿cuándo vuelve a haber ${p.nombre}?">Avísame cuando haya</a>`
              : html`<div class="qty"><button type="button" data-q="-1" aria-label="Menos">${ic('minus')}</button><input name="qty" type="number" value="1" min="1" max="99" inputmode="numeric" aria-label="Cantidad"><button type="button" data-q="1" aria-label="Más">${ic('plus')}</button></div>
              <button class="btn btn-lg add-big" type="submit">${ic('cart')} Agregar al carrito</button>`}
          </div>
          <p class="pdp-err" role="alert"></p>
        </form>
        <a class="btn btn-wa pdp-wa" data-wa="Hola Math Store, tengo una consulta sobre: ${p.nombre}">${ic('whatsapp', 'fill')} Preguntar por WhatsApp</a>
        <ul class="pdp-ok"><li>${ic('check')} ${c.envio === 'fisico' ? 'Envío a todo el Ecuador' : 'Entrega por WhatsApp, sin envío'}</li><li>${ic('lock')} Pagas al confirmar tu pedido</li><li>${ic('message-circle')} Atención directa por WhatsApp</li></ul>
      </div>
    </article>
    ${rel.length ? html`<section class="blk"><h2 class="pow sec-t">También te <em>puede gustar</em></h2>${grid(rel)}</section>` : ''}`,
    after() {
      const f = $('#pdp-form'); if (!f) return;
      f.addEventListener('change', (e) => { if (e.target.name === 'op') $('#pdp-precio').textContent = money(e.target.dataset.precio); });
      f.addEventListener('click', (e) => { const b = e.target.closest('[data-q]'); if (!b) return; const q = f.qty; q.value = Math.max(1, Math.min(99, (+q.value || 1) + +b.dataset.q)); });
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const err = $('.pdp-err', f); err.textContent = '';
        const campos = {};
        for (const inp of $$('[name^="c_"]', f)) {
          const v = inp.value.trim();
          if (inp.required && !v) { err.textContent = `Completa: ${inp.dataset.et}.`; inp.focus(); return; }
          if (v && inp.dataset.patron) { try { if (!new RegExp(inp.dataset.patron).test(v)) { err.textContent = `Revisa: ${inp.dataset.et}.`; inp.focus(); return; } } catch { /* patrón inválido: se ignora */ } }
          if (v) campos[inp.dataset.et] = v;
        }
        const op = f.op ? (f.querySelector('[name=op]:checked')?.value ?? null) : null;
        agregar(p, op, campos, Math.max(1, Math.min(99, +f.qty.value || 1)), $('.add-big', f));
      });
      $$('[data-th]').forEach((b) => b.addEventListener('click', () => { $('#pdp-img').src = b.dataset.th; $$('[data-th]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
    },
  };
}
function vRecargas() {
  const op = [['Claro', '#e1251b'], ['Movistar', '#0b9ddb'], ['CNT', '#0a4fa3'], ['Tuenti', '#7a2cd9'], ['Tigo', '#00377b']];
  return {
    t: `Recargas · ${NOMBRE}`, act: 'recargas',
    h: html`${cabecera('recargas', 'Recargas', 'al toque', 'Toca lo que necesitas y te atendemos al instante por WhatsApp.')}
    <div class="rgrid">
      <article class="rc rc-movil rv" data-tilt="8"><span class="rc-ic">${ic('smartphone')}</span><h2 class="pow">Recargas <em>móviles</em></h2><p>Todas las operadoras del Ecuador. Dinos tu número y el monto.</p>
        <div class="ops-row" aria-label="Operadoras">${op.map(([n, c]) => html`<span style="--oc:${c}">${n}</span>`)}<span>y más</span></div>
        ${cta('Recargar por WhatsApp', 'Hola Math Store, quiero hacer una recarga móvil. Mi número es: ')}</article>
      <article class="rc rc-gold rv" data-tilt="8" style="--i:1"><span class="rc-ic">${ic('crown')}</span><h2 class="pow">Ecua<em>bet</em></h2><p>Recargas y retiros. Te ayudamos a crear tu cuenta.${CONFIG.ecuabet.bono ? html` Regalo: ${CONFIG.ecuabet.bono}.` : ''}</p>
        ${cta('Ecuabet por WhatsApp', 'Hola Math Store, quiero recargar o retirar en Ecuabet.', 'btn-gold')}</article>
      <article class="rc rc-gold rv" data-tilt="8" style="--i:2"><span class="rc-ic">${ic('dice')}</span><h2 class="pow">Dorado<em>bet</em></h2><p>Recargas y retiros en Doradobet, rápido y seguro.</p>
        ${cta('Doradobet por WhatsApp', 'Hola Math Store, quiero recargar o retirar en Doradobet.', 'btn-gold')}</article>
    </div>
    <p class="aviso18">${ic('shield-check')} Ecuabet y Doradobet son solo para mayores de 18 años. Juega con responsabilidad. <a href="#/legal/juego-responsable">Más información</a></p>`,
  };
}
function vEstudiantil() {
  const P = [['bot', 'Usa la IA para estudiar', 'Te enseñamos a usar ChatGPT, Gemini y otras herramientas para aprender, no para copiar.'], ['sheet', 'Tareas y proyectos', 'Organiza tus trabajos, presentaciones e investigaciones con ayuda de la IA.'], ['grad', 'Clases a tu ritmo', 'Sesiones cortas y prácticas para colegio y universidad.'], ['rocket', 'Herramientas gratis', 'Te mostramos apps útiles que no cuestan nada.']];
  return {
    t: `IA para estudiantes · ${NOMBRE}`, act: 'estudiantil',
    h: html`${cabecera('estudiantil', 'IA para', 'estudiantes', 'Te ayudamos a usar la inteligencia artificial en tus estudios, de forma fácil y responsable.')}
    <div class="sgrid">${P.map(([i, t, d], n) => html`<article class="sc rv" style="--i:${n}" data-tilt="8"><span class="sc-ic">${ic(i)}</span><h3>${t}</h3><p>${d}</p></article>`)}</div>
    <div class="cta-box rv">${pose('titi-celebra')}<div><h2 class="pow">¿Empezamos <em>hoy</em>?</h2><p>Escríbenos y te contamos horarios y precios.</p></div>${cta('Quiero aprender', 'Hola Math Store, quiero información de IA para estudiantes.')}</div>`,
  };
}
function vServicios() {
  const S = [['cart', 'Sistemas de ventas', 'Controla ventas, inventario y caja de tu tienda desde el celular o la computadora.'], ['globe', 'Páginas web', 'Tu negocio en internet con tu dominio, rápida y lista para vender por WhatsApp.'], ['zap', 'Automatizaciones', 'Deja que el sistema haga las tareas repetitivas por ti: mensajes, reportes y más.'], ['bot', 'Cursos de IA', 'Aprende a usar la inteligencia artificial para tu trabajo o tu negocio.']];
  return {
    t: `Sistemas y páginas web · ${NOMBRE}`, act: 'servicios',
    h: html`${cabecera('servicios', 'Sistemas y', 'páginas web', 'Hacemos la tecnología de tu negocio. Esta misma página la hicimos nosotros.')}
    <div class="sgrid">${S.map(([i, t, d], n) => html`<article class="sc sc-serv rv" style="--i:${n}" data-tilt="8"><span class="sc-n pow">0${n + 1}</span><span class="sc-ic">${ic(i)}</span><h3>${t}</h3><p>${d}</p><a class="btn btn-sm btn-cyan" data-wa="Hola, quiero información sobre: ${t}.">Cotizar</a></article>`)}</div>
    <div class="cta-box rv">${pose('kai-oferta')}<div><h2 class="pow">Tu negocio, <em>nivel pro</em></h2><p>Cuéntanos tu idea y te decimos cómo lo hacemos realidad.</p></div>${cta('Quiero mi sistema', 'Hola, quiero un sistema o una página web para mi negocio.')}</div>`,
  };
}
function vBuscar(q) {
  const t = norm(q).split(/\s+/).filter(Boolean);
  const lista = t.length ? LISTA.filter((p) => { const s = norm(`${p.nombre} ${p.descripcion || ''} ${CATS[p.cat].nombre} ${subNombre(p.cat, p.sub)}`); return t.every((w) => s.includes(w)); }) : [];
  return { t: `Buscar «${q}» · ${NOMBRE}`, act: '', h: html`<header class="vhead"><div><h1 class="pow">Resultados: <em>${q}</em></h1><p>${lista.length} producto${lista.length === 1 ? '' : 's'}</p></div></header>${lista.length ? grid(lista) : html`<div class="vacio">${pose('kai-busca')}<p>No encontramos «${q}». ¡Pregúntanos! Seguro te lo conseguimos.</p><a class="btn btn-wa" data-wa="Hola Math Store, estoy buscando: ${q}">${ic('whatsapp', 'fill')} Preguntar</a></div>`}` };
}
function vLegal(slug) {
  const d = LEGAL[slug]; if (!d) return v404();
  const pend = (v) => (v ? esc(v) : '');
  const waNumeroBonito = () => BH.whatsappVisible;
  return { t: `${d.titulo} · ${NOMBRE}`, act: '', h: html`<div class="legal"><nav class="chips" aria-label="Documentos legales">${LEGAL_ORDER.map((s) => html`<a href="#/legal/${s}" ${s === slug ? raw('aria-current="page"') : ''}>${LEGAL[s].corto}</a>`)}</nav>
    <article class="doc"><h1>${d.titulo}</h1><p class="upd">Última actualización: ${CONFIG.legal.actualizado}</p>${raw(d.html(CONFIG, { pend, money, waNumeroBonito }))}</article></div>` };
}
function v404() {
  return { t: `No encontrada · ${NOMBRE}`, act: '', h: html`<div class="vacio grande">${pose('kai-sorpresa')}<h1 class="pow">¡Ups! <em>404</em></h1><p>Esta página se fue de viaje. Volvamos a la tienda.</p><a class="btn btn-lg" href="#/">Ir al inicio</a></div>` };
}

// ═══════════════════════════════════════════════════════════════════
//  RUTAS
// ═══════════════════════════════════════════════════════════════════
let orden = '';
function resolver() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('?')[0];
  const [a, b] = h.split('/').filter(Boolean);
  if (!a) return vInicio();
  if (a === 'p' && b) return vProducto(b);
  if (a === 'recargas') return vRecargas();
  if (a === 'estudiantil') return vEstudiantil();
  if (a === 'servicios') return vServicios();
  if (a === 'buscar') return vBuscar(b || '');
  if (a === 'legal') return vLegal(b);
  const k = catPorSlug(a);
  if (k) return vCategoria(k, b && CATS[k].subs.some(([s]) => s === b) ? b : null, orden);
  return v404();
}
let relojT = 0;
function render(scroll = true) {
  const v = resolver();
  document.title = v.t;
  main.innerHTML = `<div class="view">${v.h.toString()}</div>`;
  pintarMenu(v.act);
  BH.enlazar(main); BH.revelar(main); BH.tilt(main);
  v.after?.();
  clearInterval(relojT);
  const rl = $('[data-reloj] b');
  if (rl) { const tick = () => { const n = new Date(), f = new Date(n); f.setHours(24, 0, 0, 0); const s = Math.max(0, (f - n) / 1000 | 0); rl.textContent = [s / 3600 | 0, (s / 60 | 0) % 60, s % 60].map((x) => String(x).padStart(2, '0')).join(':'); }; tick(); relojT = setInterval(tick, 1000); }
  if (scroll) scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
}
addEventListener('hashchange', () => { orden = ''; render(); });
main.addEventListener('change', (e) => { if (e.target.matches('[data-orden]')) { orden = e.target.value; render(false); } });
main.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const p = porId(b.dataset.add); if (p) agregar(p, null, {}, 1, b);
});
$('#ms-search').addEventListener('submit', (e) => { e.preventDefault(); const q = $('#ms-q').value.trim(); if (q) location.hash = '#/buscar/' + encodeURIComponent(q); });
BH.titiAcciones.buscar = () => { $('#ms-q').focus(); };
BH.titiAcciones.carrito = abrirCarrito;

// ── Arranque ────────────────────────────────────────────────────────
(async () => {
  // Si entraron por una página estática (/p/... o /c/...), pasamos a la tienda sin recargar.
  const rutaSeo = document.querySelector('meta[name="bh-ruta"]')?.content;
  if (rutaSeo && /^#\/[\w\-/]*$/.test(rutaSeo) && !location.hash) history.replaceState(null, '', '/tienda.html' + rutaSeo);
  try { await cargar(); } catch {
    main.innerHTML = html`<div class="vacio grande">${raw(BH.chibi('kai'))}<h1 class="pow">No pudimos <em>cargar</em></h1><p>Revisa tu conexión e inténtalo otra vez, o escríbenos por WhatsApp.</p><button class="btn" type="button" data-recargar>Reintentar</button> <a class="btn btn-wa" data-wa="${WA_HOLA}">WhatsApp</a></div>`.toString();
    BH.enlazar(main); main.querySelector('[data-recargar]').addEventListener('click', () => location.reload()); return;
  }
  carrito = carrito.filter((l) => porId(l.id)); guardar();
  render(false); pintarContador();
})();

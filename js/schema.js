// Estructura de categorías de la tienda. La usan el sitio y el panel /admin/.
// "envio": fisico = cobra envío según reglas · digital = sin envío · acordar = se acuerda por WhatsApp

export const CATS = {
  importados: {
    slug: 'importados',
    nombre: 'Productos importados',
    banner: 'img/banners/importados.webp',
    bajada: 'Lo más top, traído para ti',
    color: 'orange',
    envio: 'fisico',
    media: '1 / 1',
    subs: [
      ['tecnologia', 'Tecnología'],
      ['hogar', 'Hogar'],
      ['belleza', 'Belleza'],
      ['accesorios', 'Accesorios'],
    ],
  },
  varios: {
    slug: 'varios',
    nombre: 'Varios',
    banner: 'img/banners/varios.webp',
    bajada: 'De todo un poco',
    color: 'pink',
    envio: 'fisico',
    media: '1 / 1',
    subs: [],
  },
  digital: {
    slug: 'streaming',
    nombre: 'Streaming y programas',
    banner: 'img/banners/streaming.webp',
    bajada: 'Cuentas, IA y programas al instante',
    color: 'violet',
    envio: 'digital',
    media: '16 / 9',
    subs: [
      ['ia', 'IA'],
      ['programas', 'Programas y Licencias'],
      ['video', 'Video y Entretenimiento'],
    ],
  },
  excel: {
    slug: 'plantillas',
    nombre: 'Plantillas Excel y cursos',
    banner: 'img/banners/plantillas.webp',
    bajada: 'Organiza tu negocio y aprende',
    color: 'green',
    envio: 'digital',
    media: '1 / 1',
    subs: [
      ['plantillas', 'Plantillas Excel'],
      ['cursos', 'Cursos'],
    ],
  },
};

export const CAT_ORDER = ['importados', 'varios', 'digital', 'excel'];

// Secciones especiales de Math Store (no tienen productos: llevan a WhatsApp)
export const ESPECIALES = {
  recargas: { nombre: 'Recargas', bajada: 'Todas las operadoras · Ecuabet · Doradobet' },
  estudiantil: { nombre: 'IA para estudiantes', bajada: 'Te ayudamos a usar la IA en tus estudios' },
  servicios: { nombre: 'Sistemas y páginas web', bajada: 'Sistemas de ventas, webs, automatizaciones y cursos de IA' },
};

// Las claves internas (como digital) no cambian para no tocar productos.json.
// Lo que ve el cliente (nombre y dirección web) es el "slug" y el "nombre".
export const catPorSlug = (s) => CAT_ORDER.find((k) => CATS[k].slug === s || k === s) || null;
export const ruta = (k) => `#/${CATS[k]?.slug || k}`;

// Banners de las páginas que no son categoría
export const BANNERS_EXTRA = {
  inicio: { nombre: 'Inicio (primera lámina)', banner: 'img/banners/inicio.webp' },
  promociones: { nombre: 'Promociones', banner: 'img/banners/promociones.webp' },
  sorteo: { nombre: 'Sorteo mensual', banner: 'img/banners/sorteo.webp' },
  vende: { nombre: 'Vende con nosotros', banner: 'img/banners/vende.webp' },
};
// Lista completa de banners (la usa el panel para mostrar dónde cambiar cada uno)
export const BANNERS = [
  ...CAT_ORDER.map((k) => ({ k: CATS[k].slug, nombre: CATS[k].nombre, ruta: CATS[k].banner })),
  ...Object.entries(BANNERS_EXTRA).map(([k, v]) => ({ k, nombre: v.nombre, ruta: v.banner })),
];

export function subNombre(cat, sub) {
  const c = CATS[cat];
  if (!c) return '';
  const f = c.subs.find((s) => s[0] === sub);
  return f ? f[1] : '';
}

// Icono de línea de cada sección (nombres de js/icons.js)
export const ICONO = {
  importados: 'package', varios: 'box', digital: 'tv', excel: 'sheet',
  recargas: 'smartphone', estudiantil: 'grad', servicios: 'code', promos: 'zap',
};

// ── Direcciones de las páginas estáticas (las genera tools/build-seo.mjs) ──
// Sirven para Google y para compartir: /p/<nombre>-<id>/ y /c/<categoría>/<sub>/
export const slugify = (s) =>
  String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
export const slugProducto = (p) => `${slugify(p.nombre)}-${slugify(p.id)}`;
export const urlProducto = (p) => `/p/${slugProducto(p)}/`;
export const urlCategoria = (k, sub) => `/c/${CATS[k].slug}/${sub ? sub + '/' : ''}`;

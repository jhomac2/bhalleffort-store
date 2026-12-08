# 🛍️ BHALLEFFORT · Lo mejor al mejor precio

**Diseñado por [Jhordy Cabascango](https://www.tiktok.com/@mr_jhordy21)** · Búscame en TikTok como **Jhordy Cabascango** ([@mr_jhordy21](https://www.tiktok.com/@mr_jhordy21))

🌐 **Visita la tienda:** <https://bhalleffort.com>

Tienda online de **BHALLEFFORT**: ropa, recargas, streaming, rosas y acompañamiento estudiantil. Eliges lo que quieres, lo agregas al carrito y **confirmas tu pedido por WhatsApp**. Local en Tabacundo, Ecuador, con sorteo mensual.

---

## Qué tiene

- **Entrada con 3 secciones:** Math Store (la tienda), Rosse Cab's (rosas) y Maestro Luis (constructor), cada una con su diseño, su TikTok y un mismo WhatsApp.
- **Secciones:** Ropa (hombre, mujer, niños y varios), Streaming (video, IA y programas), Recargas (celulares y Ecuabet), Rosas y Estudiantil.
- **Carrito** que arma el mensaje de WhatsApp con tu pedido.
- **Panel de administración** en `/admin/` para subir productos, fotos, banners y cambiar ajustes sin tocar código.
- **Páginas para Google** de cada producto (`/p/...`) y de cada sección (`/c/...`), más `sitemap.xml`. Se vuelven a crear solas cada vez que cambias productos o ajustes.
- Funciona bien en celular y en computadora.

## Cómo se maneja

Todo está explicado paso a paso en la guía: **[GUIA.md](GUIA.md)** (también en PDF: `Guia-BHALLEFFORT.pdf`).

## Archivos principales

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html`, `css/hub.css` | La entrada con las 3 puertas |
| `tienda.html`, `css/styles.css`, `css/tienda-tema.css`, `js/main.js` y demás `js/` | Math Store (la tienda) |
| `rosas/`, `css/rosas.css`, `js/rosas.js` | Rosse Cab's |
| `maestro-luis/`, `css/maestro.css`, `js/maestro.js` | Maestro Luis |
| `js/sec-config.js` | WhatsApp y TikTok de las 3 secciones |
| `fonts/`, `img/` | Tipografías e imágenes |
| `productos.json` | Lista de productos |
| `ajustes.json` | Ajustes del sitio (redes, sorteo, datos legales) |
| `admin/` | Panel para manejar la tienda |
| `p/`, `c/`, `sitemap.xml` | Páginas para Google (se generan solas) |
| `tools/build-seo.mjs`, `.github/workflows/seo.yml` | El robot que genera esas páginas |
| `CNAME` | El dominio `bhalleffort.com` |

---

## 👋 ¿Quién está detrás?

Hola, soy **Jhordy Cabascango**. Este proyecto lo diseñé yo, igual que los demás de esta cuenta.
Si te sirvió, tienes ideas o quieres ver cómo los hago, **búscame en TikTok como Jhordy Cabascango**:

<a href="https://www.tiktok.com/@mr_jhordy21"><img alt="TikTok Jhordy Cabascango" src="https://img.shields.io/badge/TikTok-Jhordy%20Cabascango-000000?style=for-the-badge&logo=tiktok&logoColor=white"></a>

👉 [tiktok.com/@mr_jhordy21](https://www.tiktok.com/@mr_jhordy21)

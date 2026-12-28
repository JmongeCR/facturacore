#!/usr/bin/env node
// Mantiene idénticos el encabezado y el pie en todas las páginas del sitio.
// Edita PORTALS / NAV / FOOTER aquí y ejecuta: node scripts/sync-chrome.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// Portales de acceso. Solo se enlazan los confirmados: poné `href` cuando un portal esté publicado.
const PORTALS = [
  { icon: 'i-receipt', name: 'Facturación', desc: 'Emisión y administración', href: 'https://app.facturacore.dedyn.io' },
  { icon: 'i-box', name: 'Inventario', desc: 'Existencias y movimientos', href: 'https://inventory.facturacore.dedyn.io/' },
  { icon: 'i-briefcase', name: 'Contadores', desc: 'Acceso a tus clientes', href: null },
]

const PAGES = [
  { file: 'index.html' },
  { file: 'demo/index.html', current: 'demo' },
  { file: 'demo/gracias/index.html' },
  { file: 'docs/index.html', current: 'docs' },
  { file: 'legal/index.html' },
  { file: 'legal/terminos.html' },
  { file: 'legal/privacidad.html' },
  { file: 'legal/pagos.html' },
]

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-receipt" viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6M9 16h3"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.6a3.5 3.5 0 010 6.8M18 14.2a6.5 6.5 0 013.5 5.8"/></symbol>
<symbol id="i-box" viewBox="0 0 24 24"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5v-9zM3 7.5l9 4.5 9-4.5M12 12v9"/></symbol>
<symbol id="i-inbox" viewBox="0 0 24 24"><path d="M3 13l3-8h12l3 8v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM3 13h5l1 3h6l1-3h5"/></symbol>
<symbol id="i-briefcase" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></symbol>
<symbol id="i-building" viewBox="0 0 24 24"><path d="M4 21V5a1 1 0 011-1h8a1 1 0 011 1v16M14 10h5a1 1 0 011 1v10M2 21h20M8 8h2M8 12h2M8 16h2"/></symbol>
<symbol id="i-plug" viewBox="0 0 24 24"><path d="M8 3v5M16 3v5M6 8h12v3a6 6 0 01-12 0V8zM12 17v4"/></symbol>
<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
<symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
</defs></svg>`

const LOGO = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#00B86E"/><path d="M8 6h16v20l-3-2-3 2-3-2-3 2-4-2V6z" fill="#fff" fill-opacity=".15"/><path d="M8 6h16v20l-3-2-3 2-3-2-3 2-4-2V6z" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 11h10M11 15h10M11 19h6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>`

const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`

function header(page) {
  const cur = (k) => (page.current === k ? ' aria-current="page"' : '')
  const menu = PORTALS.map((p) =>
    p.href
      ? `<li><a href="${p.href}" target="_blank" rel="noopener">${ico(p.icon)}<strong>${p.name}</strong><small>${p.desc}</small></a></li>`
      : `<li><span class="is-off">${ico(p.icon)}<strong>${p.name}</strong><span class="soon">Próximamente</span><small>${p.desc}</small></span></li>`
  ).join('\n          ')
  const mobile = PORTALS.map((p) =>
    p.href
      ? `<li class="nav-only-mobile"><a href="${p.href}" target="_blank" rel="noopener">Ingresar a ${p.name}</a></li>`
      : `<li class="nav-only-mobile"><span class="is-off">Ingresar a ${p.name} <em>Próximamente</em></span></li>`
  ).join('\n        ')
  return `<!--chrome:header-->
<header class="nav">
  ${SPRITE}
  <div class="wrap nav-in">
    <a href="/" class="brand" aria-label="FacturaCore, inicio">
      ${LOGO}
      <span>Factura<b>Core</b></span>
    </a>
    <nav aria-label="Principal">
      <ul class="nav-links" id="nav-links">
        <li><a href="/#funciones">Funcionalidades</a></li>
        <li><a href="/#soluciones">Soluciones</a></li>
        <li><a href="/#planes">Planes</a></li>
        <li><a href="/docs"${cur('docs')}>Documentación API</a></li>
        <li><a href="/#contacto">Contacto</a></li>
        ${mobile}
      </ul>
    </nav>
    <div class="nav-actions">
      <div class="login" data-login>
        <button type="button" class="login-btn" aria-haspopup="true" aria-expanded="false" aria-controls="login-menu">Ingresar ${ico('i-chev')}</button>
        <ul class="login-menu" id="login-menu" hidden>
          ${menu}
        </ul>
      </div>
      <a href="/demo" class="btn btn-primary btn-sm"${cur('demo')}>Solicitar demo</a>
      <button class="nav-toggle" id="nav-toggle" type="button" aria-label="Abrir menú" aria-controls="nav-links" aria-expanded="false">
        ${ico('i-menu')}
      </button>
    </div>
  </div>
</header>
<!--/chrome:header-->`
}

const footer = `<!--chrome:footer-->
<footer class="foot">
  <div class="wrap foot-top">
    <div>
      <a href="/" class="brand" aria-label="FacturaCore, inicio">${LOGO}<span>Factura<b>Core</b></span></a>
      <p>Facturación electrónica, inventario y reportes para negocios y contadores de Costa Rica.</p>
    </div>
    <div>
      <h2>Producto</h2>
      <ul>
        <li><a href="/#funciones">Funcionalidades</a></li>
        <li><a href="/#soluciones">Soluciones</a></li>
        <li><a href="/#planes">Planes</a></li>
        <li><a href="/docs">Documentación API</a></li>
      </ul>
    </div>
    <div>
      <h2>Legal</h2>
      <ul>
        <li><a href="/legal/privacidad">Privacidad</a></li>
        <li><a href="/legal/terminos">Términos y condiciones</a></li>
        <li><a href="/legal/pagos">Política de pagos</a></li>
      </ul>
    </div>
    <div>
      <h2>Contacto</h2>
      <ul>
        <li><a href="/demo">Solicitar demo</a></li>
        <li><a href="mailto:soporte@facturacorecr.com">soporte@facturacorecr.com</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap foot-bar">© 2026 FacturaCore · Comprobantes electrónicos v4.4 · Costa Rica</div>
</footer>
<!--/chrome:footer-->`

for (const page of PAGES) {
  const path = join(ROOT, page.file)
  let html = readFileSync(path, 'utf8')
  const h = /<!--chrome:header-->[\s\S]*?<!--\/chrome:header-->|<header class="nav">[\s\S]*?<\/header>/
  const f = /<!--chrome:footer-->[\s\S]*?<!--\/chrome:footer-->|<footer class="foot">[\s\S]*?<\/footer>/
  if (!h.test(html) || !f.test(html)) throw new Error(`Sin encabezado o pie: ${page.file}`)
  html = html.replace(h, () => header(page)).replace(f, () => footer)
  writeFileSync(path, html)
  console.log('ok', page.file)
}

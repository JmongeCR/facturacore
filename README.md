# FacturaCore · sitio comercial

Sitio estático (HTML + CSS + JS, sin build ni dependencias) publicado en Vercel: https://facturacore.vercel.app/

Es independiente del sistema de facturación: no toca backend, bases de datos, motor fiscal ni la integración con Hacienda.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Landing: hero, funcionalidades, soluciones, contadores, planes, API, preguntas frecuentes |
| `demo/` | Formulario de demostración (Web3Forms) y página de gracias |
| `docs/` | Documentación pública de la API |
| `legal/` | Privacidad, términos y pagos (visor de PDF) |
| `assets/` | `site.css` (identidad Soft Emerald), `site.js`, fuentes, `og-image.png` |
| `scripts/` | Utilidades locales (no se publican, ver `.vercelignore`) |

## Desarrollo local

```sh
node scripts/serve.mjs        # http://localhost:4173 (imita cleanUrls de Vercel)
node scripts/sync-chrome.mjs  # regenera encabezado y pie en todas las páginas
```

El encabezado y el pie se definen una sola vez en `scripts/sync-chrome.mjs`. Después de editarlos hay que ejecutar el script; no se editan a mano en cada HTML.

## Identidad visual (Soft Emerald)

Verde principal `#065F46`, oscuro `#064E3B`, secundario `#059669`, suave `#D1FAE5`; fondo `#F7F9F8`, bordes `#E2E8E5`, texto `#142B25` / `#64748B`. Variables en `:root` de `assets/site.css`. Tipografía IBM Plex Sans (local).

## Cómo activar lo que está en preparación

- **Portal de Contadores** (Inventario ya está enlazado): en `scripts/sync-chrome.mjs`, poner el `href` de producción confirmado y operativo en `PORTALS` y ejecutar el script. Mientras no tengan `href` se muestran como «Próximamente» y no son enlaces.
- **Portal de contadores en la landing**: quitar la etiqueta «Próximamente» de la sección `#contadores` y del módulo en `#funciones` cuando se publique. No tiene precio definido.
- **Comprobantes recibidos**: hoy figura como «Parcial». No anunciar la confirmación (Mensaje Receptor) hasta que esté implementada.
- **WhatsApp Business**: asignar el número comercial confirmado a `FC_WHATSAPP` en `assets/site.js` (formato internacional sin `+`). Vacío, el botón no se crea.
- **Capturas reales**: el panel del hero es una vista ilustrativa con datos sintéticos. Reemplazarlo por capturas reales (sin datos personales) cuando estén disponibles.

## Contenido protegido

No modificar sin autorización: textos legales (`legal/`, `legal-src/`, PDF), contrato de la API (`docs/`), precios, cuotas y condiciones comerciales.

## Despliegue

Vercel publica desde `main`. Los cambios se revisan en una rama y se integran a `main` solo con aprobación.

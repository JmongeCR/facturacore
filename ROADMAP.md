# Roadmap del sitio web

## Hecho

- **WEB-01 · Rediseño comercial** (`feat/web-01-commercial-redesign`): identidad Soft Emerald, landing con hero, ocho módulos con estado, soluciones, sección de contadores, planes con comparación e Inventario como complemento, API, preguntas frecuentes, formulario de demo con plan preseleccionado y estados claros, menú Ingresar por portal, SEO y Open Graph, `robots.txt` y `sitemap.xml`.

- **WEB-01 · Cierre**: portal de Inventario habilitado en el menú Ingresar (https://inventory.facturacore.dedyn.io/, verificado operativo). Contadores sigue como «Próximamente» por no tener URL de producción confirmada. Logo con el verde oficial #00B86E; canonical temporal en facturacore.vercel.app; WhatsApp desactivado; PDF legales sin cambios.

- **WEB-02 · Reorganización de funcionalidades** (`feat/web-02-features-reorg`): cuatro soluciones (Facturación, Inventario, Portal de contadores, Gestión empresarial), integraciones (API y webhooks) en sección propia, sin leyenda de estados; aviso solo donde hay algo pendiente.

## Pendiente

- [ ] Publicar el enlace del portal de Contadores cuando su URL de producción esté confirmada y operativa.
- [ ] Publicar la sección del portal de contadores como disponible (y definir si tendrá precio).
- [ ] Reemplazar la vista ilustrativa del hero por capturas reales con datos sintéticos.
- [ ] Activar el botón de WhatsApp Business con un número comercial confirmado.
- [ ] Anunciar la confirmación de comprobantes recibidos (Mensaje Receptor) cuando exista en el sistema.
- [ ] Regenerar los PDF de `legal/pdf/` con la nueva identidad si se aprueba (`scripts/build-pdfs.sh`); no se hizo para no tocar contenido legal.
- [ ] Confirmar el dominio definitivo para `canonical`, Open Graph y `sitemap.xml` (hoy `facturacore.vercel.app`).

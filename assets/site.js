// Número de WhatsApp Business en formato internacional sin "+", p. ej. '50688888888'.
// Mientras esté vacío, el botón de WhatsApp no se muestra. Activar solo con un número comercial confirmado.
var FC_WHATSAPP = '';

(function () {
  var toggle = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');

  function setOpen(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      setOpen(!links.classList.contains('open'));
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
  }

  // Menú «Ingresar»
  var login = document.querySelector('[data-login]');
  var btn = login && login.querySelector('.login-btn');
  var menu = login && login.querySelector('.login-menu');
  function setMenu(open) {
    if (!btn || !menu) return;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { setMenu(menu.hidden); });
    document.addEventListener('click', function (e) {
      if (!login.contains(e.target)) setMenu(false);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (menu && !menu.hidden && btn) { setMenu(false); btn.focus(); }
    if (links) setOpen(false);
  });

  // WhatsApp Business: se crea solo si hay un número confirmado.
  if (/^\d{8,15}$/.test(FC_WHATSAPP)) {
    var wa = document.createElement('a');
    wa.className = 'wa';
    wa.href = 'https://wa.me/' + FC_WHATSAPP + '?text=' + encodeURIComponent('Hola, quiero información sobre FacturaCore.');
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a1 1 0 011 1v12a1 1 0 01-1 1H9l-5 4V4a1 1 0 011-1z"/></svg>WhatsApp';
    document.body.appendChild(wa);
  }
})();

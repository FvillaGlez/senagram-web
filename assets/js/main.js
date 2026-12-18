/* Señagram — mejoras progresivas. El sitio funciona sin este archivo:
   los enlaces de ancla, el menú (details) y las fotos (enlaces a la imagen grande) son nativos. */
(function () {
  'use strict';

  /* Menú móvil: se cierra con Escape y al elegir un enlace; el foco vuelve al botón. */
  var menu = document.getElementById('menu');
  if (menu) {
    var toggle = menu.querySelector('summary');
    var close = function (returnFocus) {
      if (!menu.open) return;
      menu.open = false;
      if (returnFocus) toggle.focus();
    };
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a[href^="#"]')) close(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close(true);
    });
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) close(false);
    });
    window.matchMedia('(min-width: 960px)').addEventListener('change', function () { close(false); });
  }

  /* Visor de fotografías con <dialog>: trampa de foco, Escape y foco de regreso los resuelve el navegador. */
  var viewer = document.getElementById('viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  var vImg = document.getElementById('viewer-img');
  var vCount = document.getElementById('viewer-count');
  var vCaption = document.getElementById('viewer-caption');
  var group = [];
  var index = 0;

  function show() {
    var link = group[index];
    var thumb = link.querySelector('img');
    vImg.src = link.getAttribute('href');
    vImg.alt = thumb ? thumb.alt : '';
    vCaption.textContent = vImg.alt;
    vCount.textContent = (index + 1) + ' de ' + group.length;
    var many = group.length > 1;
    document.getElementById('viewer-prev').hidden = !many;
    document.getElementById('viewer-next').hidden = !many;
  }
  function step(d) {
    index = (index + d + group.length) % group.length;
    show();
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-lightbox]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    group = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox][data-group="' + link.dataset.group + '"]'));
    index = group.indexOf(link);
    show();
    document.body.style.overflow = 'hidden';
    viewer.showModal();
  });
  document.getElementById('viewer-close').addEventListener('click', function () { viewer.close(); });
  document.getElementById('viewer-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('viewer-next').addEventListener('click', function () { step(1); });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  viewer.addEventListener('click', function (e) {
    if (e.target === viewer || e.target.classList.contains('viewer__stage')) viewer.close();
  });
  viewer.addEventListener('close', function () {
    document.body.style.overflow = '';
    vImg.removeAttribute('src');
  });
})();

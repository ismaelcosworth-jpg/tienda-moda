// silvilu · comportamiento de la maqueta estática
(function () {
  "use strict";

  // ---- año en el copyright ----
  var anio = document.getElementById("anio");
  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  // ---- menú móvil ----
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("menu-movil");

  function setMenu(open) {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileNav.hidden = !open;
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    // cerrar con Escape y devolver el foco al botón
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    // cerrar al pulsar un enlace
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        setMenu(false);
      }
    });
  }

  // ---- enlace activo según sección visible ----
  var links = document.querySelectorAll('.nav-desktop .nav-link, .nav-mobile .nav-link');
  var sections = [];
  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href && href.charAt(0) === "#") {
      var target = document.querySelector(href);
      if (target) sections.push({ link: link, target: target });
    }
  });

  function markCurrent() {
    var pos = window.scrollY + 90;
    var current = sections[0];
    sections.forEach(function (s) {
      if (s.target.offsetTop <= pos) current = s;
    });
    links.forEach(function (l) { l.classList.remove("is-current"); });
    if (current) current.link.classList.add("is-current");
  }

  window.addEventListener("scroll", markCurrent, { passive: true });
  markCurrent();

  // ---- formulario de contacto (maqueta, sin envío real) ----
  var form = document.getElementById("form-contacto");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.textContent = "Gracias por tu mensaje. Te responderemos pronto.";
        status.style.color = "var(--color-success)";
      }
      form.reset();
    });
  }
})();

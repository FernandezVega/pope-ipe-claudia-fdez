/* POPE · Claudia Fernández Vega
   Interacciones mínimas: menú móvil, resaltado de navegación,
   volver arriba y copiar el email. Sin animaciones. */

(function () {
  "use strict";

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* --- Menú móvil --- */
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
      }
    });
  }

  /* --- Resaltar sección activa --- */
  const links = Array.from(document.querySelectorAll(".nav > a[href^='#']"));
  const sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          links.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* --- Volver arriba --- */
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo(0, 0);
      history.replaceState(null, "", location.pathname + location.search);
    });
  }

  /* --- Copiar email --- */
  const copyButton = document.getElementById("copy-email");
  const feedback = document.getElementById("copy-feedback");
  const email = "claudia.fdez.vega@gmail.com";

  if (copyButton && feedback) {
    copyButton.addEventListener("click", async function () {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        } else {
          const input = document.createElement("textarea");
          input.value = email;
          input.setAttribute("readonly", "");
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.appendChild(input);
          input.select();
          copied = document.execCommand("copy");
          document.body.removeChild(input);
        }
      } catch (error) {
        copied = false;
      }
      feedback.textContent = copied
        ? "Email copiado al portapapeles."
        : "No se pudo copiar. Puedes seleccionarlo manualmente.";
      window.setTimeout(function () { feedback.textContent = ""; }, 4000);
    });
  }
})();

/* ==========================================================================
   Lógica Global del Portafolio (main.js)
   Se ejecuta en todas las páginas: menú móvil, enlace activo y año del footer.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  highlightActiveNavLink();
  setCurrentYear();
});

/**
 * Controla la apertura y cierre del menú de navegación en dispositivos móviles.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cierra el menú móvil al seleccionar un enlace
  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Lee la ruta actual del navegador y marca como activo el enlace correspondiente.
 */
function highlightActiveNavLink() {
  const pathSegments = window.location.pathname.split("/");
  const currentFile = pathSegments.pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    if (linkHref === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });
}

/**
 * Inserta automáticamente el año actual dentro del elemento #current-year del footer.
 */
function setCurrentYear() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}

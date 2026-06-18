export function renderHeader({ brand, navigation, currentPage }) {
  return `
    <div class="announcement-bar">Clase de prueba y recorrido guiado para nuevos socios.</div>
    <div class="site-header">
      <div class="container site-header__inner">
        <a class="brand" href="index.html" aria-label="Ir al inicio de GymCesar">
          <span class="brand__mark">${brand.shortName}</span>
          <span class="brand__text">
            <strong>${brand.name}</strong>
            <small>${brand.tagline} | ${brand.since}</small>
          </span>
        </a>

        <button class="nav-toggle" type="button" aria-label="Abrir menu" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav class="site-nav" aria-label="Principal">
          ${navigation
            .map(
              (item) => `
                <a href="${item.href}" class="${item.id === currentPage ? "is-active" : ""}">
                  ${item.label}
                </a>
              `,
            )
            .join("")}
        </nav>

        <a class="button button--primary header-cta" href="contacto.html">Agenda tu visita</a>
      </div>
    </div>
  `;
}

export function renderFooter({ brand, navigation, contact }) {
  return `
    <div class="site-footer">
      <div class="site-footer__inner container">
        <div class="site-footer__grid">
          <section class="site-footer__brand">
            <h3>${brand.name}</h3>
            <p>${brand.tagline}. Espacio fitness con imagen moderna, servicios claros y experiencia orientada a resultados.</p>
          </section>

          <section class="site-footer__block">
            <h4>Navegacion</h4>
            <ul class="footer-links">
              ${navigation.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join("")}
            </ul>
          </section>

          <section class="site-footer__block">
            <h4>Contacto</h4>
            <ul class="contact-list">
              <li>${contact.phone}</li>
              <li>${contact.email}</li>
              <li>${contact.address}</li>
            </ul>
          </section>
        </div>

        <div class="footer-meta">
          <span>(c) <span id="footer-year"></span> ${brand.name}. Todos los derechos reservados.</span>
          <span>${contact.hours}</span>
        </div>
      </div>
    </div>
  `;
}

export function bindMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (!toggle || !nav) {
    return;
  }

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });
}

export function syncFooterYear() {
  const yearTarget = document.getElementById("footer-year");

  if (yearTarget) {
    yearTarget.textContent = String(new Date().getFullYear());
  }
}

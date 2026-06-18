import {
  renderScheduleCard,
  renderServiceCard,
  renderTestimonialCard,
} from "./commonView.js";

function renderSlide(slide, index) {
  const headingTag = index === 0 ? "h1" : "h2";

  return `
    <article class="slide" aria-hidden="${index === 0 ? "false" : "true"}">
      <img src="${slide.image}" alt="${slide.title}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
      <div class="slide__shade"></div>
      <div class="slide__content">
        <div class="slide__content-inner">
          <div class="slide__copy">
            <p class="eyebrow">${slide.eyebrow}</p>
            <${headingTag} class="slide__title">${slide.title}</${headingTag}>
            <p class="slide__description">${slide.description}</p>
            <div class="slide__actions">
              <a class="button button--primary" href="${slide.ctaHref}">${slide.ctaLabel}</a>
              <a class="slide__detail-link" href="${slide.detailHref}">${slide.detailLabel}</a>
            </div>
            <div class="slide__meta">
              <span class="tag">${slide.tag}</span>
              <span class="slide__meta-copy">${slide.note}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function renderHomePage({ slides, stats, services, schedule, testimonials, about, contact }) {
  return `
    <section class="hero">
      <section class="hero__slider slider slider--full" aria-label="Slider principal">
        <div class="slider__track">
          ${slides.map((slide, index) => renderSlide(slide, index)).join("")}
        </div>
        <div class="slider__controls">
          <button class="slider__arrow" type="button" data-direction="prev" aria-label="Slide anterior">&lt;</button>
          <div class="slider__dots" aria-label="Seleccion de slide">
            ${slides
              .map(
                (_, index) => `
                  <button
                    class="slider__dot ${index === 0 ? "is-active" : ""}"
                    type="button"
                    aria-label="Ir al slide ${index + 1}"
                    data-slide="${index}"
                  ></button>
                `,
              )
              .join("")}
          </div>
          <button class="slider__arrow" type="button" data-direction="next" aria-label="Siguiente slide">&gt;</button>
        </div>
      </section>
    </section>

    <section class="hero-stats">
      <div class="container stats-strip">
        ${stats
          .map(
            (stat) => `
              <article class="stat-card">
                <strong>${stat.value}</strong>
                <span>${stat.label}</span>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>

    <section class="section surface-section">
      <div class="container split-highlight">
        <article class="feature-panel">
          <p class="eyebrow">Quienes somos</p>
          <h2>Un gimnasio pensado para que la gente entrene con direccion y regrese.</h2>
          <p>${about.teaser}</p>
          <div class="about-preview__metrics">
            ${about.metrics
              .map(
                (metric) => `
                  <article class="metric-card">
                    <strong>${metric.value}</strong>
                    <span>${metric.label}</span>
                  </article>
                `,
              )
              .join("")}
          </div>
          <div class="button-row">
            <a class="button button--dark" href="nosotros.html">Conocer la historia</a>
          </div>
        </article>

        <div class="highlight-stack">
          <article class="highlight-card">
            <span class="tag">Ventaja 01</span>
            <h3>Identidad visual memorable</h3>
            <p class="card-copy">Diseno oscuro con acentos energicos, bloques amplios y una portada que comunica fuerza desde el primer vistazo.</p>
          </article>
          <article class="highlight-card">
            <span class="tag">Ventaja 02</span>
            <h3>Estructura lista para crecer</h3>
            <p class="card-copy">La base MVC permite sumar formulario real, agenda de clases, membresias y panel de administracion mas adelante.</p>
          </article>
          <article class="highlight-card">
            <span class="tag">Ventaja 03</span>
            <h3>Navegacion clara</h3>
            <p class="card-copy">Inicio, servicios, nosotros y contacto quedan separados para comunicar mejor la propuesta comercial del gimnasio.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Servicios destacados</p>
          <h2>Entrenamiento bien empaquetado para distintos objetivos.</h2>
          <p>La home muestra un resumen comercial y visual. La pagina de servicios profundiza en planes, horarios y beneficios.</p>
        </div>
        <div class="services-grid">
          ${services.map(renderServiceCard).join("")}
        </div>
      </div>
    </section>

    <section class="section surface-section" id="horarios">
      <div class="container schedule-layout">
        <article class="feature-panel">
          <p class="eyebrow">Ritmo semanal</p>
          <h2>Horarios y formatos faciles de entender.</h2>
          <p>
            La pagina puede comunicar rapidamente que tipos de sesiones hay, cuando se imparten y que experiencia
            espera cada perfil de usuario.
          </p>
          <ul class="list-check signature-points">
            <li>Distribucion clara por dia y hora</li>
            <li>Clases con intensidad diferenciada</li>
            <li>Espacios de recovery y movilidad</li>
          </ul>
        </article>
        <div class="schedule-list">
          ${schedule.map(renderScheduleCard).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Testimonios</p>
          <h2>Percepcion de valor, cercania y ambiente.</h2>
          <p>Estas tarjetas ayudan a reforzar confianza y conversion en una primera visita al sitio.</p>
        </div>
        <div class="testimonials-grid">
          ${testimonials.map(renderTestimonialCard).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container cta-band">
        <div class="cta-band__row">
          <div>
            <p class="eyebrow">Contacto rapido</p>
            <h3>Listo para convertir visitas en nuevas membresias.</h3>
            <p class="muted-text">Telefono: ${contact.phone} | Correo: ${contact.email}</p>
          </div>
          <div class="button-row">
            <a class="button button--primary" href="contacto.html">Solicitar informacion</a>
            <a class="button button--secondary" href="${contact.whatsapp}" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

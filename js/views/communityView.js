import { renderPageHero, renderTestimonialCard } from "./commonView.js";

function renderCommunityThumb(item, index) {
  return `
    <button
      class="community-thumb ${index === 0 ? "is-active" : ""}"
      type="button"
      data-gallery-index="${index}"
      aria-label="Mostrar imagen ${index + 1}: ${item.title}"
    >
      <img src="${item.src}" alt="${item.alt}" loading="lazy" />
      <div class="community-thumb__shade"></div>
      <div class="community-thumb__body">
        <span class="tag">${item.tag}</span>
        <h3>${item.title}</h3>
      </div>
    </button>
  `;
}

function renderCommunityVideo(video) {
  return `
    <div class="community-video-frame">
      <iframe
        src="${video.embedUrl}"
        title="${video.title}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>
  `;
}

export function renderCommunityPage({ community, testimonials }) {
  const firstItem = community.gallery[0];

  return `
    ${renderPageHero({
      eyebrow: community.eyebrow,
      title: "Una pagina propia para mostrar vida real, eventos y presencia del gimnasio.",
      description:
        "Esta seccion independiente funciona como escaparate social del proyecto: imagenes, activaciones y un bloque listo para incrustar el video principal de YouTube.",
      facts: [
        { title: "Galeria visual", copy: "Momentos reales de comunidad, eventos especiales y clases abiertas." },
        { title: "Video destacado", copy: "Area preparada para incrustar un resumen de YouTube cuando tengas la URL." },
        { title: "Prueba social", copy: "Una pagina ideal para reforzar cultura, energia y pertenencia." },
      ],
    })}

    <section class="section community-section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">${community.eyebrow}</p>
          <h2>${community.title}</h2>
          <p>${community.description}</p>
        </div>

        <div class="community-layout">
          <section class="community-gallery-shell">
            <article
              class="community-viewer"
              id="community-viewer-trigger"
              role="button"
              tabindex="0"
              aria-label="Abrir galeria en ventana emergente"
            >
              <div class="community-viewer__media">
                <img
                  id="community-feature-image"
                  src="${firstItem.src}"
                  alt="${firstItem.alt}"
                  loading="eager"
                />
                <div class="community-card__shade"></div>
              </div>
              <div class="community-viewer__body">
                <span class="tag" id="community-feature-tag">${firstItem.tag}</span>
                <h3 id="community-feature-title">${firstItem.title}</h3>
                <p id="community-feature-copy">${firstItem.copy}</p>
                <span class="community-viewer__hint">Haz clic para ampliar la galeria</span>
              </div>
            </article>

            <div class="community-gallery" id="community-gallery">
              ${community.gallery.map(renderCommunityThumb).join("")}
            </div>
          </section>

          <aside class="community-video-panel">
            ${renderCommunityVideo(community.video)}
            <div class="community-video-panel__copy">
              <span class="tag">${community.video.label}</span>
              <h3>${community.video.title}</h3>
              <p class="card-copy">${community.video.description}</p>
              <div class="button-row">
                <a class="button button--primary" href="${community.video.watchUrl}" target="_blank" rel="noreferrer">Abrir video</a>
                <a class="button button--secondary" href="contacto.html">Cambiar por video propio</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <div class="community-lightbox" id="community-lightbox" hidden aria-hidden="true">
      <div class="community-lightbox__backdrop" data-lightbox-close></div>
      <div class="community-lightbox__dialog" role="dialog" aria-modal="true" aria-label="Galeria de comunidad">
        <button class="community-lightbox__close" type="button" aria-label="Cerrar galeria" data-lightbox-close>×</button>
        <button class="community-lightbox__nav community-lightbox__nav--prev" type="button" aria-label="Imagen anterior" data-lightbox-direction="prev">&lt;</button>
        <div class="community-lightbox__content">
          <div class="community-lightbox__media">
            <img id="community-lightbox-image" src="${firstItem.src}" alt="${firstItem.alt}" />
          </div>
          <div class="community-lightbox__caption">
            <span class="tag" id="community-lightbox-tag">${firstItem.tag}</span>
            <h3 id="community-lightbox-title">${firstItem.title}</h3>
            <p id="community-lightbox-copy">${firstItem.copy}</p>
          </div>
        </div>
        <button class="community-lightbox__nav community-lightbox__nav--next" type="button" aria-label="Siguiente imagen" data-lightbox-direction="next">&gt;</button>
      </div>
    </div>

    <section class="section surface-section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Experiencia real</p>
          <h2>La comunidad tambien se valida con historias y percepcion de ambiente.</h2>
          <p>Este bloque complementa la galeria con testimonios que refuerzan cercania, energia y retencion.</p>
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
            <p class="eyebrow">Siguiente paso</p>
            <h3>Cuando tengas el enlace oficial de YouTube, esta pagina ya esta lista para publicarlo.</h3>
            <p class="muted-text">Tambien podemos agregar albums reales, reels embebidos o un feed social curado.</p>
          </div>
          <div class="button-row">
            <a class="button button--primary" href="contacto.html">Compartir enlace del evento</a>
            <a class="button button--secondary" href="index.html">Volver al inicio</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

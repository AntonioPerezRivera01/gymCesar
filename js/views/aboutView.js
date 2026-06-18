import { renderPageHero } from "./commonView.js";

export function renderAboutPage({ about }) {
  return `
    ${renderPageHero({
      eyebrow: "Nuestra esencia",
      title: "Metodo, energia y acompanamiento en una misma experiencia.",
      description:
        "La seccion de nosotros esta pensada para humanizar la marca y explicar que hace diferente a GymCesar.",
      facts: [
        { title: "Marca con personalidad", copy: "Un tono visual coherente entre web, espacio fisico y comunicacion." },
        { title: "Operacion clara", copy: "Servicios, onboarding y seguimiento disenados para reducir friccion." },
        { title: "Crecimiento medible", copy: "Una base solida para impulsar conversion y permanencia." },
      ],
    })}

    <section class="section">
      <div class="container story-layout">
        <article class="feature-panel story-copy">
          <p class="eyebrow">Historia</p>
          <h2>Mas que maquinas: una experiencia que orienta y motiva.</h2>
          ${about.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </article>

        <aside class="highlight-stack">
          ${about.metrics
            .map(
              (metric) => `
                <article class="highlight-card">
                  <strong>${metric.value}</strong>
                  <p class="card-copy">${metric.label}</p>
                </article>
              `,
            )
            .join("")}
        </aside>
      </div>
    </section>

    <section class="section surface-section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Valores</p>
          <h2>La base cultural del proyecto y del servicio al socio.</h2>
          <p>Estos bloques ayudan a explicar por que el gimnasio se siente moderno y al mismo tiempo cercano.</p>
        </div>
        <div class="value-grid">
          ${about.values
            .map(
              (value) => `
                <article class="value-card">
                  <h3>${value.title}</h3>
                  <p class="card-copy">${value.description}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Ruta de crecimiento</p>
          <h2>Una narrativa util para presentar el proyecto a socios, clientes o inversionistas.</h2>
          <p>La web puede funcionar como carta de presentacion digital mientras el gimnasio crece.</p>
        </div>
        <div class="timeline-grid">
          ${about.timeline
            .map(
              (step) => `
                <article class="timeline-card">
                  <strong>${step.title}</strong>
                  <p class="card-copy">${step.description}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

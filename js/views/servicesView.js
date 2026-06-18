import {
  renderPageHero,
  renderPlanCard,
  renderScheduleCard,
  renderServiceCard,
} from "./commonView.js";

export function renderServicesPage({ services, plans, schedule, signaturePoints }) {
  return `
    ${renderPageHero({
      eyebrow: "Servicios y planes",
      title: "Una oferta clara para vender mejor el valor del gimnasio.",
      description:
        "Esta pagina organiza el catalogo principal de GymCesar con servicios, planes mensuales y horarios orientados a conversion.",
      facts: [
        { title: "6 servicios base", copy: "Sala de fuerza, funcional, cardio, recovery, nutricion y coaching." },
        { title: "3 planes sugeridos", copy: "Escalados por nivel de acompanamiento y valor percibido." },
        { title: "Horarios visibles", copy: "Bloques faciles de revisar desde movil o escritorio." },
      ],
    })}

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Servicios</p>
          <h2>El usuario entiende rapido que puede hacer y por que le conviene.</h2>
          <p>Las tarjetas combinan descripcion, microbeneficios y una etiqueta que resume el objetivo de cada servicio.</p>
        </div>
        <div class="services-grid">
          ${services.map(renderServiceCard).join("")}
        </div>
      </div>
    </section>

    <section class="section surface-section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Diferenciadores</p>
          <h2>Detalles que elevan la percepcion de una propuesta moderna.</h2>
          <p>Estos puntos pueden usarse en ventas, anuncios, redes o dentro de la recepcion del gimnasio.</p>
        </div>
        <div class="signature-points">
          ${signaturePoints
            .map(
              (point) => `
                <article class="value-card">
                  <h3>${point}</h3>
                  <p class="card-copy">Comunicado de forma simple para que el visitante lo entienda en pocos segundos.</p>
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
          <p class="eyebrow">Planes</p>
          <h2>Escalera comercial simple y facil de explicar.</h2>
          <p>La pagina esta lista para integrar promociones, comparativas o pagos en linea mas adelante.</p>
        </div>
        <div class="plans-grid">
          ${plans.map(renderPlanCard).join("")}
        </div>
      </div>
    </section>

    <section class="section surface-section" id="horarios">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Horarios</p>
          <h2>Agenda visible para comunicar dinamismo y orden.</h2>
          <p>Este bloque puede crecer despues hacia un calendario filtrable sin romper la arquitectura actual.</p>
        </div>
        <div class="schedule-list">
          ${schedule.map(renderScheduleCard).join("")}
        </div>
      </div>
    </section>
  `;
}

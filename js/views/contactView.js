import { renderFaqCard, renderPageHero } from "./commonView.js";

export function renderContactPage({ contact, faqs }) {
  return `
    ${renderPageHero({
      eyebrow: "Contacto",
      title: "Una pagina lista para captar leads y visitas.",
      description:
        "La estructura propone contacto inmediato, datos claros y un formulario validado en cliente para una primera version estatica.",
      facts: [
        { title: "WhatsApp directo", copy: "Boton visible para seguimiento rapido desde movil." },
        { title: "Formulario base", copy: "Validacion simple con mensajes claros para el usuario." },
        { title: "Informacion operativa", copy: "Direccion, horarios y propuesta de llegada visibles." },
      ],
    })}

    <section class="section">
      <div class="container">
        <div class="contact-cards">
          <article class="contact-card">
            <div class="contact-card__icon" aria-hidden="true">01</div>
            <strong>Ubicacion</strong>
            <p class="card-copy">${contact.address}</p>
            <p class="card-copy">${contact.mapsLabel}</p>
          </article>
          <article class="contact-card">
            <div class="contact-card__icon" aria-hidden="true">02</div>
            <strong>Llamada o WhatsApp</strong>
            <p class="card-copy">${contact.phone}</p>
            <a class="button button--primary" href="${contact.whatsapp}" target="_blank" rel="noreferrer">Abrir WhatsApp</a>
          </article>
          <article class="contact-card">
            <div class="contact-card__icon" aria-hidden="true">03</div>
            <strong>Horarios</strong>
            <p class="card-copy">${contact.hours}</p>
            <p class="card-copy">Ideal para destacar accesibilidad y atencion flexible.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section surface-section">
      <div class="container contact-panel">
        <article class="feature-panel">
          <p class="eyebrow">Agenda tu visita</p>
          <h2>Convirtamos interes en una conversacion real.</h2>
          <p>En una siguiente fase este formulario puede conectarse a correo, CRM, Google Sheets o WhatsApp API.</p>
          <ul class="contact-list">
            <li>Correo: ${contact.email}</li>
            <li>Telefono: ${contact.phone}</li>
            <li>Direccion: ${contact.address}</li>
          </ul>
        </article>

        <section class="form-card">
          <h3>Solicita informacion</h3>
          <p class="muted-text">Completa los datos y te contactaremos para recomendarte el plan ideal.</p>
          <form id="contact-form" novalidate>
            <div class="form-grid">
              <div class="field">
                <label for="name">Nombre</label>
                <input id="name" name="name" type="text" placeholder="Tu nombre" />
              </div>
              <div class="field">
                <label for="email">Correo</label>
                <input id="email" name="email" type="email" placeholder="tu@correo.com" />
              </div>
              <div class="field">
                <label for="phone">Telefono</label>
                <input id="phone" name="phone" type="tel" placeholder="55 1234 5678" />
              </div>
              <div class="field">
                <label for="goal">Objetivo</label>
                <select id="goal" name="goal">
                  <option value="">Selecciona una opcion</option>
                  <option value="fuerza">Ganar fuerza</option>
                  <option value="perdida_grasa">Perder grasa</option>
                  <option value="condicion">Mejorar condicion fisica</option>
                  <option value="acompanamiento">Quiero asesoria personalizada</option>
                </select>
              </div>
              <div class="field field--full">
                <label for="message">Mensaje</label>
                <textarea id="message" name="message" rows="5" placeholder="Cuentanos que tipo de experiencia buscas"></textarea>
              </div>
            </div>
            <button class="button button--dark button--block" type="submit">Enviar solicitud</button>
            <p class="form-status" id="form-status" aria-live="polite"></p>
          </form>
        </section>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">Preguntas frecuentes</p>
          <h2>Respuestas rapidas para reducir dudas antes de la visita.</h2>
          <p>Este bloque ayuda mucho cuando el usuario esta comparando varias opciones de gimnasio.</p>
        </div>
        <div class="faq-grid">
          ${faqs.map(renderFaqCard).join("")}
        </div>
      </div>
    </section>
  `;
}

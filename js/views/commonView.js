export function renderPageHero({ eyebrow, title, description, facts }) {
  return `
    <section class="page-hero">
      <div class="container page-hero__grid">
        <div class="page-hero__content">
          <p class="eyebrow">${eyebrow}</p>
          <h1>${title}</h1>
          <p>${description}</p>
        </div>
        <aside class="page-hero__aside">
          <div class="page-hero__facts">
            ${facts
              .map(
                (fact) => `
                  <article class="page-hero__fact">
                    <strong>${fact.title}</strong>
                    <span>${fact.copy}</span>
                  </article>
                `,
              )
              .join("")}
          </div>
        </aside>
      </div>
    </section>
  `;
}

export function renderServiceCard(service) {
  return `
    <article class="service-card">
      <div class="service-card__icon" aria-hidden="true">${service.icon}</div>
      <span class="tag">${service.tag}</span>
      <h3>${service.title}</h3>
      <p class="card-copy">${service.description}</p>
      <ul class="list-check">
        ${service.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
      </ul>
    </article>
  `;
}

export function renderPlanCard(plan) {
  return `
    <article class="plan-card">
      <span class="tag">${plan.emphasis}</span>
      <h3>${plan.name}</h3>
      <div class="price">
        <strong>${plan.price}</strong>
        <span>${plan.period}</span>
      </div>
      <p class="card-copy">${plan.description}</p>
      <ul class="list-check">
        ${plan.features.map((feature) => `<li>${feature}</li>`).join("")}
      </ul>
      <a class="button button--primary button--block" href="contacto.html">Solicitar informacion</a>
    </article>
  `;
}

export function renderScheduleCard(item) {
  return `
    <article class="schedule-card">
      <span class="tag">${item.day}</span>
      <h3>${item.title}</h3>
      <strong>${item.time}</strong>
      <p class="card-copy">${item.detail}</p>
    </article>
  `;
}

export function renderTestimonialCard(testimonial) {
  return `
    <article class="testimonial-card">
      <blockquote>"${testimonial.quote}"</blockquote>
      <footer>${testimonial.author} | ${testimonial.role}</footer>
    </article>
  `;
}

export function renderFaqCard(faq) {
  return `
    <article class="faq-card">
      <h3>${faq.question}</h3>
      <p class="card-copy">${faq.answer}</p>
    </article>
  `;
}

import { siteModel } from "../models/siteModel.js";
import { renderContactPage } from "../views/contactView.js";
import { mountLayout } from "./baseController.js";

function setInvalidState(field, isInvalid) {
  if (field) {
    field.setAttribute("aria-invalid", String(isInvalid));
  }
}

function bindContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (!(form instanceof HTMLFormElement) || !status) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const fields = {
      name: form.querySelector("#name"),
      email: form.querySelector("#email"),
      phone: form.querySelector("#phone"),
      goal: form.querySelector("#goal"),
      message: form.querySelector("#message"),
    };

    const values = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      goal: String(formData.get("goal") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    const errors = [];
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);

    setInvalidState(fields.name, values.name.length < 3);
    setInvalidState(fields.email, !emailIsValid);
    setInvalidState(fields.phone, values.phone.length < 8);
    setInvalidState(fields.goal, !values.goal);
    setInvalidState(fields.message, values.message.length < 12);

    if (values.name.length < 3) {
      errors.push("Escribe un nombre con al menos 3 caracteres.");
    }

    if (!emailIsValid) {
      errors.push("Ingresa un correo valido.");
    }

    if (values.phone.length < 8) {
      errors.push("Agrega un telefono para contactarte.");
    }

    if (!values.goal) {
      errors.push("Selecciona tu objetivo principal.");
    }

    if (values.message.length < 12) {
      errors.push("Cuentanos un poco mas sobre lo que buscas.");
    }

    if (errors.length) {
      status.textContent = errors[0];
      return;
    }

    status.textContent = "Solicitud enviada. Esta version demo valida datos y esta lista para conectarse a un backend.";
    form.reset();
    Object.values(fields).forEach((field) => setInvalidState(field, false));
  });
}

export const contactController = {
  init() {
    mountLayout(
      "contact",
      renderContactPage({
        contact: siteModel.getContact(),
        faqs: siteModel.getFaqs(),
      }),
    );

    bindContactForm();
  },
};

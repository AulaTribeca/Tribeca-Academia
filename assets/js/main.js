
/* Tribeca Academia v0.3 */
const TRIBECA_CONFIG = {
  email: "tribecaacademia@correo.com",
  whatsappNumber: "34XXXXXXXXX",
  whatsappText: "Hola, quiero solicitar información sobre Tribeca Academia."
};

const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");
const yearNodes = document.querySelectorAll("#year");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");
const contactEmailLink = document.querySelector("#contact-email-link");
const contactWhatsappLink = document.querySelector("#contact-whatsapp-link");

yearNodes.forEach((node) => { node.textContent = new Date().getFullYear(); });

if (contactEmailLink) {
  contactEmailLink.href = `mailto:${TRIBECA_CONFIG.email}`;
  contactEmailLink.textContent = `✉ ${TRIBECA_CONFIG.email}`;
}

if (contactWhatsappLink) {
  const number = TRIBECA_CONFIG.whatsappNumber.replace(/\D/g, "");
  const hasRealNumber = /^\d{9,15}$/.test(number) && !TRIBECA_CONFIG.whatsappNumber.includes("X");
  if (hasRealNumber) {
    contactWhatsappLink.href = `https://wa.me/${number}?text=${encodeURIComponent(TRIBECA_CONFIG.whatsappText)}`;
    contactWhatsappLink.textContent = "☏ Escribir por WhatsApp";
  } else {
    contactWhatsappLink.href = "contacto.html";
    contactWhatsappLink.textContent = "☏ WhatsApp pendiente de configurar";
  }
}

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("nav-open")) {
      body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
      navToggle.focus();
    }
  });
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 650);
  }, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const nombre = String(formData.get("nombre") || "").trim();
    const contacto = String(formData.get("contacto") || "").trim();
    const etapa = String(formData.get("etapa") || "").trim();
    const modalidad = String(formData.get("modalidad") || "").trim();
    const servicio = String(formData.get("servicio") || "").trim();
    const mensaje = String(formData.get("mensaje") || "").trim();

    const subject = encodeURIComponent(`Solicitud de información | ${nombre || "Tribeca Academia"}`);
    const bodyLines = [
      "Hola, quiero solicitar información sobre Tribeca Academia.",
      "",
      `Nombre: ${nombre}`,
      `Forma de contacto: ${contacto}`,
      `Etapa, curso o contexto: ${etapa || "No indicado"}`,
      `Modalidad preferida: ${modalidad || "No indicada"}`,
      `Servicio de interés: ${servicio || "No indicado"}`,
      "",
      "Mensaje:",
      mensaje,
      "",
      "He aceptado que la información se utilice únicamente para responder a esta solicitud."
    ];
    window.location.href = `mailto:${TRIBECA_CONFIG.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  });
}

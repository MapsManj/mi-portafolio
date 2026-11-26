/* ==========================================================================
   Lógica de la Página de Contacto (contact.js)
   Se carga únicamente en contact.html: copiar correo, validar y enviar.
   ========================================================================== */

// Datos de contacto extraídos del CV de Melissa Abigail Pavón Silva
const CONTACT_EMAIL = "maps1697@hotmail.com";
const WHATSAPP_NUMBER = "593981363392";

document.addEventListener("DOMContentLoaded", () => {
  initCopyEmail();
  initContactForm();
});

/**
 * Configura el botón para copiar el correo electrónico al portapapeles.
 */
function initCopyEmail() {
  const copyButton = document.getElementById("copy-email-btn");
  if (!copyButton) return;

  const originalText = copyButton.textContent.trim();
  let resetTimerId = null;

  const showCopiedState = () => {
    copyButton.textContent = "¡Correo copiado!";
    if (resetTimerId) {
      clearTimeout(resetTimerId);
    }
    resetTimerId = setTimeout(() => {
      copyButton.textContent = originalText;
    }, 2000);
  };

  copyButton.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        // Respaldo cuando el sitio se abre directamente con file://
        copyTextFallback(CONTACT_EMAIL);
      }
      showCopiedState();
    } catch (_error) {
      copyTextFallback(CONTACT_EMAIL);
      showCopiedState();
    }
  });
}

/**
 * Copia texto usando un textarea temporal en entornos sin Clipboard API.
 * @param {string} text - Texto a copiar al portapapeles.
 */
function copyTextFallback(text) {
  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  tempInput.setAttribute("readonly", "");
  tempInput.style.position = "absolute";
  tempInput.style.left = "-9999px";
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand("copy");
  document.body.removeChild(tempInput);
}

/**
 * Inicializa la validación y el envío sin backend (Correo y WhatsApp).
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const whatsappBtn = document.getElementById("send-whatsapp-btn");

  if (!form) return;

  // Envío por cliente de correo (mailto:)
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = getValidatedFormData();
    if (!formData) return;

    const mailSubject = encodeURIComponent(formData.subject);
    const mailBody = encodeURIComponent(
      `Nombre: ${formData.name}\n` +
        `Correo: ${formData.email}\n\n` +
        `Mensaje:\n${formData.message}`
    );

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
    showFormFeedback("Abriendo tu cliente de correo para completar el envío...", "success");
    window.location.href = mailtoUrl;
  });

  // Envío por WhatsApp (wa.me)
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const formData = getValidatedFormData();
      if (!formData) return;

      const whatsappMessage = encodeURIComponent(
        `Hola Melissa, te contacto desde tu portafolio web.\n` +
          `*Nombre:* ${formData.name}\n` +
          `*Correo:* ${formData.email}\n` +
          `*Asunto:* ${formData.subject}\n` +
          `*Mensaje:* ${formData.message}`
      );

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
      showFormFeedback("Abriendo WhatsApp con tu mensaje listo para enviar...", "success");
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
}

/**
 * Obtiene y valida los campos del formulario antes de enviar.
 * @returns {{name: string, email: string, subject: string, message: string} | null}
 */
function getValidatedFormData() {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");

  const name = nameInput ? nameInput.value.trim() : "";
  const email = emailInput ? emailInput.value.trim() : "";
  const subject = subjectInput ? subjectInput.value.trim() : "";
  const message = messageInput ? messageInput.value.trim() : "";

  if (!name || !email || !subject || !message) {
    showFormFeedback("Por favor, completa todos los campos obligatorios.", "error");
    return null;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showFormFeedback("Por favor, ingresa un correo electrónico válido.", "error");
    emailInput.focus();
    return null;
  }

  return { name, email, subject, message };
}

/**
 * Muestra un mensaje de estado en el contenedor #form-feedback.
 * @param {string} message - Texto informativo para el usuario.
 * @param {"success" | "error"} type - Tipo de alerta visual.
 */
function showFormFeedback(message, type) {
  const feedbackEl = document.getElementById("form-feedback");
  if (!feedbackEl) return;

  feedbackEl.textContent = message;
  feedbackEl.className = `form-feedback ${type}`;
}

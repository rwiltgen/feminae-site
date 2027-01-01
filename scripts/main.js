document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav]");
  const bookingForm = document.querySelector("[data-booking-form]");
  const feedbackEl = document.querySelector("[data-form-feedback]");
  const yearEl = document.querySelector("[data-year]");
  const WHATSAPP_NUMBER = "5511926151494";

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (bookingForm && feedbackEl) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(bookingForm);
      const nome = String(formData.get("nome") || "").trim();
      const telefone = String(formData.get("telefone") || "").trim();
      const especialidade = String(formData.get("especialidade") || "").trim();
      const mensagem = String(formData.get("mensagem") || "").trim();

      const linhas = [
        "Olá! Gostaria de solicitar um agendamento na Clínica Feminae.",
        nome ? `Nome: ${nome}` : "",
        telefone ? `Telefone/WhatsApp: ${telefone}` : "",
        especialidade ? `Área: ${especialidade}` : "",
        mensagem ? `Observações: ${mensagem}` : "",
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(linhas.join("\n"))}`;
      feedbackEl.textContent = "Abrindo o WhatsApp com sua solicitação...";
      window.open(url, "_blank", "noopener,noreferrer");
      bookingForm.reset();
    });
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");

  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Ingresa un correo electrónico válido.");
      return;
    }

    if (message.length < 10) {
      alert("El mensaje debe tener al menos 10 caracteres.");
      return;
    }

    alert(`¡Gracias por contactarnos, ${name}! Tu mensaje fue validado correctamente.`);

    form.reset();
  });
});

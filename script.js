(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      toggle.setAttribute("aria-label", open ? "Abrir menu" : "Fechar menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    }));
  }

  const number = (window.SITE_CONFIG?.whatsappNumber || "").replace(/\D/g, "");
  const validNumber = /^55\d{10,11}$/.test(number) && !number.includes("XXXXXXXX");
  document.querySelectorAll(".whatsapp-link").forEach(link => {
    if (validNumber) {
      const message = encodeURIComponent(link.dataset.message || "Olá! Gostaria de informações sobre fisioterapia.");
      link.href = `https://wa.me/${number}?text=${message}`;
      link.target = "_blank";
      link.rel = "noopener";
    } else {
      link.href = "#contato";
      link.addEventListener("click", event => {
        event.preventDefault();
        alert("Configure o número de WhatsApp em config.js antes de publicar o site.");
      });
    }
  });
})();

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
      link.target = "_self";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#contato";
      link.addEventListener("click", event => {
        event.preventDefault();
        alert("Configure o número de WhatsApp em config.js antes de publicar o site.");
      });
    }
  });

  // Exit intent: funciona em dispositivos com mouse; não tenta detectar o
  // fechamento da aba, algo que navegadores modernos não permitem de forma confiável.
  const exitBanner = document.getElementById("exit-intent");
  const closeExitBanner = exitBanner?.querySelector(".exit-intent-close");
  const exitIntentStorageKey = "exitIntentHandledV2";
  let exitIntentHandled = false;

  try {
    exitIntentHandled = sessionStorage.getItem(exitIntentStorageKey) === "1";
  } catch (_) {
    // Se o armazenamento estiver bloqueado, o controle continua válido nesta página.
  }

  const dismissExitBanner = () => {
    if (!exitBanner) return;
    exitBanner.classList.remove("is-visible");
    exitBanner.hidden = true;
    try { sessionStorage.setItem(exitIntentStorageKey, "1"); } catch (_) {}
    exitIntentHandled = true;
  };

  const showExitBanner = () => {
    if (!exitBanner || exitIntentHandled) return;
    exitIntentHandled = true;
    try { sessionStorage.setItem(exitIntentStorageKey, "1"); } catch (_) {}
    exitBanner.hidden = false;
    requestAnimationFrame(() => exitBanner.classList.add("is-visible"));
  };

  if (exitBanner && !exitIntentHandled) {
    const handleExitIntent = event => {
      const leftThroughTop = event.clientY <= 0;
      const leftDocument = event.type === "mouseleave" || event.relatedTarget === null;
      if (leftThroughTop && leftDocument) showExitBanner();
    };
    document.addEventListener("mouseout", handleExitIntent);
    document.addEventListener("mouseleave", handleExitIntent);
    closeExitBanner?.addEventListener("click", dismissExitBanner);
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && exitBanner.classList.contains("is-visible")) dismissExitBanner();
    });
  }
})();

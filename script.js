(() => {

  const root = document.documentElement;
  const preferenceKeys = { theme: "siteAppearanceTheme", contrast: "siteAppearanceContrast" };
  const controlsHost = document.querySelector(".nav");
  if (controlsHost) {
    const controls = document.createElement("div");
    controls.className = "appearance-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Aparência e acessibilidade");
    controls.innerHTML = `
      <button class="appearance-toggle theme-toggle" type="button" aria-pressed="false" title="Ativar tema claro colorido" aria-label="Ativar tema claro colorido">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>
      </button>
      <button class="appearance-toggle contrast-toggle" type="button" aria-pressed="false" title="Ativar alto contraste preto e branco" aria-label="Ativar alto contraste preto e branco">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"></circle><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"></path></svg>
      </button>`;
    const menuToggle = controlsHost.querySelector(".menu-toggle");
    controlsHost.insertBefore(controls, menuToggle || controlsHost.firstChild);
  }

  const themeButton = document.querySelector(".theme-toggle");
  const contrastButton = document.querySelector(".contrast-toggle");
  let savedTheme = "dark";
  let savedContrast = "normal";
  try {
    savedTheme = localStorage.getItem(preferenceKeys.theme) || "dark";
    savedContrast = localStorage.getItem(preferenceKeys.contrast) || "normal";
  } catch (_) {}
  const applyAppearance = () => {
    const light = savedTheme === "light";
    const high = savedContrast === "high";
    document.body.dataset.theme = light ? "light" : "dark";
    root.dataset.theme = light ? "light" : "dark";
    root.dataset.contrast = high ? "high" : "normal";
    themeButton?.setAttribute("aria-pressed", String(light));
    contrastButton?.setAttribute("aria-pressed", String(high));
    if (themeButton) {
      const label = light ? "Ativar tema escuro" : "Ativar tema claro colorido";
      themeButton.setAttribute("aria-label", label);
      themeButton.title = label;
    }
    if (contrastButton) {
      const label = high ? "Desativar alto contraste" : "Ativar alto contraste preto e branco";
      contrastButton.setAttribute("aria-label", label);
      contrastButton.title = label;
    }
  };
  applyAppearance();
  themeButton?.addEventListener("click", () => {
    savedTheme = savedTheme === "light" ? "dark" : "light";
    try { localStorage.setItem(preferenceKeys.theme, savedTheme); } catch (_) {}
    applyAppearance();
  });
  contrastButton?.addEventListener("click", () => {
    savedContrast = savedContrast === "high" ? "normal" : "high";
    try { localStorage.setItem(preferenceKeys.contrast, savedContrast); } catch (_) {}
    applyAppearance();
  });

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

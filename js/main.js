(() => {
  const $ = (id) => document.getElementById(id);
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "BUENOS DÍAS" : hour < 19 ? "BUENAS TARDES" : "BUENAS NOCHES";
  const emoji = hour < 12 ? "🌅" : hour < 19 ? "🌤️" : "🌙";
  $("greeting").innerHTML = greeting + ' <span class="day-emoji" role="img" aria-label="Saludo según el momento del día">' + emoji + '</span>';
  $("visit-date").textContent = new Intl.DateTimeFormat("es-MX", {weekday:"long", day:"numeric", month:"long", year:"numeric"}).format(now);
  $("visit-time").textContent = new Intl.DateTimeFormat("es-MX", {hour:"2-digit", minute:"2-digit", second:"2-digit"}).format(now);
  $("year").textContent = now.getFullYear();

  const frame = $("drive-player");
  const stage = $("player-stage");
  const config = $("video-config");
  const input = $("drive-url");
  const fullBtn = $("fullscreen-btn");
  const status = $("player-status");

  function getDriveId(raw) {
    try {
      const url = new URL(raw.trim());
      if (!/(^|\.)drive\.google\.com$/.test(url.hostname)) return null;
      const pathMatch = url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      return pathMatch?.[1] || url.searchParams.get("id");
    } catch { return null; }
  }
  function loadDrive(raw) {
    const id = getDriveId(raw);
    if (!id) {
      input.setCustomValidity("Pega un enlace válido de Google Drive.");
      input.reportValidity();
      return;
    }
    input.setCustomValidity("");
    frame.src = "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview";
    frame.style.display = "block";
    $("empty-screen").style.display = "none";
    fullBtn.disabled = false;
    status.textContent = "VIDEO CARGADO";
    config.hidden = true;
    try { localStorage.setItem("cedilloDriveVideo", raw.trim()); } catch {}
  }

  $("configure-video").addEventListener("click", () => { config.hidden = !config.hidden; if (!config.hidden) input.focus(); });
  $("load-video").addEventListener("click", () => loadDrive(input.value));
  input.addEventListener("keydown", (event) => { if (event.key === "Enter") loadDrive(input.value); });
  fullBtn.addEventListener("click", async () => {
    try {
      if (stage.requestFullscreen) await stage.requestFullscreen();
      else if (frame.requestFullscreen) await frame.requestFullscreen();
    } catch { status.textContent = "PANTALLA COMPLETA NO DISPONIBLE"; }
  });
  const defaultCommercialVideo = "https://drive.google.com/file/d/1i6BVRGHbgIzzlFTiWngnIdXFrW6xhRbT/view?usp=drivesdk";
  input.value = defaultCommercialVideo;
  loadDrive(defaultCommercialVideo);
  try { localStorage.setItem("cedilloDriveVideo", defaultCommercialVideo); } catch {}
  // Próxima personalización: define aquí el enlace de Telegram oficial cuando esté listo.
})();
(() => {
  const $ = (id) => document.getElementById(id);
  const promo = $("promo-modal");
  const openPromo = $("open-promo");
  const closePromo = () => {
    promo.classList.remove("is-open");
    promo.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  openPromo.addEventListener("click", () => {
    promo.classList.add("is-open");
    promo.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("modal-ok").focus();
  });
  promo.querySelectorAll("[data-close-promo]").forEach((el) => el.addEventListener("click", closePromo));
  $("modal-ok").addEventListener("click", () => {
    closePromo();
    document.querySelector("#licencia").scrollIntoView({behavior:"smooth"});
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && promo.classList.contains("is-open")) closePromo();
  });
})();

/* =====================================================================
   Clientes de A a Z · CONFIGURAÇÃO
   Tudo que muda com frequência fica aqui, num lugar só.
   ===================================================================== */
const CONFIG = {
  // Segundo do vídeo em que o botão de checkout aparece (ex.: 754 = 12min34s).
  // Deixe null enquanto o pitch não estiver definido: o botão aparece direto.
  PITCH_SECONDS: null,

  // Links (placeholders)
  CHECKOUT_URL: "#CHECKOUT",          // página 1 · botão da VSL
  UPSELL_SIM_URL: "#UPSELL_SIM",      // página 2 · aceitar oferta
  UPSELL_NAO_URL: "obrigado.html",    // página 2 · recusar oferta
  AREA_MEMBROS_URL: "#AREA_MEMBROS",  // página 3
  SUPORTE_URL: "mailto:suporte@email.com",
};

/* ===================================================================== */

(function () {
  // aplica os links
  const links = {
    "checkout": CONFIG.CHECKOUT_URL,
    "upsell-sim": CONFIG.UPSELL_SIM_URL,
    "upsell-nao": CONFIG.UPSELL_NAO_URL,
    "area-membros": CONFIG.AREA_MEMBROS_URL,
    "suporte": CONFIG.SUPORTE_URL,
  };
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = links[a.dataset.link];
    if (url) a.href = url;
  });

  // botão da VSL
  const cta = document.getElementById("cta");
  if (!cta) return;

  const KEY = "caz-cta-liberado";
  const reveal = () => {
    if (!cta.hidden) return;
    cta.hidden = false;
    cta.classList.add("is-in");
    // só memoriza quando o pitch real está configurado (prévias não contam)
    if (CONFIG.PITCH_SECONDS != null) {
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
    }
  };

  // sem pitch definido, ou quem já viu o pitch antes: mostra direto
  let seen = false;
  try { seen = localStorage.getItem(KEY) === "1"; } catch (e) {}
  if (CONFIG.PITCH_SECONDS == null || seen) { reveal(); return; }

  const video = document.querySelector("#vsl video");
  if (video) {
    // <video> nativo: usa o tempo real do vídeo
    video.addEventListener("timeupdate", () => {
      if (video.currentTime >= CONFIG.PITCH_SECONDS) reveal();
    });
  } else {
    // player em iframe (YouTube, Vimeo, Panda, VTurb...): conta a partir do carregamento
    setTimeout(reveal, CONFIG.PITCH_SECONDS * 1000);
  }
})();

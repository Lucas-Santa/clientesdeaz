/* =====================================================================
   Clientes de A a Z · CONFIGURAÇÃO
   Tudo que muda com frequência fica aqui, num lugar só.
   ===================================================================== */
const CONFIG = {
  // ---- VSL no VTurb · um vídeo (ID) por lead ----
  // id:    ID do player no VTurb (aparece na URL da edição do vídeo)
  // pitch: segundo do vídeo em que o botão BRANCO aparece (virada para a oferta)
  // utm:   marca enviada ao checkout para saber de qual lead veio a venda
  VIDEOS: [
    { lead: 1, id: "ID_VTURB_LEAD_1", pitch: 1052.8, utm: "utm_content=lead1" }, // 17:32,8
    { lead: 2, id: "ID_VTURB_LEAD_2", pitch: 1073.6, utm: "utm_content=lead2" }, // 17:53,6
    { lead: 3, id: "ID_VTURB_LEAD_3", pitch: 1086.6, utm: "utm_content=lead3" }, // 18:06,6
  ],

  // O botão VERDE (nova oferta) aparece X segundos depois do branco.
  ATRASO_BOTAO_VERDE: 30,

  // ---- Links ----
  CHECKOUT_BRANCO_URL: "https://pay.zouti.com.br/checkout?poi=prod_offer_gwdx0agqi957jh2wdcfjbe", // R$ 297
  CHECKOUT_VERDE_URL:  "https://pay.zouti.com.br/checkout?poi=prod_offer_yl2ltwy5vk87eoc2m4k7ed", // R$ 247
  UPSELL_SIM_URL: "#UPSELL_SIM",      // página 2 · aceitar oferta
  UPSELL_NAO_URL: "obrigado.html",    // página 2 · recusar oferta
  AREA_MEMBROS_URL: "#AREA_MEMBROS",  // página 3
  SUPORTE_URL: "mailto:suporte@email.com",
};

/* ===================================================================== */

(function () {
  const params = new URLSearchParams(location.search);

  // repassa UTMs/parâmetros da página para o checkout (+ utm extra do lead, se houver)
  const montar = (url, extra) => {
    if (!/^https?:/.test(url)) return url;
    try {
      const u = new URL(url);
      params.forEach((v, k) => { if (k !== "lead" && k !== "pitch") u.searchParams.set(k, v); });
      if (extra) new URLSearchParams(extra).forEach((v, k) => { if (!params.has(k)) u.searchParams.set(k, v); });
      return u.toString();
    } catch (e) { return url; }
  };
  const aplicarLinks = (extra) => {
    const links = {
      "checkout-branco": montar(CONFIG.CHECKOUT_BRANCO_URL, extra),
      "checkout-verde": montar(CONFIG.CHECKOUT_VERDE_URL, extra),
      "upsell-sim": CONFIG.UPSELL_SIM_URL,
      "upsell-nao": CONFIG.UPSELL_NAO_URL,
      "area-membros": CONFIG.AREA_MEMBROS_URL,
      "suporte": CONFIG.SUPORTE_URL,
    };
    document.querySelectorAll("[data-link]").forEach((a) => {
      const url = links[a.dataset.link];
      if (url) a.href = url;
    });
  };
  aplicarLinks();

  // ---- botões da VSL ----
  const cta = document.getElementById("cta");
  if (!cta) return;
  const verde = document.getElementById("btn-verde");

  const mostrarBranco = () => {
    if (!cta.hidden) return;
    cta.hidden = false;
    cta.classList.add("is-in");
  };
  const mostrarVerde = () => {
    mostrarBranco();
    if (!verde || !verde.hidden) return;
    verde.hidden = false;
    verde.classList.add("is-in");
  };
  const KEY = (v) => "caz-cta-" + v.id; // etapa já vista: 1 = branco, 2 = verde
  const lembrar = (v, n) => { try { if ((+localStorage.getItem(KEY(v)) || 0) < n) localStorage.setItem(KEY(v), String(n)); } catch (e) {} };
  const etapaSalva = (v) => { try { return +localStorage.getItem(KEY(v)) || 0; } catch (e) { return 0; } };

  // teste sem vídeo: ?pitch=5 mostra o branco em 5s e o verde 30s depois
  const teste = parseFloat(params.get("pitch"));
  if (!isNaN(teste)) {
    setTimeout(mostrarBranco, teste * 1000);
    setTimeout(mostrarVerde, (teste + CONFIG.ATRASO_BOTAO_VERDE) * 1000);
    return;
  }

  // sem player na página (prévia): mostra os dois botões direto
  if (!document.querySelector("#vsl vturb-smartplayer, #vsl video, #vsl iframe")) {
    mostrarVerde();
    return;
  }

  // VTurb (também com teste A/B): descobre qual vídeo carregou e usa o pitch dele
  let iniciado = false;
  document.addEventListener("player:ready", (ev) => {
    if (iniciado) return;
    const d = ev.detail || {};
    const id = (d.config && d.config.id) || "";
    const v = CONFIG.VIDEOS.find((x) => x.id === id);
    if (!v) return;
    iniciado = true;
    const player = d.player || ev.target.closest && ev.target.closest("vturb-smartplayer") || document.querySelector("vturb-smartplayer");
    const verdeEm = v.pitch + CONFIG.ATRASO_BOTAO_VERDE;

    aplicarLinks(v.utm);
    document.documentElement.dataset.lead = v.lead;

    const etapa = etapaSalva(v);
    if (etapa >= 2) return mostrarVerde();
    if (etapa >= 1) mostrarBranco();

    const checar = (t) => {
      if (t >= v.pitch) { mostrarBranco(); lembrar(v, 1); }
      if (t >= verdeEm) { mostrarVerde(); lembrar(v, 2); }
    };
    if (player && player.addEventListener) {
      player.addEventListener("video:timeupdate", (e) => checar((e.detail && e.detail.time) || player.currentTime || 0));
    }
  });

  // <video> nativo (sem VTurb): usa o tempo do vídeo com o lead 1
  const video = document.querySelector("#vsl video");
  if (video && !document.querySelector("#vsl vturb-smartplayer")) {
    const v = CONFIG.VIDEOS[0];
    video.addEventListener("timeupdate", () => {
      if (video.currentTime >= v.pitch) mostrarBranco();
      if (video.currentTime >= v.pitch + CONFIG.ATRASO_BOTAO_VERDE) mostrarVerde();
    });
  }
})();

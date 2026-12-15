// Objetivo: apresentar e persistir as preferências de cookies em todas as páginas.
// Integrações: localStorage, dataLayer/Consent Mode e registro do clique em links oficiais wa.me.
// [CRÍTICO - NÃO ALTERAR]: mudanças podem habilitar tags sem consentimento ou interromper o contato/compra.
(function () {
  const storageKey = "floratta-cookie-consent";
  const version = "1";

  // Lê preferências já salvas; retorna o objeto ou null se não existir/estiver inválido.
  function getConsent() {
    try { return JSON.parse(localStorage.getItem(storageKey) || "null"); }
    catch (_) { return null; }
  }

  // Envia ao dataLayer os estados permitidos pelo consentimento informado pelo visitante.
  function updateConsentMode(consent) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "consent_update",
      analytics_storage: consent.analytics ? "granted" : "denied",
      ad_storage: consent.marketing ? "granted" : "denied",
      ad_user_data: consent.marketing ? "granted" : "denied",
      ad_personalization: consent.marketing ? "granted" : "denied"
    });
  }

  // Registra whatsapp_click ao clicar em link oficial; não bloqueia nem redireciona a navegação.
  function trackWhatsAppClick() {
    document.addEventListener("click", function (event) {
      const link = event.target.closest('a[href^="https://wa.me/"]');
      if (!link) return;
      const consent = getConsent();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "whatsapp_click",
        marketing_allowed: Boolean(consent && consent.marketing),
        link_url: "https://wa.me/5516996201040"
      });
    });
  }

  // Normaliza preferências, registra versão/data e atualiza Consent Mode mesmo se storage não estiver disponível.
  function saveConsent(preferences) {
    const consent = {
      essential: true,
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
      version,
      date: new Date().toISOString()
    };
    try { localStorage.setItem(storageKey, JSON.stringify(consent)); } catch (_) {}
    updateConsentMode(consent);
  }

  // Cria banner/modal uma única vez, conecta ações e inicializa estado/eventos quando DOM estiver disponível.
  function createUI() {
    if (document.querySelector(".cookie-banner")) return;
    const existing = getConsent();
    if (!existing) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "consent_default",
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
    }

    const banner = document.createElement("section");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Preferências de cookies");
    banner.hidden = Boolean(existing);
    banner.innerHTML = `
      <h2>Privacidade e cookies</h2>
      <p>Usamos cookies essenciais e, somente com sua autorização, recursos de análise e marketing.</p>
      <div class="cookie-actions">
        <button class="cookie-button" type="button" data-cookie="accept">Aceitar todos</button>
        <button class="cookie-button secondary" type="button" data-cookie="reject">Rejeitar não essenciais</button>
        <button class="cookie-button link" type="button" data-cookie="customize">Personalizar</button>
      </div>`;

    const backdrop = document.createElement("div");
    backdrop.className = "cookie-modal-backdrop";
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <section class="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
        <h2 id="cookie-title">Preferências de cookies</h2>
        <label class="cookie-category"><strong>Essenciais</strong><input type="checkbox" checked disabled><span>Obrigatórios para navegação e recursos básicos.</span></label>
        <label class="cookie-category"><strong>Analytics</strong><input id="cookie-analytics" type="checkbox"><span>Mede o uso do site para melhorar a experiência.</span></label>
        <label class="cookie-category"><strong>Marketing / Ads</strong><input id="cookie-marketing" type="checkbox"><span>Usado apenas para campanhas e conversões autorizadas.</span></label>
        <div class="cookie-modal-actions">
          <button class="cookie-button secondary" type="button" data-cookie="close">Fechar</button>
          <button class="cookie-button" type="button" data-cookie="save">Salvar preferências</button>
        </div>
      </section>`;

    document.body.append(banner, backdrop);

    // Abre personalização, preenche estado salvo e posiciona o foco no primeiro controle editável.
    function openModal() {
      const consent = getConsent();
      document.getElementById("cookie-analytics").checked = consent ? consent.analytics : false;
      document.getElementById("cookie-marketing").checked = consent ? consent.marketing : false;
      backdrop.hidden = false;
      document.getElementById("cookie-analytics").focus();
    }

    // Delegação de botões: mantém as escolhas equivalentes e salva somente categorias não essenciais selecionadas.
    document.addEventListener("click", function (event) {
      const action = event.target.closest("[data-cookie]");
      if (!action) return;
      if (action.dataset.cookie === "accept") {
        saveConsent({ analytics: true, marketing: true });
        banner.hidden = true;
        backdrop.hidden = true;
      } else if (action.dataset.cookie === "reject") {
        saveConsent({ analytics: false, marketing: false });
        banner.hidden = true;
        backdrop.hidden = true;
      } else if (action.dataset.cookie === "customize") {
        openModal();
      } else if (action.dataset.cookie === "close") {
        backdrop.hidden = true;
      } else if (action.dataset.cookie === "save") {
        saveConsent({
          analytics: document.getElementById("cookie-analytics").checked,
          marketing: document.getElementById("cookie-marketing").checked
        });
        banner.hidden = true;
        backdrop.hidden = true;
      } else if (action.dataset.cookie === "preferences") {
        openModal();
      }
    });

    // Permite reabrir preferências por qualquer link/botão marcado no rodapé.
    document.querySelectorAll("[data-cookie-preferences]").forEach(link => {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openModal();
      });
    });

    // Escape fecha o diálogo sem alterar a preferência persistida.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !backdrop.hidden) backdrop.hidden = true;
    });

    if (existing) updateConsentMode(existing);
    trackWhatsAppClick();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", createUI);
  else createUI();
})();

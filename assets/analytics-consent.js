const measurementId = "G-6HXLPLPWEW";
const consentKey = "cyme-analytics-consent";

function enableAnalytics() {
  if (window.analyticsLoaded) return;
  window.analyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

function showConsentBanner() {
  if (document.querySelector(".analytics-consent")) return;

  const language = document.documentElement.lang;
  const copy = {
    fr: {
      title: "Mesure d’audience",
      description: "Google Analytics 4 mesure la fréquentation du site uniquement avec votre accord. Vous pouvez modifier votre choix via « Préférences cookies » en bas de page.",
      reject: "Refuser",
      accept: "Accepter",
    },
    en: {
      title: "Analytics",
      description: "Google Analytics 4 measures site traffic only with your consent. You can change your choice via “Cookie preferences” at the bottom of the page.",
      reject: "Reject",
      accept: "Accept",
    },
    de: {
      title: "Reichweitenmessung",
      description: "Google Analytics 4 misst die Nutzung der Website nur mit Ihrer Einwilligung. Sie können Ihre Auswahl über „Cookie-Einstellungen“ am Seitenende ändern.",
      reject: "Ablehnen",
      accept: "Akzeptieren",
    },
    es: {
      title: "Medición de audiencia",
      description: "Google Analytics 4 mide las visitas al sitio solo con su consentimiento. Puede cambiar su elección en «Preferencias de cookies» al final de la página.",
      reject: "Rechazar",
      accept: "Aceptar",
    },
    it: {
      title: "Misurazione del pubblico",
      description: "Google Analytics 4 misura le visite al sito solo con il tuo consenso. Puoi modificare la scelta tramite «Preferenze cookie» in fondo alla pagina.",
      reject: "Rifiuta",
      accept: "Accetta",
    },
  };
  const text = copy[language] || copy.fr;
  const banner = document.createElement("section");
  banner.className = "analytics-consent";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-labelledby", "analytics-consent-title");
  banner.setAttribute("aria-describedby", "analytics-consent-description");
  banner.innerHTML = `
    <p id="analytics-consent-description"><strong id="analytics-consent-title">${text.title}</strong><br>
    ${text.description}</p>
    <div class="analytics-consent-actions">
      <button type="button" data-analytics-reject>${text.reject}</button>
      <button type="button" data-analytics-accept>${text.accept}</button>
    </div>`;
  banner.querySelector("[data-analytics-accept]").addEventListener("click", () => {
    localStorage.setItem(consentKey, "accepted");
    banner.remove();
    enableAnalytics();
  });
  banner.querySelector("[data-analytics-reject]").addEventListener("click", () => {
    localStorage.setItem(consentKey, "rejected");
    banner.remove();
  });
  document.body.append(banner);
}

const savedConsent = localStorage.getItem(consentKey);
if (savedConsent === "accepted") enableAnalytics();
else if (!savedConsent) showConsentBanner();

document.querySelectorAll("[data-analytics-settings]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    localStorage.removeItem(consentKey);
    showConsentBanner();
  });
});

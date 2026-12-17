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

  const banner = document.createElement("section");
  banner.className = "analytics-consent";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-labelledby", "analytics-consent-title");
  banner.setAttribute("aria-describedby", "analytics-consent-description");
  banner.innerHTML = `
    <p id="analytics-consent-description"><strong id="analytics-consent-title">Mesure d’audience</strong><br>
    Google Analytics 4 mesure la fréquentation du site uniquement avec votre accord. Vous pouvez modifier votre choix via « Préférences cookies » en bas de page.</p>
    <div class="analytics-consent-actions">
      <button type="button" data-analytics-reject>Refuser</button>
      <button type="button" data-analytics-accept>Accepter</button>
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

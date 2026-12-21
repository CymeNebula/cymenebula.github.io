(() => {
  const languages = ["fr", "en", "de", "es", "it"];
  const names = {
    fr: "Français",
    en: "English",
    de: "Deutsch",
    es: "Español",
    it: "Italiano",
  };
  const preferenceKey = "cyme-site-language";
  const parts = window.location.pathname.split("/").filter(Boolean);
  const currentLanguage = languages.includes(parts[0]) ? parts[0] : null;

  function preferredLanguage() {
    const saved = localStorage.getItem(preferenceKey);
    if (languages.includes(saved)) return saved;

    for (const browserLanguage of navigator.languages || [navigator.language]) {
      const shortLanguage = (browserLanguage || "").toLowerCase().split("-")[0];
      if (languages.includes(shortLanguage)) return shortLanguage;
    }
    return "fr";
  }

  if (!currentLanguage) {
    const route = parts.length ? `/${parts.join("/")}` : "/";
    window.location.replace(`/${preferredLanguage()}${route}`);
    return;
  }

  document.documentElement.lang = currentLanguage;
  const nav = document.querySelector(".top nav");
  if (!nav) return;

  const selector = document.createElement("select");
  selector.className = "language-switcher";
  selector.setAttribute("aria-label", "Language / Langue / Sprache / Idioma");
  for (const language of languages) {
    const option = document.createElement("option");
    option.value = language;
    option.textContent = names[language];
    option.selected = language === currentLanguage;
    selector.append(option);
  }
  selector.addEventListener("change", () => {
    localStorage.setItem(preferenceKey, selector.value);
    const route = parts.slice(1).join("/");
    const suffix = route
      ? `/${route}${window.location.pathname.endsWith("/") ? "/" : ""}`
      : "/";
    window.location.assign(`/${selector.value}${suffix}`);
  });
  nav.append(selector);
})();

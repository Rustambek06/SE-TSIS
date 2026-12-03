(function () {
  var copy = {
    en: {
      lang: "en",
      title: "404 — Page Not Found | Rustambek Rustamkhanov",
      subtitle: "Requested page or asset could not be located.",
      desc: "The URL may have moved or been mistyped. Return to the main portfolio to browse Education, Coursework, Engineering Projects, and Verified Contact Channels.",
      cta: "Return to Portfolio →"
    },
    ru: {
      lang: "ru",
      title: "404 — Страница не найдена | Рустамбек Рустамханов",
      subtitle: "Запрошенная страница или ресурс не найдены.",
      desc: "Возможно, адрес был изменён или введён с опечаткой. Вернитесь на главную страницу портфолио.",
      cta: "Вернуться в портфолио →"
    },
    kk: {
      lang: "kk",
      title: "404 — Бет табылмады | Рустамбек Рустамханов",
      subtitle: "Сұралған бет немесе ресурс табылмады.",
      desc: "Мекенжай өзгерген немесе қате терілген болуы мүмкін. Негізгі портфолио бетіне оралыңыз.",
      cta: "Портфолиоға оралу →"
    },
    uz: {
      lang: "uz-Cyrl",
      title: "404 — Саҳифа топилмади | Рустамбек Рустамханов",
      subtitle: "Сўралган саҳифа ёки ресурс топилмади.",
      desc: "Манзил ўзгарган ёки нотўғри киритилган бўлиши мумкин. Асосий портфолио саҳифасига қайтинг.",
      cta: "Портфолиога қайтиш →"
    },
    it: {
      lang: "it",
      title: "404 — Pagina Non Trovata | Rustambek Rustamkhanov",
      subtitle: "La pagina o la risorsa richiesta non è stata trovata.",
      desc: "L'indirizzo potrebbe essere stato spostato o digitato in modo errato. Torna al portfolio principale.",
      cta: "Torna al Portfolio →"
    }
  };

  var lang = "en";
  var theme = "light";
  try {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase();
    var s = (window.localStorage.getItem("rr_portfolio_lang") || "").toLowerCase();
    var candidate = q || s;
    if (copy[candidate]) lang = candidate;
    var savedTheme = window.localStorage.getItem("rr_portfolio_theme");
    if (savedTheme === "dark" || savedTheme === "light") theme = savedTheme;
  } catch (_) {}

  var t = copy[lang];
  document.documentElement.setAttribute("lang", t.lang);
  document.documentElement.setAttribute("data-theme", theme);
  document.title = t.title;
  document.getElementById("err-subtitle").textContent = t.subtitle;
  document.getElementById("err-desc").textContent = t.desc;
  var homeLink = document.getElementById("err-home-link");
  homeLink.textContent = t.cta;
  homeLink.setAttribute("href", "./index.html?lang=" + encodeURIComponent(lang));
})();
